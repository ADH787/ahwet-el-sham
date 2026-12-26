// wss://…/net?room=…&role=host|guest&key=…
export const onRequest=({request,env})=>{
  const u=new URL(request.url),o=request.headers.get('Origin')||'',s=u.searchParams;
  if(request.headers.get('Upgrade')!='websocket')return new Response('websocket only',{status:426});
  let h='';try{h=new URL(o).hostname}catch{}
  if(o!='null'&&h!=u.hostname&&h!='localhost'&&h!='127.0.0.1')return new Response('no',{status:403});
  if(!/^(sham-party|sham-tawla)-\d{5}$/.test(s.get('room')||'')||!/^(host|guest)$/.test(s.get('role')||'')||!/^\w{16,64}$/.test(s.get('key')||''))return new Response('bad',{status:400});
  return env.ROOMS.get(env.ROOMS.idFromName(s.get('room'))).fetch(request)};
