// POST /suggest {k,txt,by}: اقتراح من زائر، بينحفظ بغرفة خاصة اسمها suggestions
const R=(s)=>new Response(null,{status:s});
export const onRequestPost=async({request,env})=>{
  let h='';try{h=new URL(request.headers.get('Origin')||'').hostname}catch{}
  if(h!=new URL(request.url).hostname)return R(403);
  if(+(request.headers.get('Content-Length')||0)>8000)return R(413);
  let d;try{const t=await request.text();if(t.length>8000)return R(413);d=JSON.parse(t)}catch{return R(400)}
  const s=(v,n)=>typeof v=='string'?v.trim().slice(0,n):'',k=s(d?.k,10),txt=s(d?.txt,800),by=s(d?.by,30);
  if(!['game','q','bug','idea'].includes(k)||txt.length<2)return R(400);
  return env.ROOMS.get(env.ROOMS.idFromName('suggestions')).fetch('https://rooms/suggest',{method:'POST',body:JSON.stringify({k,txt,by,ip:request.headers.get('CF-Connecting-IP')||''})})};
// GET /suggest?after=رقم: الاقتراحات العلنية الجديدة
export const onRequestGet=({request,env})=>{const a=Math.max(0,parseInt(new URL(request.url).searchParams.get('after'),10)||0);
  return env.ROOMS.get(env.ROOMS.idFromName('suggestions')).fetch('https://rooms/suggest?after='+a)};
