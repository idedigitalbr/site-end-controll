import assert from "node:assert/strict";
import { randomUUID, randomBytes } from "node:crypto";
import { readFile } from "node:fs/promises";
import mysql from "mysql2/promise";
import sharp from "sharp";
import { chromium } from "@playwright/test";
import { sitePages } from "../../src/lib/site-inventory.ts";
import { editableFieldsForRoute, hydrateEditableFields } from "../../src/lib/cms/page-content.ts";
import { REMOVED_IMAGE_URL } from "../../src/lib/cms/inline-editor-types.ts";
import { serializeEditableFields } from "../../src/components/public/inline-editor/inline-editor-dom.ts";

// Destructive publication tests are intentionally restricted to an explicitly disposable local schema.
const base = process.env.CMS_QA_URL ?? "";
const databaseUrl = process.env.DATABASE_URL ?? "";
const isLocal = url => ["127.0.0.1", "localhost"].includes(new URL(url).hostname);
assert.ok(process.env.CMS_MEDIA_PARITY_QA === "1" && isLocal(base) && isLocal(databaseUrl) && new URL(databaseUrl).pathname.endsWith("_qa"), "Use only a disposable local *_qa database.");
assert.ok(process.env.CMS_QA_EMAIL && process.env.CMS_QA_PASSWORD);
const connection = await mysql.createConnection(databaseUrl);
const editorEmail = `editor-${randomUUID()}@example.invalid`;
const editorPassword = randomBytes(24).toString("hex");
const request = (route, cookie, options = {}) => fetch(base + route, { redirect: "manual", ...options, headers: { Origin: base, ...(cookie ? { Cookie: cookie } : {}), ...options.headers } });
const json = (method, payload) => ({ method, headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
const check = async (response, status, context) => {
  if (response.status !== status) throw new Error(`${context}: expected ${status}, got ${response.status}: ${(await response.text()).slice(0, 500)}`);
  return response;
};
async function login(email, password) {
  const response = await check(await request("/api/auth/sign-in/email", null, json("POST", { email, password })), 200, "Login");
  const cookie = response.headers.getSetCookie().map(value => value.split(";")[0]).join("; ");
  assert.ok(cookie);
  return cookie;
}
const bytes = await sharp({create:{width: 120, height: 80, channels: 3, background: "#73849c"}}).png().toBuffer();
async function upload(cookie, name) {
  const form = new FormData();
  form.set("file", new File([bytes], name + ".png", {type:"image/png"}));
  const result = await check(await request("/api/admin/media", cookie, {method:"POST",body:form}), 201, name + " upload");
  const {media} = await result.json();
  assert.equal(media.width, 120); assert.equal(media.height, 80);
  await check(await request(media.url), 200, "serve uploaded image");
  return media;
}
async function publish(cookie, pageId, fields, context) {
  const response = await check(await request("/api/admin/inline-editor/publish", cookie, json("POST", {pageId,patches:serializeEditableFields(fields)})), 200, context);
  const result = await response.json();
  assert.equal(result.ok,true);
  const [[row]] = await connection.execute("SELECT p.published_version_id,v.content FROM pages p JOIN page_versions v ON p.published_version_id=v.id WHERE p.id=?", [pageId]);
  assert.equal(row.published_version_id, result.version.id);
  return typeof row.content === "string" ? JSON.parse(row.content) : row.content;
}
function mutateMedia(fields,url,remove=false) {
  return fields.map(field => {
    if(field.kind==="image") return {...field,value:url,altText:remove?"":"QA image",objectPosition:"35% 65%"};
    if(field.kind==="backgroundImage") return {...field,value:url};
    if(field.kind==="homeSolutions") return {...field,value:field.value.map(card=>({...card,image:url,imageAlt:remove?"":"QA image",objectPosition:"35% 65%"}))};
    if(field.kind==="cardList") return {...field,value:field.value.map(card=>card.image?({...card,image:{...card.image,src:url,alt:remove?"":"QA image",objectPosition:"35% 65%"}}):card)};
    if(field.kind==="clientLogos") return {...field,value:remove?field.value.slice(0,Math.max(1,field.value.length-1)): [...field.value.map(logo=>({...logo,src:url,alt:"QA logo"})),{src:url,alt:"QA additional logo"}].slice(0,40)};
    if(field.kind==="directorCards") return {...field,value:remove?field.value.slice(0,Math.max(1,field.value.length-1)):[...field.value.map(card=>card.mediaType==="image"?{...card,src:url}:{...card,poster:url}),{mediaType:"image",src:url,name:"QA new image",role:"QA"}].slice(0,8)};
    return field;
  });
}
function verifyFields(fields, url) {
  for (const field of fields) {
    if (field.kind==="image" || field.kind==="backgroundImage") assert.equal(field.value,url,field.key);
    if (field.kind==="homeSolutions") assert.ok(field.value.every(card=>card.image===url),field.key);
    if (field.kind==="cardList") assert.ok(field.value.every(card=>!card.image||card.image.src===url),field.key);
    if (field.kind==="clientLogos" && url!==REMOVED_IMAGE_URL) assert.ok(field.value.every(logo=>logo.src===url));
    if (field.kind==="directorCards" && url!==REMOVED_IMAGE_URL) assert.ok(field.value.every(card=>card.mediaType==="image"?card.src===url:card.poster===url));
  }
}
let browser;
try {
  const admin = await login(process.env.CMS_QA_EMAIL,process.env.CMS_QA_PASSWORD);
  await check(await request("/api/auth/admin/create-user",admin,json("POST",{name:"Editor QA",email:editorEmail,password:editorPassword,role:"editor"})),200,"create editor");
  const editor = await login(editorEmail,editorPassword);
  for(const method of ["GET","POST","PATCH","DELETE"]) await check(await request("/api/admin/media",null,{method}),401,"anonymous " + method);
  await check(await request("/admin/users",editor),307,"accounts denied");
  await check(await request("/admin/settings",editor),307,"identity denied");
  await check(await request("/api/admin/inline-editor/navigation",editor,json("POST",{})),403,"navigation denied");
  await check(await request("/api/auth/admin/create-user",editor,json("POST",{name:"Forbidden",email:"forbidden@example.invalid",password:editorPassword,role:"admin"})),403,"admin creation denied");
  console.log("PASS anonymous and administrative security");
  const roles = [{name:"admin",cookie:admin,email:process.env.CMS_QA_EMAIL,password:process.env.CMS_QA_PASSWORD},{name:"editor",cookie:editor,email:editorEmail,password:editorPassword}];
  for (const role of roles) {
    role.media = await upload(role.cookie,role.name);
    const orphan = await upload(role.cookie,role.name+"-orphan");
    await check(await request("/api/admin/media",role.cookie,json("PATCH",{id:orphan.id,altText:"QA metadata"})),200,"metadata");
    const {media} = await (await check(await request("/api/admin/media",role.cookie),200,"library")).json();
    assert.equal(media.find(item=>item.id===orphan.id)?.altText,"QA metadata");
    await check(await request("/api/admin/media",role.cookie,json("DELETE",{id:orphan.id})),200,"delete unused image");
    await check(await request(orphan.url),404,"deleted file");
    console.log("PASS real upload / read / metadata / delete",role.name);
  }
  const [[row]] = await connection.execute("SELECT id FROM pages WHERE route_path='/'");
  const homeId = row.id;
  const home = await readFile("index.html","utf8");
  const order = editableFieldsForRoute(home,"/").find(field=>field.kind==="sectionOrder");
  assert.ok(order);
  await check(await request("/api/admin/inline-editor/publish",editor,json("POST",{pageId:homeId,patches:[{key:order.key,kind:"sectionOrder",value:[...order.value].reverse()}]})),403,"section reorder denied");
  // Focused real-browser validation of global CSS and local draft recovery.
  if (process.env.CMS_QA_FOCUS_ONLY === "1") {
    browser=await chromium.launch({...(process.env.CHROMIUM_PATH ? {executablePath:process.env.CHROMIUM_PATH} : {}),headless:true,args:["--disable-dev-shm-usage"]});
    for (const role of roles) {
      const context=await browser.newContext({viewport:{width:1280,height:800}});
      const auth=await context.request.post(base+"/api/auth/sign-in/email",{data:{email:role.email,password:role.password},headers:{Origin:base}});
      assert.equal(auth.status(),200);
      if (process.env.CMS_QA_LUCIDE_JS) await context.route("https://unpkg.com/lucide@0.321.0", route => route.fulfill({path:process.env.CMS_QA_LUCIDE_JS,contentType:"application/javascript"}));
      await context.route(/\.(?:mp4|webm)(?:\?.*)?$/i, route => route.abort());
      const page=await context.newPage();
      await page.goto(base+"/admin/media",{waitUntil:"domcontentloaded"});
      await page.locator('select[name="menu"]').waitFor();
      for (const value of [role.media.url,REMOVED_IMAGE_URL,""]) {
        // Reload between actions so a prior status cannot satisfy the next assertion.
        await page.reload({waitUntil:"domcontentloaded"});
        await page.locator('select[name="menu"]').selectOption(value);
        await page.getByRole("button",{name:"Salvar imagens de fundo",exact:true}).click();
        await page.getByText("Imagens de fundo atualizadas no site local.",{exact:true}).waitFor();
        for (const path of ["/src/css/header.css","/src/css/responsive.css"]) {
          const css=await (await check(await request(path),200,"global CSS")).text();
          assert.ok(css.includes(value || "megamenu-foto.webp"),path);
        }
        const [[setting]]=await connection.execute("SELECT `values` FROM cms_global_content WHERE id='backgrounds'");
        assert.equal((typeof setting.values==="string"?JSON.parse(setting.values):setting.values).menu,value);
      }
      console.log("PASS real global background replace / remove / restore, desktop and mobile CSS",role.name);
      await page.goto(base+"/sobre-nos.html?editor=1",{waitUntil:"domcontentloaded"});
      await page.getByRole("button",{name:"Imagens da página",exact:true}).click();
      await page.getByRole("dialog",{name:"Imagens da página"}).locator(".ec-ie-media-card").first().click();
      await page.getByRole("button",{name:/Biblioteca/}).click();
      await page.getByPlaceholder("Buscar por nome do arquivo ou texto alternativo...").fill(role.name+".png");
      await page.getByRole("dialog").locator(".ec-ie-media-card").filter({hasText:role.name+".png"}).first().click();
      await page.getByRole("slider",{name:"Posição horizontal"}).fill("35");
      await page.getByRole("slider",{name:"Posição vertical"}).fill("65");
      await page.getByRole("button",{name:"Aplicar Imagem",exact:true}).click();
      await page.getByRole("button",{name:"Publicar *",exact:true}).waitFor();
      // Browser localStorage survives actual reload; the draft remains unpublished.
      await page.reload({waitUntil:"domcontentloaded"});
      await page.getByRole("button",{name:"Publicar *",exact:true}).waitFor();
      const liveImage=page.locator('img[data-ec-image-key][src="'+role.media.url+'"]').first();
      await liveImage.waitFor();
      assert.equal(await liveImage.evaluate(element=>element.style.objectPosition),"35% 65%");
      const pending=page.waitForResponse(res=>res.url().endsWith("/api/admin/inline-editor/publish")&&res.request().method()==="POST");
      await page.getByRole("button",{name:"Publicar *",exact:true}).click();
      const result=await pending; assert.equal(result.status(),200,await result.text());
      assert.ok((await (await request("/sobre-nos.html")).text()).includes(role.media.url));
      console.log("PASS real library selection, crop, local draft reload, publication",role.name);
      await context.close();
    }
  } else {
  // Real browser tests first, so publication rate limits do not affect UI checks.
  if (process.env.CMS_QA_SKIP_BROWSER !== "1") {
    browser=await chromium.launch({...(process.env.CHROMIUM_PATH ? {executablePath:process.env.CHROMIUM_PATH} : {}),headless:true,args:["--disable-dev-shm-usage"]});
    const slotCounts = new Map();
    for(const role of roles) {
      const context=await browser.newContext({viewport:{width:1280,height:800}});
      const response=await context.request.post(base+"/api/auth/sign-in/email",{data:{email:role.email,password:role.password},headers:{Origin:base}});
      assert.equal(response.status(),200);
      if (process.env.CMS_QA_LUCIDE_JS) {
        await context.route("https://unpkg.com/lucide@0.321.0", route => route.fulfill({path:process.env.CMS_QA_LUCIDE_JS,contentType:"application/javascript"}));
      }
      // Avoid downloading large videos during image-only QA; image requests and all
      // CMS requests still use the real local site, without API mocking.
      await context.route(/\.(?:mp4|webm)(?:\?.*)?$/i, route => route.abort());
      const page=await context.newPage();
      async function enterEditor(route) {
        await page.goto(base+route+"?editor=1",{waitUntil:"domcontentloaded"});
        await page.locator(".ec-ie-role-badge").waitFor({timeout:30000});
        assert.equal(await page.locator(".ec-ie-role-badge").innerText(),role.name==="admin"?"SUPERADMIN":"EDITOR");
      }
      async function openPicker() {
        await page.getByRole("button",{name:"Imagens da página",exact:true}).click();
        const dialog=page.getByRole("dialog",{name:"Imagens da página"});
        await dialog.waitFor();
        return dialog;
      }
      async function publishUi() {
        const pending=page.waitForResponse(res=>res.url().endsWith("/api/admin/inline-editor/publish") && res.request().method()==="POST");
        await page.getByRole("button",{name:"Publicar *",exact:true}).click();
        const result = await pending;
        assert.equal(result.status(),200,await result.text());
        await page.getByRole("button",{name:"Publicado",exact:true}).waitFor();
      }
      await enterEditor("/sobre-nos.html");
      let dialog=await openPicker();
      const slots=await dialog.locator(".ec-ie-media-card").count();
      assert.ok(slots>0);
      await dialog.locator(".ec-ie-media-card").first().click();
      await page.getByRole("button",{name:"Enviar Nova Imagem",exact:true}).click();
      const pendingUpload=page.waitForResponse(res=>res.url().endsWith("/api/admin/media") && res.request().method()==="POST");
      await page.getByRole("dialog").locator('input[type="file"]').setInputFiles({name:"qa-browser.png",mimeType:"image/png",buffer:bytes});
      const uploaded=await pendingUpload;
      assert.equal(uploaded.status(),201);
      const {media:browserMedia}=await uploaded.json();
      await page.getByText(browserMedia.url,{exact:true}).waitFor();
      const slider=page.getByRole("slider",{name:"Posição horizontal"});
      if(await slider.count()) await slider.fill("35");
      await page.getByRole("button",{name:"Aplicar Imagem",exact:true}).click();
      await publishUi();
      assert.ok((await (await request("/sobre-nos.html")).text()).includes(browserMedia.url));
      await page.setViewportSize({width:390,height:844});
      await enterEditor("/sobre-nos.html");
      dialog=await openPicker();
      assert.equal(await dialog.locator(".ec-ie-media-card").count(),slots);
      await dialog.locator(".ec-ie-media-card").first().click();
      await page.getByRole("button",{name:"Remover imagem",exact:true}).click();
      await page.getByRole("button",{name:"Aplicar remoção",exact:true}).click();
      await publishUi();
      assert.ok(!(await (await request("/sobre-nos.html")).text()).includes(browserMedia.url));
      console.log("PASS real browser desktop upload, mobile removal, publication and reload",role.name,slots);
      for (const {routePath} of sitePages) {
        await enterEditor(routePath);
        const picker=await openPicker();
        const count=await picker.locator(".ec-ie-media-card").count();
        assert.ok(count>0,routePath);
        await page.getByRole("button",{name:"Fechar lista de imagens"}).click();
        if(role.name==="admin") slotCounts.set(routePath,count);
        else assert.equal(count,slotCounts.get(routePath),routePath+" slot parity");
      }
      console.log("PASS responsive browser picker for all routes",role.name);
      await context.close();
    }
  }
  for (const {routePath} of sitePages) {
    const html = await readFile(routePath==="/"?"index.html":routePath.slice(1),"utf8");
    const [[page]] = await connection.execute("SELECT id FROM pages WHERE route_path=?",[routePath]);
    assert.ok(page);
    let fields = editableFieldsForRoute(html,routePath);
    for(const role of roles) {
      const privatePage=await check(await request(routePath,role.cookie),200,role.name+" private page");
      const markup=await privatePage.text();
      assert.ok(markup.includes("data-ec-image-key"),routePath+" annotations");
      fields=mutateMedia(fields,role.media.url);
      const stored=await publish(role.cookie,page.id,fields,role.name+" publish "+routePath);
      fields=hydrateEditableFields(html,stored,routePath);
      verifyFields(fields,role.media.url);
      const reloaded=await check(await request(routePath),200,"public reload");
      assert.ok((await reloaded.text()).includes(role.media.url),routePath+" public image");
      await check(await request("/api/admin/media",role.cookie,json("DELETE",{id:role.media.id})),409,"protect referenced/history");
    }
    console.log("PASS both roles publish all media slots and public reload",routePath);
  }
  // Removal on every page with the editor; each publication remains within the rate limit.
  for(const {routePath} of sitePages) {
    const html=await readFile(routePath==="/"?"index.html":routePath.slice(1),"utf8");
    const [[page]]=await connection.execute("SELECT p.id,v.content FROM pages p JOIN page_versions v ON p.published_version_id=v.id WHERE p.route_path=?",[routePath]);
    const fields=mutateMedia(hydrateEditableFields(html,typeof page.content==="string"?JSON.parse(page.content):page.content,routePath),REMOVED_IMAGE_URL,true);
    const stored=await publish(editor,page.id,fields,"editor remove "+routePath);
    verifyFields(hydrateEditableFields(html,stored,routePath),REMOVED_IMAGE_URL);
    const reloaded=await check(await request(routePath),200,"public reload removed");
    assert.ok((await reloaded.text()).includes(REMOVED_IMAGE_URL),routePath+" removal persisted");
    console.log("PASS editor removal and reload",routePath);
  }
  await check(await request(REMOVED_IMAGE_URL),200,"transparent slot");
  console.log("PASS all 15 routes, real API and MySQL persistence");
  }

} finally {
  if(browser) await browser.close();
  await connection.end();
}
