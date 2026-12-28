'use strict';
// Deliberately network-only. No credentials, recipe records or image bytes
// are written to CacheStorage. Limit navigation handling to this app's scope.
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()));
self.addEventListener('fetch',event=>{
  const r=event.request;
  if(r.method!=='GET'||r.mode!=='navigate'||!r.url.startsWith(self.registration.scope))return;
  event.respondWith(fetch(r,{cache:'no-store'}).catch(()=>new Response(
    '<!doctype html><html lang="de"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Cookbook offline</title><h1>Cookbook</h1><p>Für den sicheren Zugriff auf dein Kochbuch ist eine Internetverbindung erforderlich. Bitte die App erneut öffnen, sobald du online bist.</p></html>',
    {headers:{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store'}}
  )));
});
