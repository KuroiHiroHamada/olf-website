// ===== share pages: one small page per house, hotel, tour and shop item, so shared links show a picture and title =====
// js/share.js is used by the admin (Tools > Share pages). The pages only show a preview, then open the item on the real page.
const shareSlug=s=>String(s??"").trim().toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");
const shareSafe=s=>String(s).replace(/[^a-z0-9_-]/gi,"_");
function shareItems(D,have){const on=k=>(D[k]||[]).filter(x=>x&&!x.off),ids=k=>new Set(on(k).map(x=>x.id)),dn=id=>((D.destinations||[]).find(d=>d.id==id)||{}).n||"",first=o=>(o.imgs&&o.imgs[0])||o.img||"",dests=ids("destinations"),it=[],seen=new Set();
 const add=x=>{if(seen.has(x.k))return;seen.add(x.k);it.push(x)};
 on("houses").forEach(h=>{const s=shareSlug(h.n);if(!s)return;const i=first(h),card="p/"+s+"-"+i.split("/").pop();
  add({k:"house-"+s,n:"Prefab house "+h.n,d:[h.size,h.type].filter(Boolean).join(", ")+". Walk through it in 3D and see the floor plan.",i:have&&have.has(card)?card:i,to:"prefab.html#h/"+s})});
 on("tours").filter(t=>!t.region||dests.has(t.region)).forEach(t=>add({k:"tour-"+shareSafe(t.id),n:t.n,d:t.d,i:first(t),to:"tours.html#tour/"+encodeURIComponent(t.id)}));
 on("hotels").filter(h=>!h.dest||dests.has(h.dest)).forEach(h=>add({k:"hotel-"+shareSafe(h.id),n:h.n,d:[+h.stars?"★".repeat(Math.min(5,+h.stars)):"",dn(h.dest)].filter(Boolean).join(" ")+". "+(h.d||""),i:first(h),to:"hotels.html#hotel/"+encodeURIComponent(h.id)}));
 const secs=ids("sections"),cats=new Set(on("categories").filter(c=>!c.sec||secs.has(c.sec)).map(c=>c.id));
 on("products").filter(p=>!p.cat||cats.has(p.cat)).forEach(p=>add({k:shareSafe(p.id),n:p.n,d:p.d||p.more||"",i:first(p),to:"shop.html#item/"+encodeURIComponent(p.id)}));
 return it}
function sharePage(x,base){const X=s=>String(s??"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c])),u=base+"p/"+x.k+".html",d=X(String(x.d||"").replace(/\s+/g," ").trim().slice(0,160)),t=X(x.n)+" | OLF",i=x.i||"img/share-olf.jpg",im=X(/^https?:/i.test(i)?i:base+encodeURI(i)),to="../"+x.to;
 return `<!doctype html><html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${t}</title><meta name="description" content="${d}"><link rel="canonical" href="${X(u)}"><meta property="og:type" content="website"><meta property="og:site_name" content="OLF | One Life Business Consultants"><meta property="og:title" content="${t}"><meta property="og:description" content="${d}"><meta property="og:url" content="${X(u)}"><meta property="og:image" content="${im}"><meta property="og:image:alt" content="${X(x.n)}"><meta name="twitter:card" content="summary_large_image"><meta http-equiv="refresh" content="1;url=${X(to)}"><script>location.replace(${JSON.stringify(to).replace(/</g,"\\u003c")})</script></head><body><p><a href="${X(to)}">${X(x.n)}</a></p></body></html>\n`}
function shareSitemap(text,it,base,day){return text.replace(/\n?<!--share-->[\s\S]*?<!--\/share-->/,"").replace("</urlset>","<!--share-->\n"+it.map(x=>`<url><loc>${base}p/${x.k}.html</loc><lastmod>${day}</lastmod></url>`).join("\n")+"\n<!--/share-->\n</urlset>")}
const shareList=it=>JSON.stringify(it.map(x=>x.k).sort())+"\n";
if(typeof module!="undefined")module.exports={shareItems,sharePage,shareSitemap,shareList};
