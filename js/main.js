// ===== items switched off in the admin are hidden here (with whatever sits under them) =====
(function(C){const ok=x=>!(x&&x.off),ids=k=>new Set((C[k]||[]).map(x=>x.id));
for(const k in C)if(Array.isArray(C[k])&&C[k].length&&typeof C[k][0]=="object")C[k]=C[k].filter(ok);
const cut=(k,f,pk)=>{if(C[k]&&C[pk]){const s=ids(pk);C[k]=C[k].filter(x=>!x[f]||s.has(x[f]))}};
cut("sections","svc","services");cut("categories","sec","sections");cut("products","cat","categories");cut("tours","region","destinations");cut("hotels","dest","destinations")})(CONTENT);
// ===== EDIT THESE (verify against your flyer) =====
const CONFIG=CONTENT.config,SITE=CONTENT.site;
// ===== contacts: several people or offices, each choosing what shows and which enquiries it receives =====
const CONTACTS=(CONTENT.contacts||[]).filter(c=>c&&(c.phone||c.wa||c.email));
const hz=c=>(Array.isArray(c.handles)?c.handles:String(c.handles||"").split(/[,;]+/)).map(x=>String(x).trim().toLowerCase()).filter(Boolean);
const gen=c=>!hz(c).length||hz(c).includes("general")||hz(c).includes("all");
function pickC(topic,f){topic=String(topic||"general").toLowerCase();return CONTACTS.find(c=>f(c)&&hz(c).includes(topic))||CONTACTS.find(c=>f(c)&&gen(c))||CONTACTS.find(f)||null}
const waNum=t=>String((pickC(t,c=>c.wa)||{}).wa||CONFIG.whatsapp||"").replace(/\D/g,"");
const mailTo=t=>(pickC(t,c=>c.email)||{}).email||CONFIG.email;
const mailKey=t=>(pickC(t,c=>c.formKey)||{}).formKey||CONFIG.formKey;
function contactList(){if(!CONTACTS.length)return `<li>Turkey: ${CONFIG.turkey}</li><li>Ghana: ${CONFIG.ghana}</li><li>${CONFIG.email}</li>`;
 return CONTACTS.map(c=>{const b=[],w=String(c.wa||"").replace(/\D/g,"");if(c.showPhone!==false&&c.phone)b.push(`<a href="tel:${String(c.phone).replace(/[^\d+]/g,"")}">${esc2(c.phone)}</a>`);if(c.showWa&&w)b.push(`WhatsApp <a href="https://wa.me/${w}" target="_blank" rel="noopener">+${w}</a>`);if(c.showEmail!==false&&c.email)b.push(`<a href="mailto:${esc2(c.email)}">${esc2(c.email)}</a>`);if(c.addr)b.unshift(`<span class="adr">${[[c.addr,c.city,c.country].filter(Boolean).join(", "),c.po].filter(Boolean).map(esc2).join("<br>")}</span>`);return b.length?`<li><b>${esc2(c.n)}</b><br>${b.join("<br>")}</li>`:""}).join("")}

for(const k of["blue","lime","navy","cream"])document.documentElement.style.setProperty("--"+k,SITE[k]);
const SERVICES=CONTENT.services;
const REASONS=CONTENT.reasons;
const page=location.pathname.split("/").pop()||"index.html";
const thumbOf=(o,u)=>((o&&o.thumbs)||{})[u]||u;
const SECS=CONTENT.sections||[],secOf=s=>SECS.find(x=>x.svc==s.id),svcLink=s=>s.link||(secOf(s)?"shop.html#"+secOf(s).id:"book.html?s="+s.id);
const L=[["index.html","Home"],["index.html#services","Services"],["prefab.html","Prefab Homes"],["travel.html","Travel"],["shop.html","Shop"],["freight.html","Freight quote"],["track.html","Track"],["faq.html","FAQ"]];
const onp=h=>h==page||(h=="travel.html"&&["tours.html","hotels.html"].includes(page));
const short=SITE.name.split(",")[0];
document.body.insertAdjacentHTML("afterbegin",`<a class="skip" href="#main">Skip to content</a><header class="site-header"><div class="wrap"><a class="brand" href="index.html"><span class="mark">${SITE.logo}</span><span class="bn">${short}</span></a><button class="burger" aria-label="Menu" aria-expanded="false" onclick="this.setAttribute('aria-expanded',document.getElementById('nav').classList.toggle('open'))">☰</button><nav id="nav"><ul>${L.map(([h,t])=>`<li><a class="l ${onp(h)?"on":""}" href="${h}">${t}</a></li>`).join("")}</ul><a class="btn btn-accent" href="book.html">Book now</a></nav></div></header>`);
document.body.insertAdjacentHTML("beforeend",`<footer class="site-footer"><div class="foot"><div><div class="brand"><span class="mark" style="background:var(--lime);color:var(--navy)">${SITE.logo}</span><span class="bn" style="color:#fff">${short}</span></div><p style="margin-top:12px;font-size:14.5px">${SITE.tagline||""}</p></div><div><h4>Explore</h4><ul>${L.map(([h,t])=>`<li><a href="${h}">${t}</a></li>`).join("")}<li><a href="cargo-istanbul-to-accra.html">Cargo to Accra</a></li><li><a href="prefab-houses-ghana.html">Prefab houses for Ghana</a></li><li><a href="book.html">Book now</a></li></ul></div><div><h4>Services</h4><ul>${SERVICES.map(s=>`<li><a href="${svcLink(s)}">${s.n}</a></li>`).join("")}</ul></div><div><h4>Contact</h4><ul>${contactList()}</ul></div></div><div class="foot-bar">© ${new Date().getFullYear()} ${SITE.name} · <a href="legal.html">Privacy &amp; terms</a> · <a href="faq.html">FAQ</a> · <a href="qr.html">QR code</a>${(()=>{const C=CONTENT.credit||{};if(C.show===false)return"";const u=C.url||"https://kuroihirohamada.github.io/";return` · ${esc2(C.text||"Website by")} <a href="${esc2(u)}" target="_blank" rel="noopener" aria-label="${esc2(C.name||"HKH")}" style="display:inline-flex;align-items:center;vertical-align:middle">${C.logo===""?esc2(C.name||"HKH"):`<img src="${esc2(C.logo||"img/hkh-logo.png")}" alt="${esc2(C.name||"HKH")}" style="height:26px;width:auto">`}</a>`})()}</div></footer>`);
const card=(s,k)=>`<div class="card${s.img?" hasimg":""}" data-k="${k}" tabindex="0" role="button"${s.img?` style="background-image:linear-gradient(rgba(27,43,72,.55),rgba(27,43,72,.92)),url('${encodeURI(thumbOf(s,s.img)).replace(/'/g,"%27")}');background-size:cover;background-position:center"`:""}><div class="ic">${s.ic}</div><h3>${s.n}</h3><p>${s.d}</p>${s.href?`<a class="cta" href="${s.href}">${s.cta||"Learn more"} ›</a>`:`<span class="more">Learn more →</span>`}</div>`;
const sv=document.getElementById("svc"),wy=document.getElementById("why");
if(sv)sv.innerHTML=SERVICES.map((s,i)=>card(s,"s"+i)).join("");
if(wy)wy.innerHTML=REASONS.map((s,i)=>card(s,"r"+i)).join("");
document.querySelectorAll(".scroller").forEach(s=>{let d=0,x=0,l=0;window.moved=0;
 s.onpointerdown=e=>{window.moved=0;if(e.pointerType!=="mouse")return;d=1;x=e.clientX;l=s.scrollLeft;s.classList.add("drag")};
 addEventListener("pointermove",e=>{if(d){s.scrollLeft=l-(e.clientX-x);if(Math.abs(e.clientX-x)>5)window.moved=1}});
 addEventListener("pointerup",()=>{d=0;s.classList.remove("drag")})});
// booking form
const f=document.getElementById("bookForm");
if(f){const box=document.getElementById("checks"),pre=new URLSearchParams(location.search).get("s");
 box.innerHTML=SERVICES.map(s=>`<label class="ck"><input type="checkbox" value="${s.n}" ${s.id==pre?"checked":""}>${s.n}</label>`).join("");
 const nt=new URLSearchParams(location.search).get("note");if(nt)f.note.value=nt;
 f.onsubmit=e=>{e.preventDefault();const v=Object.fromEntries(new FormData(f)),sel=[...box.querySelectorAll(":checked")].map(c=>c.value);
  if(!sel.length)return formErr(f,"Please tick at least one service above, then press send again.");
  const msg=`New booking\nName: ${v.name}\nEmail: ${v.email}\nPhone: ${v.phone}\nServices: ${sel.join(", ")}\nDetails: ${v.note||"-"}`;
  sendWA(msg,"booking");
  document.getElementById("mailAlt").href=`mailto:${mailTo("booking")}?subject=Booking&body=${encodeURIComponent(msg)}`;
  document.getElementById("done").hidden=false}}

// info modal for service and reason cards
document.body.insertAdjacentHTML("beforeend",'<div class="im" id="im"><div class="imb"><button class="x" aria-label="Close" onclick="closeInfo()">×</button><div id="imc"></div></div></div>');
const im=document.getElementById("im");
function openInfo(k){const isS=k[0]=="s",it=(isS?SERVICES:REASONS)[k.slice(1)],go=isS&&(it.link||secOf(it));
 const act=isS?`<a class="btn" href="${svcLink(it)}">${it.act||(secOf(it)?"Browse products":"Book this service")}</a>${go?` <a class="btn" href="book.html?s=${it.id}" style="font-size:15px;padding:12px 18px">Book / enquire</a>`:""}`:`<a class="btn" href="book.html">Book now</a>`;
 document.getElementById("imc").innerHTML=`${it.img?`<img class="mimg" src="${encodeURI(it.img)}" alt="">`:""}<div class="ic">${it.ic}</div><h2>${it.n}</h2><p>${it.more}</p><ul>${(it.pts||[]).map(p=>`<li>${p}</li>`).join("")}</ul>${act}`;
 im.classList.add("open")}
function closeInfo(){im.classList.remove("open");document.getElementById("imc").innerHTML="";const b=im.querySelector(".imb");if(b)b.classList.remove("big")}
im.onclick=e=>{if(e.target==im)closeInfo()};
addEventListener("keydown",e=>{if(e.key=="Escape")closeInfo();if((e.key=="Enter"||e.key==" ")&&e.target.dataset&&e.target.dataset.k){e.preventDefault();openInfo(e.target.dataset.k)}});
document.addEventListener("click",e=>{if(e.target.closest("a"))return;const c=e.target.closest(".card[data-k]");if(c&&!window.moved)openInfo(c.dataset.k)});

{const a=document.getElementById("heroTitle"),b=document.getElementById("heroText");if(a)a.textContent=SITE.heroTitle;if(b)b.textContent=SITE.heroText}

const ld=o=>{const s=document.createElement("script");s.type="application/ld+json";s.textContent=JSON.stringify(o);document.head.appendChild(s)};
const fq=document.getElementById("faq");
if(fq&&CONTENT.faq){fq.innerHTML=CONTENT.faq.map(q=>`<details class="faq"><summary>${q.n}</summary><p>${q.a}</p></details>`).join("");
 ld({"@context":"https://schema.org","@type":"FAQPage",mainEntity:CONTENT.faq.map(q=>({"@type":"Question",name:q.n,acceptedAnswer:{"@type":"Answer",text:q.a}}))})}
// details of the company and its offices for search engines (only what the contact list shows visitors)
if(page=="index.html"||page==""){const B=location.href.split(/[?#]/)[0].replace(/index\.html$/,""),n=short;
 ld({"@context":"https://schema.org","@graph":[{"@type":"WebSite","@id":B+"#site",url:B,name:n,alternateName:SITE.logo,publisher:{"@id":B+"#org"}},
  {"@type":"Organization","@id":B+"#org",name:n,alternateName:SITE.logo,url:B,logo:B+"favicon.svg",description:SITE.tagline||"",areaServed:["Turkey","Ghana"],
   contactPoint:CONTACTS.map(c=>({"@type":"ContactPoint",contactType:"customer service",name:String(c.n||"").trim(),...(c.showPhone!==false&&c.phone?{telephone:c.phone}:{}),...(c.showEmail!==false&&c.email?{email:c.email}:{})})).filter(c=>c.telephone||c.email),
   department:CONTACTS.filter(c=>c.addr&&c.city).map(c=>({"@type":"LocalBusiness",name:n+", "+c.city,image:B+"img/share-olf.jpg",url:B,...(c.showPhone!==false&&c.phone?{telephone:c.phone}:{}),address:{"@type":"PostalAddress",streetAddress:c.addr,addressLocality:c.city,addressCountry:({turkey:"TR",ghana:"GH","united kingdom":"GB",uk:"GB"})[String(c.country||"").trim().toLowerCase()]||c.country||""}})),
   makesOffer:SERVICES.map(s=>({"@type":"Offer",itemOffered:{"@type":"Service",name:s.n,description:s.d}}))}]})}

const tv=document.getElementById("travel");
if(tv)tv.innerHTML=(CONTENT.travel||[]).map(s=>`<a class="house" href="${s.link||"#"}"><div class="pic" style="background:${s.c}">${s.img?`<img src="${encodeURI(thumbOf(s,s.img))}" alt="" loading="lazy" decoding="async">`:s.e}</div><div class="in"><h3 style="text-align:left;margin:0">${s.n}</h3><p style="margin-top:6px">${s.d||""}</p><p style="color:var(--blue);margin-top:6px">Open →</p></div></a>`).join("");

{const g=id=>document.getElementById(id),t=g("trust"),tr=SITE.trust||[];
 if(t){t.innerHTML=tr.map(x=>`<span>${x}</span>`).join("");if(!tr.length)t.parentElement.hidden=true}
 const a=g("ctaTitle"),b=g("ctaText");if(a)a.textContent=SITE.ctaTitle||"Ready to get started?";if(b)b.textContent=SITE.ctaText||"";
 const hh=document.querySelector(".hero.home");if(hh&&SITE.heroImg)hh.style.backgroundImage=`linear-gradient(105deg,rgba(27,43,72,.92),rgba(27,43,72,.5)),url('${encodeURI(SITE.heroImg).replace(/'/g,"%27")}')`;
 const p=g("partners"),P=CONTENT.partners||[];
 if(p&&P.length){const it=P.map(x=>x.img?`<img src="${encodeURI(x.img)}" alt="${x.n||""}">`:`<span>${x.n}</span>`).join("");p.innerHTML=`<div class="logos"><span class="eyebrow">${SITE.partnersTitle||"Brands and partners"}</span><div class="track">${it}${it}</div></div>`}
 const mn=document.querySelector("section");if(mn&&!mn.id)mn.id="main"}

{const hq=document.getElementById("homeqr");if(hq&&typeof QR!="undefined"&&SITE.showQr!==false){try{QR.draw(hq,location.href.split("#")[0],340);document.getElementById("qrsec").hidden=false}catch(e){}}}


// ===== lead capture, analytics, currency, language, trust, testimonials, accessibility =====
function sendWA(msg,topic){const url=`https://wa.me/${waNum(topic)}?text=${encodeURIComponent(msg)}`;window.open(url,"_blank");
 const ev=window.event;let b=ev&&(ev.submitter||(ev.target&&ev.target.closest&&ev.target.closest("button")));if(!b||b.tagName!="BUTTON")b=null;let note=null;
 if(b){const f=b.closest("form")||b.parentElement;f.querySelectorAll(".fok,.ferr").forEach(x=>x.remove());const t=b.textContent;b.disabled=true;b.textContent="Opening WhatsApp...";setTimeout(()=>{b.disabled=false;b.textContent=t},3500);
  b.insertAdjacentHTML("afterend",`<p class="fok" role="status">Your request is ready in WhatsApp. Just press Send there. If nothing opened, <a href="${url}" target="_blank" rel="noopener">tap here</a>.<span class="em"></span></p>`);note=b.parentElement.querySelector(".fok .em")}
 const fk=mailKey(topic);if(fk){try{fetch("https://api.web3forms.com/submit",{method:"POST",keepalive:true,headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify({access_key:fk,subject:"OLF website: "+String(msg).split("\n")[0],from_name:"OLF website",message:msg,botcheck:""})}).then(r=>{if(r.ok&&note)note.textContent=" A copy was also emailed to our team."}).catch(()=>{})}catch(e){}}}
function formErr(el,msg){const f=(el&&el.closest&&el.closest("form"))||el;f.querySelectorAll(".ferr,.fok").forEach(x=>x.remove());f.insertAdjacentHTML("afterbegin",`<p class="ferr" role="alert" tabindex="-1">&#9888; ${esc2(msg)}</p>`);const p=f.querySelector(".ferr");p.scrollIntoView({block:"center",behavior:"smooth"});try{p.focus({preventScroll:true})}catch(e){}f.addEventListener("input",()=>p.remove(),{once:true})}
// every field gets a visible label above it (taken from its placeholder text)
(function(){const skip=el=>el.closest(".chips,#hf,#tf")||["hidden","checkbox","radio","submit","button","search"].includes(el.type)||el.id=="s"||el.id=="hs";
 const lab=()=>document.querySelectorAll("input[placeholder],textarea[placeholder]").forEach(el=>{if(el.dataset.lb||skip(el))return;el.dataset.lb=1;if((el.labels&&el.labels.length)||el.closest("label")||el.getAttribute("aria-label"))return;const t=(el.getAttribute("placeholder")||"").split(/, for example| for example| \(|\.\.\./)[0].trim();if(!t)return;if(!el.id)el.id="f"+Math.random().toString(36).slice(2,8);el.insertAdjacentHTML("beforebegin",`<label class="lb" for="${el.id}">${esc2(t)}</label>`)});
 let tm;lab();new MutationObserver(()=>{clearTimeout(tm);tm=setTimeout(lab,60)}).observe(document.body,{childList:true,subtree:true})})();
if(CONFIG.analytics&&/^[a-z0-9]{20,}$/i.test(CONFIG.analytics)){const a=document.createElement("script");a.defer=true;a.src="https://static.cloudflareinsights.com/beacon.min.js";a.setAttribute("data-cf-beacon",JSON.stringify({token:CONFIG.analytics}));document.head.appendChild(a)}
// currency
const RATES={USD:1};String(CONFIG.rates||"").split(/[,\n;]+/).forEach(x=>{const m=x.trim().match(/^([A-Za-z]{3})\s*[=:]\s*([\d.]+)$/);if(m&&+m[2]>0)RATES[m[1].toUpperCase()]=+m[2]});
let CURR="USD";try{CURR=localStorage.getItem("olf_cur")||"USD"}catch(e){}if(!RATES[CURR])CURR="USD";
window.fmtMoney=n=>{try{return new Intl.NumberFormat("en",{style:"currency",currency:CURR,maximumFractionDigits:CURR=="USD"||CURR=="EUR"?2:0,minimumFractionDigits:0}).format(n*RATES[CURR])}catch(e){return "$"+n}};
// language (Google Translate, loaded only when a visitor picks another language)
const LANGS=[["en","English"],["tr","Türkçe"],["fr","Français"],["ar","العربية"]];
const lang=(document.cookie.match(/googtrans=\/en\/([a-z-]+)/)||[])[1]||"en";
function setLang(l){const d="; path=/";document.cookie="googtrans="+(l=="en"?"; expires=Thu, 01 Jan 1970 00:00:00 GMT":"/en/"+l)+d;if(l=="en")document.cookie="googtrans=/en/en; expires=Thu, 01 Jan 1970 00:00:00 GMT"+d;location.reload()}
if(lang!="en"){document.body.insertAdjacentHTML("beforeend",'<div id="google_translate_element" style="display:none"></div>');window.gtInit=()=>new google.translate.TranslateElement({pageLanguage:"en",autoDisplay:false},"google_translate_element");const g=document.createElement("script");g.src="https://translate.google.com/translate_a/element.js?cb=gtInit";document.head.appendChild(g)}
// footer extras
(function(){const ft=document.querySelector(".site-footer");if(!ft)return;const lg=(SITE.legal||[]).filter(Boolean);
 const cur=Object.keys(RATES).length>1?`<label>Currency <select aria-label="Currency" onchange="try{localStorage.setItem('olf_cur',this.value)}catch(e){};location.reload()">${Object.keys(RATES).map(c=>`<option ${c==CURR?"selected":""}>${c}</option>`).join("")}</select></label>`:"";
 ft.insertAdjacentHTML("beforeend",`<div class="foot2 notranslate">${lg.length?`<p class="flegal">${lg.map(x=>String(x).replace(/[<>&]/g,"")).join(" &middot; ")}</p>`:""}<div class="tools"><label>🌐 Language <select aria-label="Language" onchange="setLang(this.value)">${LANGS.map(([c,n])=>`<option value="${c}" ${c==lang?"selected":""}>${n}</option>`).join("")}</select></label>${cur}</div>${lang!="en"?'<p class="mt">Automatic translation, may not be exact.</p>':""}</div>`)})();
// testimonials (only real ones added in the admin)
(function(){const T=(CONTENT.testimonials||[]).filter(t=>t&&t.a);const w=document.getElementById("why");if(!w||!T.length)return;const sec=w.closest("section");if(!sec)return;
 sec.insertAdjacentHTML("afterend",`<section class="sec" id="reviews"><h2>What our customers say</h2><div class="rv">${T.map(t=>`<figure class="rvc"><blockquote>&ldquo;${esc2(t.a)}&rdquo;</blockquote><figcaption><b>${esc2(t.n)}</b>${t.role?`<span>${esc2(t.role)}</span>`:""}${+t.stars?`<span class="stars" aria-label="${+t.stars} out of 5">${"★".repeat(Math.min(5,+t.stars))}</span>`:""}</figcaption></figure>`).join("")}</div></section>`)})();
function esc2(s){return String(s??"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]))}
// accessibility: dialogs get a role, focus moves in and returns, Tab stays inside
(function(){const o=window.openInfo,c=window.closeInfo;let last=null;
 window.openInfo=function(k){last=document.activeElement;o(k);const b=document.querySelector("#im .imb");if(b){b.setAttribute("role","dialog");b.setAttribute("aria-modal","true");const x=b.querySelector(".x");if(x)x.focus()}};
 window.closeInfo=function(){c();if(last&&last.focus)try{last.focus()}catch(e){}};
 document.addEventListener("keydown",e=>{if(e.key!="Tab")return;const d=document.querySelector("#im.open .imb")||document.querySelector("#modal.open .mbox");if(!d)return;const f=[...d.querySelectorAll("a[href],button,input,select,textarea,[tabindex]:not([tabindex='-1'])")].filter(x=>!x.disabled&&x.offsetParent!==null);if(!f.length)return;const a=f[0],z=f[f.length-1];if(e.shiftKey&&document.activeElement==a){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement==z){e.preventDefault();a.focus()}})})();


// ===== "Ask us anything" box on every page =====
(function(){const A=CONTENT.askInfo||{},pg=location.pathname.split("/").pop()||"index.html";if(A.show===false||["book.html","qr.html","track.html"].includes(pg))return;const ft=document.querySelector(".site-footer");if(!ft)return;
 const T=A.title||"Questions? Ask us anything.",X=A.text||"Not sure where to start, or can't find what you need? Send us your question and we will reply on WhatsApp.",B=A.btn||"Ask a question";
 ft.insertAdjacentHTML("beforebegin",`<section class="sec askb"><div class="reqbar"><div><h3 style="margin:0">${esc2(T)}</h3><p style="margin-top:4px;color:var(--muted)">${esc2(X)}</p></div><button class="btn btn-accent" type="button" id="askBtn">${esc2(B)}</button></div></section>`);
 document.getElementById("askBtn").onclick=()=>{const b=im.querySelector(".imb");b.classList.remove("big");
  document.getElementById("imc").innerHTML=`<h2>${esc2(T)}</h2><p>${esc2(X)}</p><form class="hform" id="askf"><select name="topic" aria-label="What is it about?"><option value="general">General question</option><option value="houses">Prefab houses</option><option value="freight">Freight, cargo and logistics</option><option value="shop">Shop, building materials or fit-out</option><option value="hotels">Hotels</option><option value="tours">Tours and travel</option><option value="booking">Estate management or something else</option></select>
  <textarea name="q" rows="4" placeholder="Your question or what you need" required></textarea><input name="name" placeholder="Your name" required><input name="phone" placeholder="Phone / WhatsApp" required><input name="email" type="email" placeholder="Email (optional)"><button class="btn" style="width:100%">Send on WhatsApp</button></form>`;
  document.getElementById("askf").onsubmit=e=>{e.preventDefault();const v=Object.fromEntries(new FormData(e.target)),tl=e.target.topic.selectedOptions[0].text;
   sendWA(`Question from the website\nAbout: ${tl}\nName: ${v.name}\nPhone: ${v.phone}\nEmail: ${v.email||"-"}\nMessage: ${v.q}`,v.topic)};
  im.classList.add("open");setTimeout(()=>{const q=document.querySelector("#askf textarea");if(q)q.focus()},50)}})();

// ===== Share button on houses, hotels, tours and shop items =====
// uses the item's preview page (p/...) when there is one, otherwise a direct link that also opens the item
// the name on a card is also a link to the item's own page (for search engines and "open in new tab"); a normal click opens the item here
const itemLink=(key,name)=>`<a class="nl" href="p/${esc2(String(key).replace(/[^a-z0-9_-]/gi,"_"))}.html" onclick="if(!event.ctrlKey&&!event.metaKey&&!event.shiftKey)event.preventDefault();else event.stopPropagation()">${esc2(name)}</a>`;
let SHP=null;const shLoad=()=>SHP||(SHP=fetch("p/list.json"+(window.__V?"?v="+encodeURIComponent(window.__V):"")).then(r=>r.ok?r.json():[]).then(a=>window.__SHL=new Set(a)).catch(()=>{SHP=null}));
// "See full page" shows once we know the item has its own page (new items get one after Share pages in the admin)
const fpShow=()=>document.querySelectorAll(".fpl[hidden]").forEach(a=>{if(window.__SHL&&window.__SHL.has(a.dataset.key))a.hidden=false});
function shareBtn(key,name,to){const sk=esc2(String(key).replace(/[^a-z0-9_-]/gi,"_"));shLoad().then(()=>setTimeout(fpShow,0));return `<span class="shw">${document.getElementById("item")?"":`<a class="btn fpl" hidden data-key="${sk}" href="p/${sk}.html">See full page</a>`}<button type="button" class="btn shb" aria-expanded="false" data-key="${esc2(String(key).replace(/[^a-z0-9_-]/gi,"_"))}" data-name="${esc2(name)}" data-to="${esc2(to)}" onclick="shareIt(this)"><svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 10.5l6.8-4M8.6 13.5l6.8 4"/></svg>Share</button></span>`}
async function shareIt(b){const w=b.parentElement,old=w.querySelector(".shm");if(old){old.remove();b.setAttribute("aria-expanded","false");return}
 const d=b.dataset,url=new URL(window.__SHL&&window.__SHL.has(d.key)?"p/"+d.key+".html":d.to,document.baseURI.split("#")[0]).href,title=d.name+" | OLF";
 if(navigator.share&&matchMedia("(pointer:coarse)").matches){try{await navigator.share({title,url});return}catch(e){if(e.name=="AbortError")return}}
 b.setAttribute("aria-expanded","true");w.insertAdjacentHTML("beforeend",`<span class="shm"><a href="https://wa.me/?text=${encodeURIComponent(title+"\n"+url)}" target="_blank" rel="noopener">WhatsApp</a><button type="button">Copy link</button></span>`);
 const c=w.querySelector(".shm button");c.onclick=async()=>{let ok=false;try{await navigator.clipboard.writeText(url);ok=true}catch(e){}if(ok){c.textContent="Copied ✓";setTimeout(()=>{c.textContent="Copy link"},2500)}else prompt("Copy this link:",url)}}

// ===== picks up newly published content without a hard refresh =====
;(function(){const v0=window.__V;if(!v0)return;let t=0;const busy=()=>[...document.querySelectorAll("input,textarea")].some(e=>e.value!==e.defaultValue&&!["hidden","checkbox","radio","button","submit"].includes(e.type))||document.querySelector("#modal.open");
const chk=async()=>{if(document.hidden||Date.now()-t<30000)return;t=Date.now();try{const r=await fetch("version.json?_="+Date.now(),{cache:"no-store"});if(!r.ok)return;const v=String((await r.json()).v||"");if(v&&v!==v0&&!busy())location.reload()}catch(e){}};
document.addEventListener("visibilitychange",chk);addEventListener("focus",chk);addEventListener("pageshow",chk);setInterval(chk,300000)})();
