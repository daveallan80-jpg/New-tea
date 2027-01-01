const json=(data,status=200)=>new Response(JSON.stringify(data),{status,headers:{"content-type":"application/json; charset=utf-8","cache-control":"no-store"}});
function authorized(request,env){return Boolean(env.ACCESS_CODE)&&(request.headers.get("x-access-code")||"")===env.ACCESS_CODE;}
export default {async fetch(request,env){
 const url=new URL(request.url);
 if(url.pathname.startsWith("/api/")){
  if(!authorized(request,env))return json({error:"Access code incorrect or missing."},401);
  if(url.pathname==="/api/entries"&&request.method==="GET"){
   const {results}=await env.DB.prepare("SELECT id,person,created_at FROM tea_entries WHERE created_at >= ? AND created_at < ? ORDER BY created_at DESC").bind("2027-01-01T00:00:00","2028-01-01T00:00:00").all();
   return json({entries:results||[]});
  }
  if(url.pathname==="/api/entries"&&request.method==="POST"){
   let body;try{body=await request.json()}catch{return json({error:"Invalid JSON."},400)}
   if(!["Dave","Sophie"].includes(body.person))return json({error:"Person must be Dave or Sophie."},400);
   const id=crypto.randomUUID(),createdAt=new Date().toISOString();
   if(!createdAt.startsWith("2027-"))return json({error:"This tracker only accepts entries during 2027."},400);
   await env.DB.prepare("INSERT INTO tea_entries (id,person,created_at) VALUES (?,?,?)").bind(id,body.person,createdAt).run();
   return json({id,person:body.person,created_at:createdAt},201);
  }
  if(url.pathname.startsWith("/api/entries/")&&request.method==="DELETE"){
   const id=decodeURIComponent(url.pathname.slice("/api/entries/".length));
   const result=await env.DB.prepare("DELETE FROM tea_entries WHERE id=?").bind(id).run();
   return json({deleted:(result.meta?.changes||0)>0});
  }
  if(url.pathname==="/api/undo"&&request.method==="POST"){
   const latest=await env.DB.prepare("SELECT id FROM tea_entries WHERE created_at >= ? AND created_at < ? ORDER BY created_at DESC LIMIT 1").bind("2027-01-01T00:00:00","2028-01-01T00:00:00").first();
   if(!latest)return json({deleted:false});
   await env.DB.prepare("DELETE FROM tea_entries WHERE id=?").bind(latest.id).run();return json({deleted:true});
  }
  return json({error:"Not found."},404);
 }
 return env.ASSETS.fetch(request);
}};
