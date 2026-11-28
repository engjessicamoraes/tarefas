/* Guarda o carregador e o pacote trancado para o site abrir sem internet.
   Rede primeiro; sem rede, a última cópia guardada. */
var CACHE='bm-site-202611280148';
self.addEventListener('install',function(e){self.skipWaiting();e.waitUntil(caches.open(CACHE).then(function(c){return c.addAll(['./','./app.enc?v=202611280148']).catch(function(){});}));});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(ks){return Promise.all(ks.filter(function(k){return k!==CACHE;}).map(function(k){return caches.delete(k);}));}).then(function(){return self.clients.claim();}));});
self.addEventListener('fetch',function(e){
  var u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
  /* a página sempre confere a versão nova na rede (sem esperar o cache do navegador) */
  var req=e.request.mode==='navigate'?fetch(e.request.url,{cache:'no-cache',credentials:'same-origin'}):fetch(e.request);
  e.respondWith(req.then(function(r){if(r&&r.ok){var c=r.clone();caches.open(CACHE).then(function(cc){cc.put(e.request,c);});}return r;}).catch(function(){return caches.match(e.request,{ignoreSearch:true});}));
});
