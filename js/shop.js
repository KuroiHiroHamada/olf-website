const PRODUCTS=CONTENT.products,CATS=CONTENT.categories||[],SECTIONS=CONTENT.sections||[],INFO=CONTENT.shopInfo||{};
const KEY="olf_cart";let cart=[],cur={},q="";
try{cart=JSON.parse(localStorage.getItem(KEY))||[]}catch(e){}
const $=i=>document.getElementById(i),money=n=>window.fmtMoney?fmtMoney(n):"$"+n,find=id=>PRODUCTS.find(p=>p.id==id),priced=p=>+p.price>0;
const esc=s=>String(s??"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const itemUrl=p=>(CONTENT.meta&&CONTENT.meta.share)?new URL("p/"+String(p.id).replace(/[^a-z0-9_-]/gi,"_")+".html",location.href).href:location.href.split("#")[0]+"#item/"+encodeURIComponent(p.id);
const catName=id=>(CATS.find(c=>c.id==id)||{}).n||"";
const photos=o=>o.imgs&&o.imgs.length?o.imgs:(o.img?[o.img]:[]);
const pic=(o,k)=>{const u=photos(o)[0];return u?`<img src="${esc(thumbOf(o,u))}" alt="${esc(o.n)}" loading="lazy" decoding="async">`:esc(o[k||"e"]||"")};
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(cart))}catch(e){}drawCart()};
const tile=(href,bg,icon,name,desc,note)=>`<a class="house" href="${href}"><div class="pic" style="background:${esc(bg)}">${icon}</div><div class="in"><h3 style="text-align:left;margin:0">${esc(name)}</h3><p style="margin-top:6px">${esc(desc||"")}</p><span class="tag">${note}</span><p style="color:var(--blue);margin-top:6px">Browse →</p></div></a>`;
const cnt=(n,w,pl)=>n+" "+(n==1?w:pl||w+"s");
let lastH=null;
function route(){let h=decodeURIComponent(location.hash.slice(1)),openId=null;if(h.startsWith("item/")){const p=find(h.slice(5));if(p){const c=CATS.find(x=>x.id==p.cat);h=c?c.sec+"/"+c.id:"all";openId=p.id}else h=""}
 const [a,b]=h.split("/"),secA=SECTIONS.find(s=>s.id==a),catX=CATS.find(c=>c.id==(b||a)&&(!secA||c.sec==secA.id));
 const sec=secA||(catX&&SECTIONS.find(s=>s.id==catX.sec)),lvl=!h?0:(secA&&!b)?1:2;
 $("cats").hidden=lvl==2;$("catalog").hidden=lvl<2;
 const title=catX?catX.n:sec?(sec.allN||"All "+sec.n):"All items",cr=[["Shop","#"]];if(sec)cr.push([sec.n,"#"+encodeURIComponent(sec.id)]);if(lvl==2)cr.push([title,""]);
 $("crumbs").innerHTML=lvl?cr.map(([t,u])=>u?`<a href="${u}">${esc(t)}</a>`:esc(t)).join(" › "):"";
 if(lvl<2)lastH=null;
 if(lvl==0)$("cats").innerHTML=SECTIONS.map(s=>tile("#"+encodeURIComponent(s.id),s.c||"#e3d9f7",pic(s),s.n,s.d,cnt(CATS.filter(c=>c.sec==s.id).length,"category","categories"))).join("")||"<p>The shop is being set up. Please check back soon.</p>";
 else if(lvl==1){const cs=CATS.filter(c=>c.sec==sec.id);$("cats").innerHTML=cs.map(c=>tile("#"+encodeURIComponent(sec.id)+"/"+encodeURIComponent(c.id),c.c,pic(c),c.n,c.d,cnt(PRODUCTS.filter(p=>p.cat==c.id).length,"item"))).join("")+tile("#"+encodeURIComponent(sec.id)+"/all","#e3d9f7",pic(sec.allImg?{n:sec.allN||"All "+sec.n,img:sec.allImg}:{...sec,e:"🛍️",n:sec.allN||"All "+sec.n}),sec.allN||"All "+sec.n,sec.allD||"See everything in this section",cnt(PRODUCTS.filter(p=>cs.some(c=>c.id==p.cat)).length,"item"))}
 else{const same=lastH===h;lastH=h;cur={sec:sec&&sec.id,cat:catX&&b!="all"?catX.id:null};if(!same){q="";$("s").value=""}$("ct").textContent=title;$("cd").textContent=catX?catX.d||"":sec?sec.d||"":"Everything in the shop.";drawList();if(!same)scrollTo(0,0)}
 if(openId)product(openId)}
function drawList(){const ok=p=>cur.cat?p.cat==cur.cat:cur.sec?CATS.some(c=>c.id==p.cat&&c.sec==cur.sec):true;
 const items=PRODUCTS.filter(p=>ok(p)&&p.n.toLowerCase().includes(q.toLowerCase()));
 $("prods").innerHTML=items.map(p=>`<div class="house prod" onclick="product('${p.id}')"><div class="pic" style="background:${esc(p.c)}">${pic(p)}${photos(p).length>1||(p.videos||[]).length?`<span class="pcnt">📷 ${photos(p).length}${(p.videos||[]).length?" ▶ "+p.videos.length:""}</span>`:""}</div><div class="in"><h3 style="text-align:left;margin:0">${itemLink(p.id,p.n)}</h3><span class="tag">${esc(catName(p.cat))}</span><p style="margin-top:6px">${esc(p.d)}</p>${priced(p)?`<p class="price">${money(p.price)}</p>`:""}<p style="color:var(--blue);font-size:14px;margin-top:4px">Photos, details and specifications →</p>${p.sizes&&p.sizes.length?`<select id="sz${p.id}" onclick="event.stopPropagation()">${p.sizes.map(z=>`<option>${esc(z)}</option>`).join("")}</select>`:""}<button class="btn" onclick="event.stopPropagation();add('${p.id}')">Add to cart</button></div></div>`).join("")||`<div class="empty"><p><b>${q?"No items match your search.":"Nothing in here yet."}</b></p><p>${q?"Try a different word, or clear the search.":"New items are coming soon. Ask us on WhatsApp if you need something specific."}</p><a class="btn" href="${q?"#"+encodeURIComponent(location.hash.slice(1)):"#"}" ${q?"onclick=\"q='';document.getElementById('s').value='';drawList();return false\"":""}>${q?"Clear search":"Back to the shop"}</a> <button class="btn btn-accent" type="button" onclick="requestItem(q)">${esc(INFO.reqBtn||"Request an item")}</button></div>`||"<p>No items found.</p>"}
$("st").textContent=INFO.title||"Shop";$("si").textContent=INFO.intro||"Choose a section to browse, add what you like to the cart and order on WhatsApp.";
$("s").oninput=e=>{q=e.target.value;drawList()};

// ----- a customer asks for an item that is not in the shop -----
const RT=INFO.reqTitle||"Can't find what you want?",RX=INFO.reqText||"Tell us the item you are looking for. We will source it and come back to you with a price and delivery time.";
document.getElementById("req").innerHTML=`<div class="reqbar"><div><h3 style="margin:0">${esc(RT)}</h3><p style="margin-top:4px;color:var(--muted)">${esc(RX)}</p></div><button class="btn btn-accent" type="button" onclick="requestItem()">${esc(INFO.reqBtn||"Request an item")}</button></div>`;
function requestItem(w){const b=im.querySelector(".imb");b.classList.remove("big");
 document.getElementById("imc").innerHTML=`<h2>${esc(RT)}</h2><p>${esc(RX)}</p>
 <form class="hform" onsubmit="sendItemRequest(event)"><input name="item" placeholder="What are you looking for?" value="${esc(w||"")}" required>
 <input name="details" placeholder="Size, color, brand, or a link to a photo (optional)">
 <label>Quantity<input name="qty" type="number" min="1" value="1"></label><input name="budget" placeholder="Budget, for example 150 USD (optional)">
 <input name="where" placeholder="Delivery city and country (optional)">
 <input name="name" placeholder="Your name" required><input name="phone" placeholder="Phone / WhatsApp" required>
 <textarea name="note" rows="2" placeholder="Anything else we should know?"></textarea><button class="btn" style="width:100%">Send request on WhatsApp</button></form>`;
 im.classList.add("open")}
function sendItemRequest(e){e.preventDefault();const v=Object.fromEntries(new FormData(e.target));
 sendWA(`Shop request (item not in our shop)\nItem: ${v.item}\nDetails: ${v.details||"-"}\nQuantity: ${v.qty}\nBudget: ${v.budget||"-"}\nDeliver to: ${v.where||"-"}\nName: ${v.name}\nPhone: ${v.phone}\nNotes: ${v.note||"-"}`,"shop")}
addEventListener("hashchange",route);
function add(id,sz){const p=find(id);if(sz===undefined)sz=p.sizes&&p.sizes.length?$("sz"+id).value:"";const l=cart.find(c=>c.id==id&&c.sz==sz);l?l.q++:cart.push({id,sz,q:1});save();openCart()}
function product(id){const p=find(id),sp=(p.specs||[]).map(l=>{const i=l.indexOf(":");return i>0?`<tr><td>${esc(l.slice(0,i))}</td><td>${esc(l.slice(i+1).trim())}</td></tr>`:`<tr><td colspan="2">${esc(l)}</td></tr>`}).join("");
 document.getElementById("imc").innerHTML=`<div class="pwrap"><div>${galleryHTML(mediaItems(p),p.n,`<div class="gph" style="background:${esc(p.c)}">${esc(p.e||"")}</div>`)}</div>
 <div class="pinfo"><h2>${esc(p.n)}</h2><p><span class="tag" style="margin-top:0">${esc(catName(p.cat))}</span>${priced(p)?` <span class="price" style="font-size:22px">${money(p.price)}</span>`:""}</p><p>${esc(p.more||p.d)}</p>${shareBtn(p.id,p.n,"shop.html#item/"+encodeURIComponent(p.id))}${sp?`<h3 style="text-align:left;margin:14px 0 4px">Specifications</h3><table class="spec">${sp}</table>`:""}${p.sizes&&p.sizes.length?`<label style="font-size:13px">Size<br><select id="psz" style="padding:9px;border:1px solid #cfd6e4;border-radius:8px;margin:4px 0 12px;font:inherit">${p.sizes.map(z=>`<option>${esc(z)}</option>`).join("")}</select></label><br>`:""}<button class="btn" style="width:100%" onclick="addP('${p.id}')">Add to cart</button></div></div>`;
 im.querySelector(".imb").classList.add("big");im.classList.add("open")}
function addP(id){const p=find(id);add(id,p.sizes&&p.sizes.length?$("psz").value:"");closeInfo()}
function chg(i,d){cart[i].q+=d;if(cart[i].q<1)cart.splice(i,1);save()}
function drawCart(){$("cn").textContent=cart.reduce((a,c)=>a+c.q,0);
 $("lines").innerHTML=cart.map((c,i)=>{const p=find(c.id);return p?`<div class="line"><span>${esc(p.n)}${c.sz?" ("+esc(c.sz)+")":""}${priced(p)?"<br>"+money(p.price):""}</span><span><button onclick="chg(${i},-1)">−</button> ${c.q} <button onclick="chg(${i},1)">+</button></span></div>`:""}).join("")||"<p>Your cart is empty.</p>";
 $("tot").textContent=money(cart.reduce((a,c)=>{const p=find(c.id);return a+(p&&priced(p)?p.price*c.q:0)},0));
 const L=cart.map(c=>find(c.id)).filter(Boolean),un=L.some(p=>!priced(p)),tp=$("tot").closest("p");tp.hidden=un&&!L.some(priced);let n=$("cnote");if(!n){tp.insertAdjacentHTML("afterend",'<p id="cnote" class="ghint" style="font-size:14px;margin:12px 0"></p>');n=$("cnote")}n.hidden=!un;n.textContent=(tp.hidden?"":"Items without a price are not in this total. ")+"We'll confirm the price on WhatsApp before you pay."}
function openCart(){$("cart").classList.add("open")}function closeCart(){$("cart").classList.remove("open")}
$("co").onsubmit=e=>{e.preventDefault();cart=cart.filter(c=>find(c.id));if(!cart.length)return formErr(e.target,"Your cart is empty. Add an item from the shop first, then send your order.");const v=Object.fromEntries(new FormData(e.target));
 const lines=cart.map(c=>{const p=find(c.id);return `${c.q} x ${p.n}${c.sz?" ("+c.sz+")":""} - ${priced(p)?money(p.price*c.q):"price to be confirmed"}\n   View item: ${itemUrl(p)}`}).join("\n");
 const msg=`New order\n${lines}\n${$("tot").closest("p").hidden?"Total: to be confirmed":"Total (priced items): "+$("tot").textContent}\nName: ${v.name}\nPhone: ${v.phone}\nAddress: ${v.addr}`;
 sendWA(msg,"shop")};
route();drawCart();
