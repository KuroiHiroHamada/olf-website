// ===== the search pages (cargo-istanbul-to-accra.html, prefab-houses-ghana.html) =====
// Rates and houses come from the admin content, so these pages follow every change you publish.
const PG={
 esc:s=>String(s??"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c])),
 usd:(C,n)=>((C.calc||{}).sym||"$")+Math.round(n).toLocaleString("en-US"),
 lanes:C=>(C.lanes||[]).filter(l=>!l.off&&/istanbul/i.test(l.route)&&/accra/i.test(l.route)),
 name:{air:"Air freight",sea:"Sea freight",road:"Road freight"},
 // same sum as the freight calculator, for packages given as [quantity, kg, length, width, height in cm]
 price(C,l,[q,w,a,b,c]){const K=C.calc||{},kg=q*w,m3=q*a*b*c/1e6,u=l.mode=="sea"?Math.max(m3,kg/1000):Math.max(kg,m3*1e6/(l.mode=="air"?+K.divAir||6000:+K.divRoad||3000)),r=+l.rate||0,min=+l.minU>0?l.minU*r:+l.min||0,base=Math.max(min,u*r);return base*(1+(+K.fuel||0)/100)},
 range(C,l,p){const a=PG.usd(C,PG.price(C,l,p)),b=+l.rateTo>+l.rate?PG.usd(C,PG.price(C,{...l,rate:+l.rateTo},p)):a;return a==b?a:a+" to "+b},
 rates(C){const L=PG.lanes(C);return L.length?`<table class="tbl"><thead><tr><th>Method</th><th>Rate</th><th>Minimum charge</th><th>Usual transit time</th></tr></thead><tbody>${L.map(l=>`<tr><th scope="row">${PG.name[l.mode]||PG.esc(l.mode)}</th><td>${PG.usd(C,l.rate)}${+l.rateTo>+l.rate?" to "+PG.usd(C,l.rateTo):""} per ${l.mode=="sea"?"m³":"kg"}</td><td>${PG.usd(C,+l.minU>0?l.minU*l.rate:+l.min||0)}</td><td>${PG.esc(l.days)||"Ask us"}</td></tr>`).join("")}</tbody></table>`:"<p>Our rates for this route are being updated. Send us your details and we will quote you.</p>"},
 examples(C){const L=PG.lanes(C),E=[["One 20 kg carton, 60 x 40 x 40 cm",[1,20,60,40,40]],["Five 20 kg cartons, 60 x 40 x 40 cm each",[5,20,60,40,40]],["Twenty 20 kg cartons, 60 x 40 x 40 cm each",[20,20,60,40,40]]];
  return L.length?`<table class="tbl"><thead><tr><th>Shipment</th>${L.map(l=>`<th>${PG.name[l.mode]||PG.esc(l.mode)}</th>`).join("")}</tr></thead><tbody>${E.map(([n,p])=>`<tr><th scope="row">${n}</th>${L.map(l=>`<td>about ${PG.range(C,l,p)}</td>`).join("")}</tr>`).join("")}</tbody></table>`:""},
 houses:C=>(C.houses||[]).filter(h=>!h.off).map(h=>{const s=String(h.n).trim().toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,""),i=(h.imgs&&h.imgs[0])||h.img;return`<a class="house" href="prefab.html#h/${s}"><div class="pic" style="background:${PG.esc(h.c)}">${i?`<img src="${PG.esc((h.thumbs||{})[i]||i)}" alt="Prefab house ${PG.esc(h.n)}, ${PG.esc(h.size)}" loading="lazy" decoding="async">`:PG.esc(h.e)}</div><div class="in"><h3 style="text-align:left;margin:0">${PG.esc(h.n)}</h3><span class="tag">${PG.esc(h.size)}</span><span class="tag">${PG.esc(h.type)}</span><p style="color:var(--blue);margin-top:8px">Walk through it in 3D →</p></div></a>`}).join("")};
if(typeof module!="undefined")module.exports=PG;
else{for(const k of["rates","examples","houses"])document.querySelectorAll(`[data-pg="${k}"]`).forEach(e=>e.innerHTML=PG[k](CONTENT));
 document.querySelectorAll("a[data-wa]").forEach(a=>{const n=waNum(a.dataset.topic||"general");if(n){a.href=`https://wa.me/${n}?text=${encodeURIComponent(a.dataset.wa)}`;a.target="_blank";a.rel="noopener"}})}
