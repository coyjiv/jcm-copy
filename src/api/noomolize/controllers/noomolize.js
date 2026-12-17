"use strict";

const crypto = require("node:crypto");

const ATTRIBUTE_KEYS = new Set([
  "type", "required", "repeatable", "component", "components", "target",
  "relation", "multiple", "enum", "default", "customField", "private",
  "min", "max", "minLength", "maxLength", "regex", "allowedTypes",
  "targetField", "displayName",
]);
const SYSTEM_FIELDS = new Set(["id", "documentId", "createdAt", "updatedAt", "publishedAt", "createdBy", "updatedBy", "locale", "localizations"]);

function authorized(ctx) {
  const expected = process.env.NOOMOLIZE_BRIDGE_TOKEN || "";
  // When the fork uses Strapi authentication, routes require a verified API
  // token. Never accept an end-user JWT, a read-only token or public access.
  if (!expected) return ctx.state.auth?.strategy?.name === "content-api-token"
    && ctx.state.auth?.credentials?.type === "full-access";
  const value = String(ctx.request.headers.authorization || "");
  const supplied = value.startsWith("Bearer ") ? value.slice(7) : "";
  if (Buffer.byteLength(supplied) !== Buffer.byteLength(expected)) return false;
  return crypto.timingSafeEqual(Buffer.from(supplied), Buffer.from(expected));
}

function cleanAttributes(attributes = {}) {
  return Object.fromEntries(Object.entries(attributes)
    .filter(([name, attribute]) => !SYSTEM_FIELDS.has(name) && attribute && !attribute.private)
    .map(([name, attribute]) => [
      name,
      Object.fromEntries(Object.entries(attribute).filter(([key]) => ATTRIBUTE_KEYS.has(key))),
    ]));
}

function cleanContentType(uid, schema) {
  const info = schema.info || {};
  return {
    uid,
    kind: schema.kind,
    collectionName: schema.collectionName,
    singularName: info.singularName,
    pluralName: info.pluralName,
    displayName: info.displayName || info.singularName,
    draftAndPublish: Boolean(schema.options && schema.options.draftAndPublish),
    apiId: info.pluralName,
    attributes: cleanAttributes(schema.attributes),
  };
}

function cleanComponent(uid, schema) {
  const attributes = cleanAttributes(schema.attributes);
  if (uid === "shared.signal-with-quote") delete attributes.signalQuote;
  const parts = uid.split(".");
  return {
    uid,
    kind: "component",
    collectionName: schema.collectionName,
    singularName: parts[1] || uid,
    pluralName: parts[1] || uid,
    displayName: (schema.info && schema.info.displayName) || parts[1] || uid,
    draftAndPublish: false,
    attributes,
  };
}

function stable(value) {
  if (Array.isArray(value)) return value.map(stable);
  if (!value || typeof value !== "object") return value;
  return Object.fromEntries(Object.keys(value).sort().map((key) => [key, stable(value[key])]));
}

const files = () => strapi.db.query("plugin::upload.file");
const folders = () => strapi.db.query("plugin::upload.folder");
const upload = () => strapi.plugin("upload").service("upload");
const columns=["id","name","url","mime","alternativeText","caption","width","height","formats","folderPath","hash","updatedAt","ext"];
const safeName = s => typeof s==="string" && s.trim() && s.length<=240 && !/[\\/\x00-\x1f]/.test(s) && ![".",".."].includes(s);
async function destination(path){
 if(!path)return null;
 const parts=path.split("/");
 if(parts.length>8||!parts.every(safeName))throw Error("Invalid folder");
 let parent=null, base="/";
 for(const name of parts){
  const matches=await folders().findMany({where:{name}});
  let folder=matches.find(f=>f.path.slice(0,f.path.lastIndexOf("/"))===(base==="/"?"":base));
  if(!folder)folder=await strapi.plugin("upload").service("folder").create({name,parent},{});
  parent=folder.id;
  base=folder.path;
 }
 return parent;
}
module.exports = {
  async catalog(ctx){
    if(!authorized(ctx))return ctx.unauthorized();
    const page=Number(ctx.query.page||1);
    if(!Number.isSafeInteger(page)||page<1)return ctx.badRequest();
    const id=Number(ctx.query.assetId);
    if(ctx.query.assetId&&(!Number.isSafeInteger(id)||id<1))return ctx.badRequest();
    const rows=await files().findMany({select:columns,...(id?{where:{id}}:{}),orderBy:{id:"asc"},offset:(page-1)*100,limit:100});
    ctx.body={rows,folders:page===1?await folders().findMany({select:["id","name","path"]}):[]};
  },
  async commit(ctx){
    if(!authorized(ctx))return ctx.unauthorized();
    const {token}=ctx.request.body;
    const file=ctx.request.files?.files;
    if(typeof token !== "string"||!/^[a-z0-9]{20,40}$/.test(token)||!file||!safeName(file.originalFilename))return ctx.badRequest();
    const prefix="studio"+token;
    let asset=await files().findOne({where:{hash:{$startsWith:prefix}}});
    if(!asset){
      const ext=require("node:path").extname(file.originalFilename);
      [asset]=await upload().upload({data:{fileInfo:{name:prefix+ext}},files:file});
    }
    if(asset.name.startsWith(prefix))await upload().updateFileInfo(asset.id,{name:file.originalFilename});
    ctx.body=await files().findOne({where:{id:asset.id},select:columns});
  },
  async metadata(ctx){
    if(!authorized(ctx))return ctx.unauthorized();
    const {id,name,alternativeText,folder,expected}=ctx.request.body;
    if(!Number.isSafeInteger(id)||!safeName(name)||typeof folder!=="string"||!(alternativeText===null||typeof alternativeText==="string"&&alternativeText.length<=2000))return ctx.badRequest();
    await strapi.db.transaction(async()=>{
      const current=await files().findOne({where:{id},select:columns});
      if(!current||String(new Date(current.updatedAt).getTime())!==String(Date.parse(expected)))return ctx.conflict("Asset changed");
      const dest=await destination(folder);
      await upload().updateFileInfo(id,{name,alternativeText,folder:dest});
      // The plugin treats null as "keep" so restore an originally absent alt explicitly.
      if(alternativeText===null&&current.alternativeText!==null) await files().update({where:{id},data:{alternativeText:null}});
      const result=await files().findOne({where:{id},select:columns});
      if(result.url!==current.url||result.hash!==current.hash||result.name!==name||result.alternativeText!==alternativeText||JSON.stringify(result.formats)!==JSON.stringify(current.formats))throw Error("Metadata verification failed");
      ctx.body=result;
    });
  },
  async schema(ctx) {
    if (!authorized(ctx)) return ctx.unauthorized("Invalid Noomolize bridge token");

    const contentTypes = Object.entries(strapi.contentTypes)
      .filter(([uid, schema]) => uid.startsWith("api::") && ["singleType", "collectionType"].includes(schema.kind))
      .map(([uid, schema]) => cleanContentType(uid, schema))
      .sort((a, b) => a.uid.localeCompare(b.uid));
    const components = Object.entries(strapi.components)
      .map(([uid, schema]) => cleanComponent(uid, schema))
      .sort((a, b) => a.uid.localeCompare(b.uid));
    const catalog = { protocol: "noomolize-schema/1", contentTypes, components };
    const fingerprint = crypto.createHash("sha256").update(JSON.stringify(stable(catalog))).digest("hex");

    ctx.set("Cache-Control", "private, max-age=30");
    ctx.body = { ...catalog, fingerprint };
  },
};
