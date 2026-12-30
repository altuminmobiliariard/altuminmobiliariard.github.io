self.addEventListener('install',function(e){self.skipWaiting()});
self.addEventListener('activate',function(e){e.waitUntil(self.clients.claim())});
self.addEventListener('fetch',function(e){var r=e.request;if(r.method!=='GET'||/\.(mp4|mp3)$/.test(r.url))return;e.respondWith(fetch(r).then(function(x){if(x&&x.ok&&new URL(r.url).origin===location.origin){var c=x.clone();caches.open('altum-v1').then(function(k){k.put(r,c)})}return x}).catch(function(){return caches.match(r).then(function(m){return m||caches.match('index.html')})}))});
