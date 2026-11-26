const CACHE = 'bugsy-shell-v7';
const ROOT = new URL('./', self.location.href);
const ASSETS = ['manifest.json','icon-192.png','icon-512.png'].map(p=>new URL(p,ROOT).href);
self.addEventListener('install', event => {event.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting()));});
self.addEventListener('activate', event => {event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('bugsy-shell-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch', event => {
  const r=event.request;
  if(r.method!=='GET')return;
  if(r.mode==='navigate' && new URL(r.url).origin===ROOT.origin){
    event.respondWith(fetch(r,{cache:'no-cache'}).catch(()=>new Response('<!doctype html><html lang="fr"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Bugsy</title><body style="background:#F5EEE5;color:#654536;font:18px system-ui;padding:2rem"><h1>Bugsy</h1><p>Connexion Internet nécessaire.</p><button onclick="location.reload()">Réessayer</button></body></html>',{headers:{'Content-Type':'text/html; charset=utf-8'}})));return;
  }
  if(ASSETS.includes(r.url))event.respondWith(caches.match(r).then(c=>c||fetch(r)));
});
