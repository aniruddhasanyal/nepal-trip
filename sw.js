// Nepal trip planner – offline support. Caches the app itself and map tiles you've viewed.
const APP="nepal26-app-v1",TILES="nepal26-tiles-v1",MAX_TILES=3000;
const SHELL=["./","./index.html","./manifest.webmanifest","./icon-192.png","./icon-512.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(APP).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith("nepal26-")&&k!==APP&&k!==TILES).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
const isTile=u=>/tile\.opentopomap\.org|basemaps\.cartocdn\.com|tile\.openstreetmap\.org/.test(u.hostname);
async function trimTiles(){const c=await caches.open(TILES);const ks=await c.keys();if(ks.length>MAX_TILES)for(const k of ks.slice(0,ks.length-MAX_TILES))await c.delete(k)}
self.addEventListener("fetch",e=>{const r=e.request;if(r.method!=="GET")return;const u=new URL(r.url);
  if(u.origin===location.origin){ // app files: network first (gets updates), fall back to cache offline
    e.respondWith(fetch(r).then(res=>{const cp=res.clone();caches.open(APP).then(c=>c.put(r,cp));return res}).catch(()=>caches.match(r).then(m=>m||caches.match("./index.html"))));return}
  if(isTile(u)){ // map tiles you've looked at: cache first, so they work offline later
    e.respondWith(caches.open(TILES).then(async c=>{const m=await c.match(r);if(m)return m;const res=await fetch(r);if(res.ok||res.type==="opaque"){c.put(r,res.clone());trimTiles()}return res}).catch(()=>caches.match(r)));return}
  // everything else (Google sign-in, Drive, weather, routing) goes straight to the network
});
