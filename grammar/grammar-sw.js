const cacheName='grammar-club-six-v1';
const home=new URL('./',self.location.href).href;
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const cache=await caches.open(cacheName);
 const res=await fetch(home,{cache:'reload'});
 if(!res.ok||!(await res.clone().text()).includes('grammarClubGrade6.v2'))throw Error('Page unavailable');
 await cache.put(home,res);
 await self.skipWaiting();
})()));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
 const url=new URL(e.request.url);
 if(e.request.mode!=='navigate'||e.request.method!=='GET'||![home,home+'index.html'].includes(url.origin+url.pathname))return;
 e.respondWith((async()=>{
   const cache=await caches.open(cacheName);
   try{
     const response=await fetch(e.request);
     if(response.ok&&(await response.clone().text()).includes('grammarClubGrade6.v2')){
       await cache.put(home,response.clone()).catch(()=>{});
       return response;
     }
     return (await cache.match(home))||response;
   }catch(err){
     const saved=await cache.match(home);
     if(saved)return saved;
     throw err;
   }
 })());
});