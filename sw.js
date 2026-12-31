/* hoony8355.github.io 공용 서비스워커: 같은 출처 GET 요청은 네트워크 우선, 오프라인이면 캐시로 응답 (HubKit v1.3이 등록). 문제가 생기면 이 파일을 아래 '킬스위치' 버전으로 교체한다. */
var V='hk-v1';
self.addEventListener('install',function(){self.skipWaiting()});
self.addEventListener('activate',function(e){e.waitUntil((async function(){var ks=await caches.keys();for(var i=0;i<ks.length;i++)if(ks[i]!==V)await caches.delete(ks[i]);await self.clients.claim()})())});
self.addEventListener('fetch',function(e){var r=e.request;if(r.method!=='GET')return;var u=new URL(r.url);if(u.origin!==location.origin||u.pathname==='/sw.js')return;
 if(r.cache==='only-if-cached'&&r.mode!=='same-origin')return;
 e.respondWith((async function(){try{var res=await fetch(r);if(res&&res.ok&&res.type==='basic'){var c=await caches.open(V);c.put(r,res.clone())}return res}catch(err){var m=await caches.match(r,{ignoreSearch:r.mode==='navigate'});if(m)return m;throw err}})())});
