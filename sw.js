'use strict';
const CACHE='histokuest-4';
const CORE=['./','./index.html','./style.css?v=2','./app.js?v=4','./data.js?v=2','./land.js?v=2','./brand.svg?v=2','./manifest.webmanifest?v=2','./icon-maskable.svg?v=2'];
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(CORE.map(path=>new Request(new URL(path,self.registration.scope),{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('histokuest-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{const r=event.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==self.location.origin)return;
const isCore=CORE.some(p=>new URL(p,self.registration.scope).href===u.href);if(r.mode==='navigate'||isCore){event.respondWith((async()=>{try{const fresh=await fetch(r,{cache:'no-cache'});if(!fresh.ok)throw Error('HTTP '+fresh.status);const cache=await caches.open(CACHE);await cache.put(r,fresh.clone());return fresh}catch(e){const cached=await caches.match(r,{cacheName:CACHE});if(cached)return cached;if(r.mode==='navigate'){const home=await caches.match(new URL('./index.html',self.registration.scope).href,{cacheName:CACHE});if(home)return home}return Response.error()}})())}
});
