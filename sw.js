/* Guarda o carregador e o pacote trancado para o site abrir sem internet.
   Rede primeiro; sem rede, a última cópia guardada. */
var CACHE='bm-site-202611272149';
self.addEventListener('install',function(e){self.skipWaiting();e.waitUntil(caches.open(CACHE).then(function(c){return c.addAll(['./','./app.enc?v=202611272149']).catch(function(){});}));});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(ks){return Promise.all(ks.filter(function(k){return k!==CACHE;}).map(function(k){return caches.delete(k);}));}).then(function(){return self.clients.claim();}));});
self.addEventListener('fetch',function(e){
  var u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
  e.respondWith(fetch(e.request).then(function(r){if(r&&r.ok){var c=r.clone();caches.open(CACHE).then(function(cc){cc.put(e.request,c);});}return r;}).catch(function(){return caches.match(e.request,{ignoreSearch:true});}));
});
