// Dread Run : cache hors-ligne
const C='dreadrun-v1';
const CORE=["./", "index.html", "manifest.webmanifest", "fonts.css", "icons/icon-180.png", "icons/icon-192.png", "icons/icon-512.png", "fonts/bungee-400.woff2", "fonts/rubik-400.woff2", "fonts/rubik-500.woff2", "fonts/rubik-700.woff2", "fonts/rubik-800.woff2"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request; if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
  // réseau d'abord (pour les mises à jour), cache si hors-ligne
  e.respondWith(fetch(r).then(res=>{if(res.ok){const cp=res.clone();caches.open(C).then(c=>c.put(r,cp))}return res})
    .catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||(r.mode==='navigate'?caches.match(new URL('index.html',r.url)):undefined))));
});
