// 화면 파일은 새 버전을 먼저 받고, 사진과 글꼴은 저장해 둔 것을 먼저 씁니다.
const C="amen-v45",P="amen-photos";
self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C&&x!==P).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{
  const q=e.request,u=new URL(q.url);
  if(q.method!=="GET"||q.headers.has("range")||u.pathname.endsWith(".mp3")||u.hostname==="abacus.jasoncameron.dev")return;
  const img=/\/img\//.test(u.pathname),keep=r=>{if(r.ok||r.type==="opaque"){const c=r.clone();e.waitUntil(caches.open(img?P:C).then(x=>x.put(q,c)).catch(()=>{}))}return r};
  const slow=u.origin!==location.origin||/\/(img)\//.test(u.pathname)||/icon-/.test(u.pathname);
  e.respondWith(slow?caches.match(q).then(r=>r||fetch(q).then(keep)):fetch(q.mode==="navigate"?new Request(q.url,{cache:"no-cache",credentials:"same-origin"}):new Request(q,{cache:"no-cache"})).then(keep).catch(()=>caches.match(q).then(r=>r||caches.match("./"))));
});
