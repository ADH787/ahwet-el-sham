// ساعي القهوة: بيوصّل الرسائل بين المضيف واللاعبين. غرفة لكل كود، وما بيحفظ شي من اللعب.
// بروتوكول المضيف: "+id" لاعب فات، "-id" طلع، "=id,id" مين موجود، "id|json" رسالة (بالاتجاهين)، "-id" من المضيف = سكّرلو
import {DurableObject} from 'cloudflare:workers';
const MAXG=16,BIG=262144,GRACE=20000,HOLD=600000;
export class Rooms extends DurableObject{
  constructor(ctx,env){super(ctx,env);this.q=[];ctx.setWebSocketAutoResponse(new WebSocketRequestResponsePair('ping','pong'))}
  of(t){return this.ctx.getWebSockets(t).filter(w=>w.readyState==1&&!w.deserializeAttachment()?.x)}
  drop(w,c,r){const a=w.deserializeAttachment();w.serializeAttachment({...a,x:1});try{w.close(c,r)}catch{}}
  tell(m){const h=this.of('host')[0];if(h)try{return h.send(m)}catch{}if(this.q.length<300)this.q.push(m)}
  // صندوق الاقتراحات: جدول واحد. رقم الشبكة بيضل بالذاكرة بس لنمنع الإزعاج، وما بينحفظ
  async note(req){
    const {k,txt,by,ip}=await req.json(),now=Date.now(),H=this.hits=this.hits||new Map();for(const [i,l] of H)if(l.at(-1)<now-3600000)H.delete(i);
    const l=(H.get(ip)||[]).filter(t=>t>now-3600000);if(l.length>=5)return new Response(null,{status:429});
    const q=this.ctx.storage.sql;q.exec('CREATE TABLE IF NOT EXISTS suggestions(id INTEGER PRIMARY KEY,date TEXT,kind TEXT,name TEXT,text TEXT)');this.pub();
    if(q.exec('SELECT COUNT(*) AS n FROM suggestions').one().n>=5000)return new Response(null,{status:507});
    q.exec('INSERT INTO suggestions(date,kind,name,text,pub) VALUES(?,?,?,?,1)',new Date().toISOString().slice(0,16),k,by,txt);H.set(ip,[...l,now]);return new Response(null,{status:204})}
  pub(){const q=this.ctx.storage.sql;if(!q.exec('PRAGMA table_info(suggestions)').toArray().some(c=>c.name=='pub'))q.exec('ALTER TABLE suggestions ADD COLUMN pub INTEGER DEFAULT 0')}
  // بيقراها GitHub ليفتح Issue لكل اقتراح
  list(after){const q=this.ctx.storage.sql;if(!q.exec("SELECT name FROM sqlite_master WHERE name='suggestions'").toArray().length)return Response.json([]);this.pub();
    return Response.json(q.exec('SELECT id,date,kind,name,text FROM suggestions WHERE pub=1 AND id>? ORDER BY id LIMIT 20',after).toArray())}
  async fetch(req){
    if(req.method=='POST')return this.note(req);
    if(new URL(req.url).pathname=='/suggest')return this.list(+new URL(req.url).searchParams.get('after')||0);
    const u=new URL(req.url).searchParams,role=u.get('role'),key=u.get('key'),[a,b]=Object.values(new WebSocketPair());
    const no=(c,r)=>{this.ctx.acceptWebSocket(b,['no']);b.serializeAttachment({x:1});b.close(c,r);return new Response(null,{status:101,webSocket:a})};
    const own=await this.ctx.storage.get('key');
    if(role=='host'){
      if(own&&own!=key)return no(4009,'taken');
      for(const w of this.of('host'))this.drop(w,4001,'replaced');
      if(own!=key)await this.ctx.storage.put('key',key);
      await this.ctx.storage.delete('away');await this.ctx.storage.deleteAlarm();
      if(u.get('fresh')){this.q=[];for(const w of this.of('guest'))this.drop(w,4002,'host restarted')}
      this.ctx.acceptWebSocket(b,['host']);b.serializeAttachment({h:1});
      b.send('='+this.of('guest').map(w=>w.deserializeAttachment().id).join());
      const q=this.q;this.q=[];for(const m of q)if(m[0]!='+'&&m[0]!='-')b.send(m);
    }else{
      if(!own)return no(4004,'none');
      if(!this.of('host').length)return no(4008,'away');
      for(const w of this.of('guest'))if(w.deserializeAttachment().key==key){this.tell('-'+w.deserializeAttachment().id);this.drop(w,4001,'replaced')}
      if(this.of('guest').length>=MAXG)return no(4003,'full');
      const id=crypto.randomUUID().slice(0,8);this.ctx.acceptWebSocket(b,['guest','g:'+id]);b.serializeAttachment({id,key});this.tell('+'+id);b.send('!');
    }
    return new Response(null,{status:101,webSocket:a})}
  webSocketMessage(w,m){
    const a=w.deserializeAttachment();if(!a||a.x||typeof m!='string')return;if(m.length>BIG)return this.drop(w,1009,'big');
    if(!a.h)return this.tell(a.id+'|'+m);
    const go=(id,f)=>{const g=this.ctx.getWebSockets('g:'+id)[0];if(g&&!g.deserializeAttachment().x)try{f(g)}catch{}};
    if(m[0]=='-')return go(m.slice(1),g=>this.drop(g,4000,'closed'));
    const i=m.indexOf('|');if(i>0)go(m.slice(0,i),g=>g.send(m.slice(i+1)))}
  async webSocketClose(w,code){
    const a=w.deserializeAttachment();try{w.close()}catch{}if(!a||a.x)return;w.serializeAttachment({...a,x:1});
    if(!a.h)return this.tell('-'+a.id);
    if(code==4000)return this.end();                                    // المضيف سكّرها عن قصد
    await this.ctx.storage.put('away',Date.now());await this.ctx.storage.setAlarm(Date.now()+GRACE)}
  webSocketError(w){return this.webSocketClose(w,1006)}
  async alarm(){const t=await this.ctx.storage.get('away');if(!t||this.of('host').length)return;
    if(Date.now()-t>=HOLD-1000)return this.end();
    for(const w of this.of('guest'))this.drop(w,4008,'away');await this.ctx.storage.setAlarm(t+HOLD)}
  async end(){for(const w of this.of('guest'))this.drop(w,4000,'closed');this.q=[];await this.ctx.storage.deleteAlarm();await this.ctx.storage.deleteAll()}
}
export default {fetch:()=>new Response('قهوة الشام',{status:404})};
