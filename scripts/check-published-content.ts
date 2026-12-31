import { createHash } from "node:crypto";
import { readFile, realpath, stat } from "node:fs/promises";
import path from "node:path";
import mysql, { type RowDataPacket } from "mysql2/promise";
import { applyContentPatches, applyContentPatchesWithInlineAnnotations, editableFieldsForRoute, normalizePageContentPatches, resolveCmsTemplatePath } from "../src/lib/cms/page-content";
import { sitePages } from "../src/lib/site-inventory";

type Published = RowDataPacket & {
  route_path: string; template_path: string | null; published_version_id: string;
  version_id: string | null; version_status: string | null; content: unknown;
};
type Media = RowDataPacket & { file_name: string; source_path: string | null };
const mediaNames = (value: unknown, into: Set<string>) => {
  if (typeof value === "string") {
    const match = /^\/media\/([0-9a-f-]{36}\.(?:jpg|png|webp|gif|avif|mp4|webm|mov))$/i.exec(value);
    if (match) into.add(match[1]);
  } else if (Array.isArray(value)) {
    for (const item of value) mediaNames(item, into);
  } else if (value && typeof value === "object") {
    for (const item of Object.values(value)) mediaNames(item, into);
  }
};

async function assertFile(root: string, target: string) {
  const canonicalRoot = await realpath(root);
  const canonicalFile = await realpath(target);
  const relative = path.relative(canonicalRoot, canonicalFile);
  if (!relative || relative.startsWith("..") || path.isAbsolute(relative) || !(await stat(canonicalFile)).isFile()) {
    throw new Error("Arquivo publicado não encontrado.");
  }
}

async function main() {
  const url = new URL(process.env.DATABASE_URL ?? "");
  const connection = await mysql.createConnection({
    host: url.hostname, port: Number(url.port || 3306), user: decodeURIComponent(url.username),
    password: decodeURIComponent(url.password), database: url.pathname.replace(/^\//, ""), charset: "utf8mb4", timezone: "Z",
  });
  try {
    await connection.query("START TRANSACTION READ ONLY");
    const [rows] = await connection.query<Published[]>(
      "SELECT p.route_path,p.template_path,p.published_version_id,v.id AS version_id,v.status AS version_status,v.content FROM pages p LEFT JOIN page_versions v ON v.id=p.published_version_id AND v.page_id=p.id WHERE p.status <> 'archived' AND p.published_version_id IS NOT NULL ORDER BY p.route_path"
    );
    if (!rows.length) throw new Error("Nenhuma publicação encontrada; recusar deploy normal.");
    const [assets] = await connection.query<Media[]>("SELECT file_name,source_path FROM cms_media_assets");
    const assetsByName = new Map(assets.map(a => [a.file_name, a]));
    const referenced = new Set<string>();
    const fingerprint = createHash("sha256");
    const allowed = sitePages.map(p => p.routePath);
    let rejected = 0;
    for (const row of rows) {
      try {
        if (row.version_id !== row.published_version_id || row.version_status !== "published") throw new Error("Ponteiro publicado inválido.");
        const content = typeof row.content === "string" ? JSON.parse(row.content) : row.content;
        if (!Array.isArray(content)) throw new Error("Conteúdo inválido.");
        const template = resolveCmsTemplatePath(row.template_path, allowed, row.route_path);
        if (!template) throw new Error("Template indisponível.");
        const raw = (await readFile(path.resolve(process.cwd(), template === "/" ? "index.html" : template.slice(1)), "utf8")).replace(/^\uFEFF/, "");
        const fields = editableFieldsForRoute(raw, row.route_path);
        const patches = normalizePageContentPatches(content, fields);
        applyContentPatches(raw, patches, row.route_path);
        applyContentPatchesWithInlineAnnotations(raw, patches, row.route_path);
        mediaNames(patches, referenced);
        fingerprint.update(JSON.stringify([row.route_path, row.published_version_id, content]));
      } catch {
        rejected++;
        // Route names are public; never print client payload/values.
        console.error("CMS_INCOMPATIBLE_PAGE", row.route_path);
      }
    }
    let missing = 0;
    for (const name of referenced) {
      try {
        const asset = assetsByName.get(name);
        if (!asset) throw new Error("Referência sem registro.");
        if (asset.source_path) {
          await assertFile(path.resolve("assets"), path.resolve(asset.source_path));
        } else {
          const root = path.resolve(process.env.CMS_MEDIA_DIR ?? "storage/media");
          await assertFile(root, path.join(root, name));
        }
      } catch {
        missing++;
      }
    }
    await connection.query("ROLLBACK");
    if (rejected || missing) {
      console.error(`CMS_PRESERVATION_BLOCKED pages=${rows.length} incompatible=${rejected} missing_media=${missing}`);
      process.exitCode = 1;
      return;
    }
    console.log(`CMS_PRESERVATION_OK pages=${rows.length} referenced_media=${referenced.size} fingerprint=${fingerprint.digest("hex")}`);
  } finally {
    await connection.end();
  }
}
main().catch(() => { console.error("CMS_PRESERVATION_BLOCKED: database or compatibility check failed"); process.exitCode = 1; });
