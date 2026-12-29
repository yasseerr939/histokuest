'use strict';
const CACHE='histokuest-29-quality2',SCOPE=self.registration.scope;
const CORE=['./kuest-practice.css?v=1','./kuest-shell.css?v=1','./kuest-shell.js?v=1','./','./kuest-polish.css?v=3','./estudio/','./estudio/retos-historia.js?v=1','./estudio/app.js?v=7','./historia-del-dia/','./historia-del-dia/daily.js?v=2','./index.html','./brand.svg?v=brand-2','./favicon.svg?v=brand-2','./icon-maskable.svg?v=brand-2','./manifest.webmanifest?v=brand-2','./favicon-48.png?v=brand-2','./favicon.ico?v=brand-2','./icon-192.png?v=brand-2','./icon-512.png?v=brand-2','./icon-maskable-192.png?v=brand-2','./icon-maskable-512.png?v=brand-2','./apple-touch-icon.png?v=brand-2','./style.css?v=6','./app.js?v=quality1','./data.js?v=quality1','./land.js?v=2','./brand.svg?v=2','./manifest.webmanifest?v=2','./icon-maskable.svg?v=2','./guias/estudio.css','./ejercicios/','./guias/transferir-progreso/','./guias/curso-aplicado/','./guias/curso-aplicado/practica.js?v=5'];
const core=new Set(CORE.map(p=>new URL(p,SCOPE).href));
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(CORE.map(path=>new Request(new URL(path,SCOPE),{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil((async()=>{const cache=await caches.open(CACHE);for(const k of await caches.keys())if(k.startsWith('histokuest-')&&k!==CACHE){const old=await caches.open(k);for(const req of await old.keys()){const u=new URL(req.url);if(u.pathname!=='/'&&u.pathname.endsWith('/')&&!u.search&&!(await cache.match(req)))await cache.put(req,await old.match(req));}await caches.delete(k)}await self.clients.claim()})()));
self.addEventListener('fetch',event=>{const r=event.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==self.location.origin)return;
if(r.mode==='navigate'){u.search='';u.hash='';event.respondWith((async()=>{const cache=await caches.open(CACHE);try{const fresh=await fetch(r,{cache:'no-cache'});if(fresh.status>=500)return (await cache.match(u.href))||fresh;if(fresh.ok)await cache.put(u.href,fresh.clone()).catch(()=>{});return fresh}catch{const cached=await cache.match(u.href);return cached||new Response('Esta página todavía no está disponible sin conexión. Puedes volver a HistoKuest para consultar el contenido guardado.',{status:503,headers:{'Content-Type':'text/plain;charset=utf-8'}})}})());return}
if(core.has(u.href))event.respondWith(caches.match(r,{cacheName:CACHE}).then(hit=>hit||fetch(r)));
});



