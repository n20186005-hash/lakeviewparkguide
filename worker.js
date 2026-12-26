// Static Astro pages; ASSETS is bound in Wrangler.
export default {
 async fetch(request,env){
  const url=new URL(request.url),head=request.method==='HEAD';
  if(url.hostname==='www.lakeviewparkguide.com'||(url.hostname==='lakeviewparkguide.com'&&url.protocol==='http:')){url.hostname='lakeviewparkguide.com';url.protocol='https:';return new Response(null,{status:308,headers:{Location:url.href}});}
  if(url.pathname==='/api/weather'){
   if(!['GET','HEAD'].includes(request.method))return new Response(null,{status:405,headers:{Allow:'GET, HEAD'}});
   return new Response(null,{status:410,headers:{'Cache-Control':'no-store'}});
  }
  if(['GET','HEAD'].includes(request.method)&&['/index','/index.html'].includes(url.pathname)){url.pathname='/';return new Response(null,{status:308,headers:{Location:url.href}});}
  const alias=/^\/404(?:\/|\.html)?$/.test(url.pathname);
  const response=await env.ASSETS.fetch(alias?new Request(new URL('/404.html',url),{method:'GET'}):request);
  if(alias||response.status===404){const error=alias?response:await env.ASSETS.fetch(new Request(new URL('/404.html',url),{method:'GET'}));const headers=new Headers(error.headers);headers.delete('Location');headers.set('X-Robots-Tag','noindex');headers.set('Cache-Control','no-store');return new Response(head?null:error.body,{status:404,headers});}
  return head?new Response(null,{status:response.status,headers:response.headers}):response;
 }
};
