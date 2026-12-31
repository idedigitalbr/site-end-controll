import assert from "node:assert/strict";
import {createHash, randomBytes} from "node:crypto";
import {readFile, writeFile} from "node:fs/promises";
import mysql from "mysql2/promise";
import sharp from "sharp";
import {load} from "cheerio";
import {chromium} from "@playwright/test";
import {hydrateEditableFields} from "../../src/lib/cms/page-content.ts";
import {serializeEditableFields} from "../../src/components/public/inline-editor/inline-editor-dom.ts";
import {REMOVED_IMAGE_URL} from "../../src/lib/cms/inline-editor-types.ts";

// Explicit disposable CI-only fixture; never operate on a remote DB or production host.
assert.equal(process.env.GITHUB_ACTIONS,"true");
assert.equal(process.env.ENDCONTROL_ISOLATED_QA,"1");
const base = "http://127.0.0.1:3030";
assert.equal(process.env.CMS_QA_URL,base);
const dbUrl = new URL(process.env.DATABASE_URL ?? "");
assert.equal(dbUrl.protocol,"mysql:");
assert.equal(dbUrl.hostname,"127.0.0.1");
assert.equal(dbUrl.port,"33306");
assert.equal(dbUrl.pathname,"/endcontrol_persistence_qa");
const statePath = process.env.QA_STATE;
assert.ok(statePath && statePath.startsWith(process.env.RUNNER_TEMP + "/"));
assert.ok(process.env.CMS_QA_EMAIL?.endsWith("@example.invalid"));
assert.ok(process.env.CMS_QA_PASSWORD);
const db=await mysql.createConnection(dbUrl.href);
const request=(route,cookie,options={}) => fetch(base+route,{...options,redirect:"manual",headers:{Origin:base,...(cookie?{Cookie:cookie}:{}),...options.headers}});
const json=(method,data)=>({method,headers:{"Content-Type":"application/json"},body:JSON.stringify(data)});
async function expectResponse(response,status,label) {assert.equal(response.status,status,label);return response;}
async function login(email,password) {
  const response=await expectResponse(await request("/api/auth/sign-in/email",null,json("POST",{email,password})),200,"fixture login");
  const cookie=response.headers.getSetCookie().map(v=>v.split(";")[0]).join("; ");
  assert.ok(cookie);
  return cookie;
}
const hash=b=>createHash("sha256").update(b).digest("hex");
const route="/";
const source=await readFile("index.html","utf8");
async function published(){
  const [[p]]=await db.execute("SELECT p.id,p.published_version_id,v.version,v.content FROM pages p JOIN page_versions v ON p.published_version_id=v.id AND p.id=v.page_id WHERE p.route_path=?",[route]);
  assert.ok(p,"published fixture Home");
  return {...p,content:typeof p.content==="string"?JSON.parse(p.content):p.content};
}
async function digest(){
  const [p]=await db.query("SELECT route_path,published_version_id,status FROM pages ORDER BY route_path");
  const [v]=await db.query("SELECT id,page_id,version,status,SHA2(CAST(content AS CHAR),256) AS digest FROM page_versions ORDER BY page_id,version");
  const [m]=await db.query("SELECT id,file_name,size_bytes,alt_text FROM cms_media_assets ORDER BY id");
  const [a]=await db.query("SELECT id,page_id,version_id,action FROM cms_page_audit_events ORDER BY id");
  const [g]=await db.query("SELECT id,SHA2(CAST(\`values\` AS CHAR),256) AS digest FROM cms_global_content ORDER BY id");
  return hash(JSON.stringify([p,v,m,a,g]));
}
async function upload(cookie,name,color){
  const bytes=await sharp({create:{width:31,height:23,channels:3,background:color}}).png().toBuffer();
  const form=new FormData();
  form.set("file",new File([bytes],name+".png",{type:"image/png"}));
  form.set("altText","Synthetic QA "+name);
  const r=await expectResponse(await request("/api/admin/media",cookie,{method:"POST",body:form}),201,"image upload");
  const {media}=await r.json();
  assert.match(media.url,/^\/media\/[0-9a-f-]{36}\.png$/);
  return {...media,digest:hash(bytes)};
}
async function publish(cookie,p,fields){
  const r=await expectResponse(await request("/api/admin/inline-editor/publish",cookie,json("POST",{pageId:p.id,expectedPublishedVersionId:p.published_version_id,patches:serializeEditableFields(fields)})),200,"editor publication");
  const result=await r.json();
  const now=await published();
  assert.equal(now.published_version_id,result.version.id);
  assert.equal(now.version,p.version+1);
  return now;
}
async function checkPublic(state,codeMarker){
  const p=await published();
  assert.equal(p.published_version_id,state.versionId,"published pointer survived");
  assert.equal(await digest(),state.dbDigest,"all CMS row fingerprints survived");
  const css=await expectResponse(await request("/src/js/main.js"),200,"versioned code asset");
  const js=await css.text();
  assert.equal(js.includes("QA_RELEASE_MARKER_R1"),codeMarker==="R1");
  assert.equal(js.includes("QA_RELEASE_MARKER_R2"),codeMarker==="R2");
  const html=await expectResponse(await request(route),200,"public Home");
  const $=load(await html.text());
  const fields=hydrateEditableFields(source,p.content,route);
  const replaced=fields.find(f=>f.key===state.replacedKey);
  const removed=fields.find(f=>f.key===state.removedKey);
  assert.ok(replaced && removed);
  assert.equal(replaced.value,state.mediaB.url);
  assert.equal(replaced.objectPosition,"35% 65%");
  assert.equal(removed.value,REMOVED_IMAGE_URL);
  assert.equal(removed.altText,"");
  assert.ok($('img').toArray().some(n=>$(n).attr("src")===state.mediaB.url),"public DOM has published media");
  assert.ok($('img').toArray().some(n=>$(n).attr("src")===REMOVED_IMAGE_URL),"public DOM retains removal");
  assert.ok($.root().text().includes(state.textMarker),"public text marker");
  for(const media of [state.mediaA,state.mediaB]){
    const r=await expectResponse(await request(media.url),200,"uploaded media survived storage");
    assert.equal(hash(Buffer.from(await r.arrayBuffer())),media.digest);
  }
  const removedResponse=await expectResponse(await request(REMOVED_IMAGE_URL),200,"transparent removal asset");
  assert.match(removedResponse.headers.get("content-type")??"",/image\/svg\+xml/);
  console.log("PASS persisted DB/history/audit/media hashes, public DOM and code marker",codeMarker);
}
let browser;
try{
  if(process.argv[2]==="prepare"){
    const admin=await login(process.env.CMS_QA_EMAIL,process.env.CMS_QA_PASSWORD);
    const email="persistence-editor@example.invalid", password=randomBytes(24).toString("hex");
    await expectResponse(await request("/api/auth/admin/create-user",admin,json("POST",{name:"Synthetic editor",email,password,role:"editor"})),200,"fixture editor");
    const editor=await login(email,password);
    const a=await upload(editor,"A","#15375a");
    const b=await upload(editor,"B","#b4763a");
    const orphan=await upload(editor,"unused","#234567");
    await expectResponse(await request("/api/admin/media",editor,json("DELETE",{id:orphan.id})),200,"delete unreferenced image");
    await expectResponse(await request(orphan.url),404,"orphan removed");
    const initial=await published();
    const fields=hydrateEditableFields(source,initial.content,route);
    const images=fields.filter(f=>f.kind==="image"&&f.selector&&f.attribute!=="poster"&&!f.editorPhotoLocked&&!/header|footer|nav/i.test(f.selector));
    assert.ok(images.length>=2,"two editable image slots");
    const [first,second]=images;
    const textField=fields.find(f=>f.kind==="text"&&f.key.includes("h1"))??fields.find(f=>f.kind==="text"&&!f.managedBy);
    assert.ok(textField,"editable text");
    const marker="QA synthetic content 2026";
    const firstFields=fields.map(f=>f.key===first.key?{...f,value:a.url,altText:"QA initially uploaded",objectPosition:"35% 65%"}:f.key===textField.key?{...f,value:marker}:f);
    const v1=await publish(editor,initial,firstFields);
    const secondFields=hydrateEditableFields(source,v1.content,route).map(f=>f.key===first.key?{...f,value:b.url,altText:"QA replacement",objectPosition:"35% 65%"}:f.key===second.key?{...f,value:REMOVED_IMAGE_URL,altText:"",objectPosition:"35% 65%"}:f);
    const v2=await publish(editor,v1,secondFields);
    // Old tab attempting to submit the prior snapshot must not supersede the new publication.
    const stale=await request("/api/admin/inline-editor/publish",editor,json("POST",{pageId:v1.id,expectedPublishedVersionId:v1.published_version_id,patches:serializeEditableFields(firstFields)}));
    assert.equal(stale.status,409,"old published pointer rejected");
    assert.equal((await published()).published_version_id,v2.published_version_id);
    await expectResponse(await request("/api/admin/media",editor,json("DELETE",{id:a.id})),409,"historical referenced image protected");
    const state={versionId:v2.published_version_id,replacedKey:first.key,removedKey:second.key,mediaA:a,mediaB:b,textMarker:marker,dbDigest:await digest()};
    await writeFile(statePath,JSON.stringify(state),{mode:0o600});
    await checkPublic(state,"BASE");
    // Independent browser session verifies authentication and the editor loads persisted values.
    browser=await chromium.launch({headless:true,args:["--disable-dev-shm-usage"]});
    for(const viewport of [{width:1440,height:900},{width:390,height:844}]){
      const context=await browser.newContext({viewport});
      await context.route("**/*",r=>new URL(r.request().url()).origin===base?r.continue():r.abort());
      const auth=await context.request.post(base+"/api/auth/sign-in/email",{data:{email,password},headers:{Origin:base}});
      assert.equal(auth.status(),200);
      const page=await context.newPage();
      await page.goto(base+"/?editor=1",{waitUntil:"domcontentloaded"});
      await page.locator(".ec-ie-role-badge").waitFor({timeout:30000});
      const actual=await page.locator("[data-ec-image-key]").evaluateAll(nodes=>nodes.map(n=>({key:n.getAttribute("data-ec-image-key"),src:n.getAttribute("src")})));
      assert.ok(actual.some(x=>x.key===state.replacedKey&&x.src===b.url),"editor session hydrates replacement");
      assert.ok(actual.some(x=>x.key===state.removedKey&&x.src===REMOVED_IMAGE_URL),"editor session hydrates removal");
      await context.close();
      console.log("PASS authenticated editor reload",viewport.width);
    }
    console.log("PASS real editor upload, substitute, remove, publish, history protection and stale CAS 409");
  } else if(process.argv[2]==="verify"){
    const marker=process.argv[3];
    assert.ok(["BASE","R1","R2"].includes(marker));
    await checkPublic(JSON.parse(await readFile(statePath,"utf8")),marker);
  }else throw new Error("Invalid QA phase");
} finally {if(browser)await browser.close();await db.end();}
