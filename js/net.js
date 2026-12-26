// ---------- الاتصال بين التلفونات: كل الرسائل بتمرق من سيرفر الموقع، فبيشتغل ع أي شبكة ----------
const Net=(()=>{
const HOME='wss://ahwet-el-sham.pages.dev/net',base=()=>/^http/.test(location.protocol)?location.origin.replace(/^http/,'ws')+'/net':HOME;
const rnd=()=>[...crypto.getRandomValues(new Uint8Array(16))].map(x=>x.toString(16).padStart(2,'0')).join('');
// مفتاح لكل تبويب: بيرجّع المضيف لنفس الغرفة بعد التحديث
const key=()=>{try{let k=sessionStorage.getItem('sham.net');if(!k)sessionStorage.setItem('sham.net',k=rnd());return k}catch{return key.k||(key.k=rnd())}};
const WHY={4004:'peer-unavailable',4008:'away',4009:'unavailable-id',4003:'full'};
class Ev{constructor(){this.h={}}on(t,f){(this.h[t]=this.h[t]||[]).push(f);return this}once(t,f){const g=(...a)=>{this.h[t]=this.h[t].filter(x=>x!=g);f(...a)};return this.on(t,g)}emit(t,...a){for(const f of[...this.h[t]||[]])f(...a)}}
// خط واحد مع نبض: إذا ما رجع الجواب، الخط ميت ولو المتصفح لسا ما عرف
const wire=(room,role,extra,cb)=>{let w,dead=false,up=false,ask=0,iv,to;const end=c=>{if(dead)return;dead=true;clearInterval(iv);clearTimeout(to);try{w.close(c>=4000?c:1000)}catch{}cb.end(c,up)};
  try{w=new WebSocket(`${base()}?room=${room}&role=${role}&key=${key()}${extra}`)}catch{setTimeout(()=>end(1006));return{send(){},check(){},end}}
  to=setTimeout(()=>end(1006),12000);
  const ping=()=>{if(w.readyState!=1)return;if(ask&&Date.now()-ask>7000)return end(1006);if(!ask){ask=Date.now();w.send('ping')}};
  w.onmessage=e=>{if(dead)return;if(e.data=='pong'){ask=0;return}if(!up){up=true;clearTimeout(to);iv=setInterval(ping,8000);cb.up()}cb.msg(e.data)};
  w.onclose=e=>end(e.code);
  return{send:m=>{if(w.readyState==1)w.send(m)},check(){if(w.readyState>1)return end(1006);if(up){ask=0;ping();setTimeout(()=>{if(ask)end(1006)},5000)}},end}};
class Host extends Ev{
  constructor(room){super();this.room=room;this.c=new Map();this.q=[];this.destroyed=false;this.ok=false;this.tries=0;this.vis=()=>{if(document.visibilityState=='visible')this.wake()};document.addEventListener('visibilitychange',this.vis);addEventListener('online',this.vis);setTimeout(()=>this.dial())}
  dial(){if(this.destroyed)return;clearTimeout(this.rt);this.rt=0;this.live=false;
    this.w=wire(this.room,'host',this.ok?'':'&fresh=1',{up:()=>{this.live=true;this.tries=0},msg:m=>this.msg(m),end:c=>{this.live=false;if(this.destroyed)return;
      if(c==4001){this.stop();return this.emit('error',{type:'replaced'})}
      if(c==4009||!this.ok&&this.tries>=2){this.stop();return this.emit('error',{type:WHY[c]||'network'})}
      this.rt=setTimeout(()=>this.dial(),Math.min(4000,400*2**this.tries++))}})}
  wake(){if(this.destroyed)return;if(this.rt)this.dial();else this.w?.check()}
  put(m){this.live?this.w.send(m):this.q.length<400&&this.q.push(m)}
  add(id){if(this.c.has(id))return;const c=new Ev();Object.assign(c,{open:true,send:d=>{if(c.open)this.put(id+'|'+JSON.stringify(d))},close:()=>{if(!c.open)return;this.put('-'+id);this.gone(id)}});this.c.set(id,c);this.emit('connection',c);c.emit('open')}
  gone(id){const c=this.c.get(id);if(!c)return;this.c.delete(id);c.open=false;c.emit('close')}
  msg(m){if(m[0]=='='){const on=m.slice(1).split(',').filter(Boolean);for(const id of[...this.c.keys()])if(!on.includes(id))this.gone(id);on.forEach(id=>this.add(id));const q=this.q;this.q=[];q.forEach(x=>this.w.send(x));if(!this.ok){this.ok=true;this.emit('open')}return}
    if(m[0]=='+')return this.add(m.slice(1));if(m[0]=='-')return this.gone(m.slice(1));
    const i=m.indexOf('|'),c=this.c.get(m.slice(0,i));if(!c)return;let d;try{d=JSON.parse(m.slice(i+1))}catch{return}c.emit('data',d)}
  stop(){this.destroyed=true;clearTimeout(this.rt);document.removeEventListener('visibilitychange',this.vis);removeEventListener('online',this.vis)}
  destroy(){if(this.destroyed)return;this.stop();this.w?.end(4000)}}
// اللاعب: نفس الشي بس خط واحد عالمضيف. الأخطاء: peer-unavailable, away, full, network
class Guest extends Ev{
  constructor(room){super();this.open=false;this.destroyed=false;this.vis=()=>{if(document.visibilityState=='visible')this.w?.check()};document.addEventListener('visibilitychange',this.vis);
    setTimeout(()=>{if(this.destroyed)return;this.w=wire(room,'guest','',{up:()=>{this.open=true;this.emit('open')},msg:m=>{if(m=='!')return;let d;try{d=JSON.parse(m)}catch{return}this.emit('data',d)},
      end:(c,up)=>{const was=this.open;this.open=false;this.off();if(this.destroyed)return;this.destroyed=true;was?this.emit('close'):this.emit('error',{type:WHY[c]||'network'})}})})}
  off(){document.removeEventListener('visibilitychange',this.vis)}
  send(d){if(this.open)this.w.send(JSON.stringify(d))}
  close(){this.destroy()}
  destroy(){if(this.destroyed)return;this.destroyed=true;this.open=false;this.off();this.w?.end(1000)}}
return{host:r=>new Host(r),join:r=>new Guest(r)}})();
