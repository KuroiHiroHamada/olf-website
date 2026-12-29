const LS="olf_admin",DR="olf_draft",$=i=>document.getElementById(i);
let D=JSON.parse(JSON.stringify(CONTENT)),tab="site",dirty=false,G={};
try{G=JSON.parse(localStorage.getItem(LS))||{};const d=localStorage.getItem(DR);if(d){D=JSON.parse(d);dirty=true}}catch(e){}
const BS="olf_base";let LASTT="",BASE=null,SHA={},LASTC=null,lastCheck=0;try{const b=localStorage.getItem(BS);BASE=b?JSON.parse(b):null}catch(e){}if(!BASE)BASE=JSON.parse(JSON.stringify(CONTENT));
function norm(){const cl=x=>JSON.parse(JSON.stringify(x)),S=CONTENT;
 ["categories","destinations","travel","hotels","partners","lanes","calc","shopInfo","hotelInfo"].forEach(k=>{if(!D[k]&&S[k])D[k]=cl(S[k])});D.faq=D.faq||[];D.credit=Object.assign({show:true,text:"Website by",name:"HKH",logo:"img/hkh-logo.png",url:"https://kuroihirohamada.github.io/"},D.credit||{});D.askInfo=Object.assign({show:true,title:"Questions? Ask us anything.",text:"Not sure where to start, or can't find what you need? Send us your question and we will reply on WhatsApp.",btn:"Ask a question"},D.askInfo||{});D.prefabInfo=Object.assign({reqTitle:"Don't see the house you want?",reqText:"Tell us the size, rooms and budget you have in mind. We can adapt one of these designs or arrange a custom prefab house, and come back to you with options and a price.",reqBtn:"Request a custom house"},D.prefabInfo||{});D.shopInfo=Object.assign({reqTitle:"Can't find what you want?",reqText:"Tell us the item you are looking for. We will source it and come back to you with a price and delivery time.",reqBtn:"Request an item"},D.shopInfo||{});if(!D.tourInfo)D.tourInfo={reqTitle:"Can't find where you want to tour?",reqText:"Tell us the place you have in mind and what you would like to do. We will check what is possible and come back to you with options and a price.",reqBtn:"Request a tour"};
 if(D.contacts===undefined){const c=D.config||{};D.contacts=[{n:"Istanbul office",phone:c.turkey||"",wa:c.whatsapp||"",email:c.email||"",formKey:"",showPhone:true,showWa:false,showEmail:true,handles:["general"]}].concat(c.ghana?[{n:"Accra office",phone:c.ghana,wa:"",email:"",formKey:"",showPhone:true,showWa:false,showEmail:false,handles:[]}]:[])}D.testimonials=D.testimonials||[];D.shipments=D.shipments||[];
 if(D.site)Object.keys(S.site).forEach(k=>{if(D.site[k]===undefined)D.site[k]=S.site[k]});
 (D.services||[]).forEach(s=>{if(s.id=="travel"&&s.link=="tours.html"){s.link="travel.html";s.act="Explore travel"}if(s.img===undefined)s.img=""});
 (D.reasons||[]).forEach(r=>{if(r.img===undefined)r.img=""});
 if(!D.sections){D.sections=(D.services||[]).filter(s=>s.shop||s.id=="apparel").map(s=>({id:s.id,n:s.n,e:s.ic,c:"#e3d9f7",img:s.img||"",d:s.d,svc:s.id,allN:"",allImg:"",allD:""}));if(!D.sections.length&&S.sections)D.sections=cl(S.sections)}
 (D.categories||[]).forEach(c=>{if(c.svc&&!c.sec){c.sec=c.svc;delete c.svc}if(!c.sec&&D.sections[0])c.sec=D.sections[0].id});
 if(S.services&&D.services&&!D.services.some(s=>s.id=="building")&&!D.sections.some(s=>s.id=="building")){const b=S.services.find(s=>s.id=="building");
  if(b){D.services.push(cl(b));const sec=(S.sections||[]).find(s=>s.id=="building");if(sec)D.sections.push(cl(sec));S.categories.filter(c=>c.sec=="building").forEach(c=>D.categories.push(cl(c)));S.products.filter(p=>S.categories.some(c=>c.id==p.cat&&c.sec=="building")).forEach(p=>(D.products=D.products||[]).push(cl(p)))}}
 (D.services||[]).forEach(s=>{delete s.shop});
 (D.products||[]).forEach(p=>{const c=(D.categories||[]).find(c=>c.n==p.cat);if(c)p.cat=c.id;if(!p.imgs)p.imgs=p.img?[p.img]:[];if(!p.videos)p.videos=[]});
 (D.houses||[]).forEach(h=>{if(!h.plans)h.plans=[]});
 (D.hotels||[]).forEach(h=>{if(!h.imgs)h.imgs=h.img?[h.img]:[];if(h.credit===undefined)h.credit=""});
 (D.tours||[]).forEach(t=>{const d=(D.destinations||[]).find(d=>d.n==t.region);if(d)t.region=d.id})}
const F={
 site:{t:"Site",one:1,f:[["logo","Logo text"],["name","Business name (footer)"],["heroTitle","Home headline"],["heroText","Home subtitle","area"],["heroImg","Home banner photo (optional)","img"],["trust","Trust strip under the banner (one per line)","lines"],["ctaTitle","Bottom banner headline"],["ctaText","Bottom banner text","area"],["tagline","Footer tagline"],["showQr","Show the 'scan to open on your phone' box on the home page","bool"],["partnersTitle","Partners heading"],["blue","Main colour","color"],["lime","Accent colour","color"],["navy","Dark colour","color"],["cream","Page background","color"]]},
 config:{t:"Contact",one:1,f:[["whatsapp","WhatsApp number for orders and bookings (digits only, with country code)"],["email","Email"],["turkey","Turkey phone"],["ghana","Ghana phone"]]},
 services:{t:"Services",f:[["ic","Emoji"],["n","Title"],["img","Photo","img"],["d","Short text"],["more","Popup text","area"],["pts","Popup bullets (one per line)","lines"],["link","Opens a page instead (optional, e.g. tours.html)"],["act","Button text (optional)"]]},
 reasons:{t:"Why us",f:[["ic","Emoji"],["n","Title"],["img","Photo","img"],["d","Short text"],["more","Popup text","area"],["pts","Popup bullets (one per line)","lines"],["href","Button link (optional, e.g. book.html)"],["cta","Button text"]]},
 partners:{t:"Partners",f:[["n","Name"],["img","Logo","img"]]},
 lanes:{t:"Freight rates",f:[["route","Route (for example Istanbul to Accra)"],["mode","Mode","opt:air|sea|road"],["rate","Rate in USD: per kg for air and road, per cubic metre for sea","num"],["minU","Minimum quantity (kg, or m³ for sea). If you fill this, the minimum charge is worked out automatically as rate × this quantity, so it follows the rate. Leave 0 to use the fixed amount below.","num"],["min","Fixed minimum charge in USD (used only when the quantity above is 0)","num"],["days","Transit time (for example 5 to 8 days)"]]},
 calc:{t:"Freight settings",one:1,f:[["title","Page title"],["intro","Intro text","area"],["sym","Currency symbol"],["fuel","Fuel and handling surcharge, percent","num"],["fragile","Extra for fragile or special handling, percent","num"],["pickup","Door pickup fee, per shipment","num"],["delivery","Door delivery fee, per shipment","num"],["ins","Insurance, percent of declared value","num"],["divAir","Air volume divisor (cubic cm per kg)","num"],["divRoad","Road volume divisor (cubic cm per kg)","num"],["note","Note shown under the estimate","area"],["sample","Show the 'sample rates' warning on the page","bool"]]},
 faq:{t:"FAQ",f:[["n","Question"],["a","Answer","area"]]},
 houses:{t:"Prefab houses",f:[["n","Name (e.g. RH 204)"],["e","Emoji"],["c","Card colour","bg"],["img","Photo","img"],["type","Type (e.g. 3+1+K)"],["size","Size (e.g. 105 m²)"],["price","Price text"],["wall","Wall colour (outside, 3D)","color"],["roof","Roof colour (3D)","color"],["plans","Floor plan photos (shown to visitors, one per floor)","imgs"]]},
 travel:{t:"Travel sections",f:[["n","Section name"],["e","Emoji"],["c","Tile colour","bg"],["img","Photo","img"],["d","Short description"],["link","Opens page (e.g. tours.html or hotels.html)"]]},
 destinations:{t:"Tour destinations",f:[["n","Destination name"],["e","Emoji"],["c","Tile colour","bg"],["img","Photo","img"],["d","Short description"]]},
 hotelInfo:{t:"Hotel page",one:1,f:[["title","Page title"],["intro","Intro text","area"],["reqTitle","'Request a hotel' heading"],["reqText","'Request a hotel' text","area"]]},
 hotels:{t:"Hotels",f:[["n","Hotel name"],["dest","Destination","sel:destinations"],["stars","Stars (1 to 5)","num"],["e","Emoji"],["c","Card colour","bg"],["imgs","Photos (the first is the main photo)","imgs"],["price","From price per night in USD (number)","num"],["d","Description","area"],["amen","Amenities (comma separated)","csv"],["rooms","Room types, one per line: name | price per night","lines"],["credit","Photo credit or source (shown under the photos)"]]},
 tours:{t:"Tours",f:[["n","Name"],["region","Destination","sel:destinations"],["e","Emoji"],["c","Card colour","bg"],["img","Photo","img"],["days","Duration"],["price","Price text"],["d","Description","area"],["hl","Highlights (one per line)","lines"]]},
 shopInfo:{t:"Shop page",one:1,f:[["title","Page title"],["intro","Intro text","area"],["reqTitle","'Can't find it?' heading"],["reqText","'Can't find it?' text","area"],["reqBtn","'Can't find it?' button text"]]},
 sections:{t:"Shop sections",f:[["n","Section name"],["e","Emoji"],["c","Tile colour","bg"],["img","Photo","img"],["d","Short description"],["svc","Linked service (adds a Browse link on that service card)","sel:services"],["allN","Name of the 'all items' tile (optional)"],["allImg","Photo for the 'all items' tile","img"],["allD","Text for the 'all items' tile"]]},
 categories:{t:"Shop categories",f:[["n","Category name"],["sec","Belongs to shop section","sel:sections"],["e","Emoji"],["c","Tile colour","bg"],["img","Photo","img"],["d","Short description"]]},
 products:{t:"Shop products",f:[["n","Name"],["cat","Category","sel:categories"],["e","Emoji"],["c","Card colour","bg"],["imgs","Photos (the first one is the main photo)","imgs"],["videos","Videos (a YouTube or Vimeo link, or a short MP4 under 20 MB)","vids"],["price","Price in USD (number)","num"],["sizes","Sizes, comma separated (blank if none)","csv"],["d","Short description (shown on the card)"],["more","Full description (shown when the product is opened)","area"],["specs","Specifications, one per line, written Label: value","lines"]]}};
const T={sections:{n:"New section",e:"🛍️",c:"#e3d9f7",img:"",d:"",svc:"",allN:"",allImg:"",allD:""},lanes:{route:"",mode:"air",rate:0,minU:0,min:0,days:""},partners:{n:"New partner",img:""},travel:{n:"New section",e:"📍",c:"#d6e4f7",img:"",d:"",link:""},hotels:{n:"New hotel",stars:4,e:"🏨",c:"#a6c1ee",img:"",imgs:[],credit:"",price:0,d:"",amen:[],rooms:[]},destinations:{n:"New destination",e:"📍",c:"#d6e4f7",img:"",d:""},categories:{n:"New category",e:"🧥",c:"#d6e4f7",img:"",d:""},faq:{n:"New question",a:""},services:{ic:"⭐",n:"New service",img:"",d:"",more:"",pts:[],shop:false,link:"",act:""},reasons:{ic:"⭐",n:"New reason",img:"",d:"",more:"",pts:[]},houses:{n:"New house",e:"🏠",c:"#cfe8ff",type:"",size:"",price:"Request a quote",wall:"#f0dc82",roof:"#c0272d",plans:[]},tours:{n:"New tour",region:"Istanbul",e:"🏞️",c:"#d6e4f7",days:"",price:"",d:"",hl:[]},products:{n:"New product",e:"🛍️",c:"#e8d5c0",img:"",price:0,sizes:[],d:"",more:"",specs:[],imgs:[],videos:[]}};
F.config.f.push(["formKey","Enquiry emails: Web3Forms access key (free at web3forms.com). Orders and bookings are also emailed to you."],["analytics","Visitor stats: Cloudflare Web Analytics token (optional, free)"],["rates","Currency rates for the shop, per 1 USD (for example: EUR=0.92, TRY=34, GHS=15). Leave empty for USD only."]);
F.site.f.push(["legal","Company details shown in the footer (one per line: registration no, tax no, licences)","lines"]);
F.config.t="Main contact and settings";F.config.h="Basic details and keys. To add several people or offices, use the Contacts tab.";
F.prefabInfo={t:"Prefab page request",one:1,h:"The box on the Prefab houses page for visitors who want a different or custom house.",f:[["reqTitle","Heading"],["reqText","Text","area"],["reqBtn","Button text"]]};
F.credit={t:"Developer credit",one:1,h:"The small 'Website by …' line at the very bottom of every page.",f:[["show","Show the credit","bool"],["text","Label"],["name","Name (also used as the logo's alt text)"],["url","Link"],["logo","Logo image path (leave empty to show the name as text)","img"]]};
F.askInfo={t:"Ask us anything box",one:1,h:"The box above the footer on every page where visitors can send any question. It goes to the contact you set for the topic they choose.",f:[["show","Show this box on the website","bool"],["title","Heading"],["text","Text","area"],["btn","Button text"]]};
F.contacts={t:"Contacts",h:"Add as many people or offices as you like. For each one, choose what shows on the website and which enquiries it receives on WhatsApp and by email. If no contact is set for a topic, the contact with no topics (or the first one) is used. Use the eye button to hide a contact from the site.",f:[["n","Name (for example Istanbul office, Freight desk)"],["phone","Phone number"],["wa","WhatsApp number that receives enquiries (digits only, with country code, for example 905312784676)"],["email","Email address"],["formKey","Web3Forms key for emailing this contact (optional, empty uses the main key)"],["showPhone","Show the phone number on the website","bool"],["showWa","Show the WhatsApp number on the website","bool"],["showEmail","Show the email on the website","bool"],["handles","Receives enquiries about (separate with commas: general, shop, hotels, tours, freight, houses, booking)","csv"]]};
F.tourInfo={t:"Tour page request",one:1,h:"The box on the Tours page for visitors who can't find the place they want.",f:[["reqTitle","Heading"],["reqText","Text","area"],["reqBtn","Button text"]]};
F.testimonials={t:"Testimonials",f:[["n","Customer name"],["role","Role or company (optional)"],["a","What they said (real testimonials only, with their permission)","area"],["stars","Stars (1 to 5, optional)","num"]]};
F.shipments={t:"Shipment tracking",f:[["n","Tracking number (customers type this)"],["status","Status","opt:Received|Departed Istanbul|In transit|Customs clearance|Arrived|Out for delivery|Delivered"],["route","Route"],["eta","Expected delivery"],["note","Note to customer","area"],["events","Updates, newest first, one per line as: date | what happened","lines"]]};
Object.assign(T,{contacts:{n:"New contact",phone:"",wa:"",email:"",formKey:"",showPhone:true,showWa:false,showEmail:true,handles:[]},testimonials:{n:"",role:"",a:"",stars:5},shipments:{n:"OLF-",status:"Received",route:"Istanbul to Accra",eta:"",note:"",events:[]}});

norm();
const esc=s=>String(s??"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const msg=t=>$("st").textContent=t;
const st=()=>msg(dirty?"● Unpublished changes (saved in this browser)":"All changes published");
const target=(c,i)=>i<0?D[c]:D[c][i];
function save(){dirty=true;try{localStorage.setItem(DR,JSON.stringify(D))}catch(e){}st()}
function set(c,i,k,el,t){let v=el.value;if(t=="lines")v=v.split("\n").map(x=>x.trim()).filter(Boolean);else if(t=="csv")v=v.split(",").map(x=>x.trim()).filter(Boolean);else if(t=="num")v=+v||0;target(c,i)[k]=v;save();const o=target(c,i);if(i>=0&&el.closest){const d=el.closest("details"),s=d&&d.querySelector("summary > span:first-child");if(s)s.innerHTML=esc(o.ic||o.e||"")+" "+esc(o.n)+dot(c,o)}const tb=document.querySelector(`#tabs button[data-k="${c}"]`);if(tb)tb.innerHTML=F[c].t+tabDot(c)}
const lbl=(col,x)=>col=="categories"?(((D.sections||[]).find(s=>s.id==x.sec)||{}).n||"?")+" › "+x.n:x.n;
const opts=(col,val)=>(D[col]||[]).map(x=>`<option value="${esc(x.id)}" ${x.id==val?"selected":""}>${esc(lbl(col,x))}</option>`).join("");
function fld(c,i,[k,l,t],o){const v=o[k];let val=t=="lines"?(v||[]).join("\n"):t=="csv"?(v||[]).join(", "):v??"";
 const a=`oninput="set('${c}',${i},'${k}',this,'${t||""}')"`;
 const inp=t=="area"||t=="lines"?`<textarea rows="${t=="lines"?4:3}" ${a}>${esc(val)}</textarea>`
 :t=="color"?`<input type="color" value="${esc(val)}" ${a}>`
 :t=="bg"?`<input value="${esc(val)}" ${a}> <input type="color" value="${/^#[0-9a-f]{6}$/i.test(val)?val:"#cccccc"}" oninput="const p=this.previousElementSibling;p.value=this.value;p.dispatchEvent(new Event('input'))">`
   :(t||"").startsWith("opt:")?`<select onchange="set('${c}',${i},'${k}',this,'')">${t.slice(4).split("|").map(o=>`<option ${o==val?"selected":""}>${o}</option>`).join("")}</select>`
 :(t||"").startsWith("sel:")?`<select onchange="set('${c}',${i},'${k}',this,'')"><option value="">Choose...</option>${opts(t.slice(4),val)}</select>`
 :t=="bool"?`<input type="checkbox" ${val?"checked":""} onchange="set('${c}',${i},'${k}',{value:this.checked},'bool')">`
 :t=="imgs"?`<div class="imgsf">${thumbs(o[k]||[],c,i,k)}</div>`
 :t=="vids"?`<div class="vidsf">${vthumbs(o[k]||[],c,i,k)}</div>`
 :t=="img"?`<div class="imgf"><input value="${esc(val)}" placeholder="img/photo.jpg (or choose a photo)" ${a}><label class="b upl">📷 Choose photo<input type="file" accept="image/*" hidden onchange="up('${c}',${i},'${k}',this)"></label>${val?`<img class="th" src="${esc(val)}" alt="" onerror="this.style.display='none'">`:""}<span class="us"></span></div>`
 :`<input value="${esc(val)}" ${a}>`;
 const g=t=="img"||t=="imgs"||t=="vids"?"div":"label";return `<${g} class="f"><span>${l}</span>${inp}</${g}>`}

let HV="loc";
function hotelGroups(t,item){const L=D[t]||[];if(t!="hotels")return L.map((o,i)=>item(o,i,0)).join("");
 const dn=id=>((D.destinations||[]).find(d=>d.id==id)||{}).n||"No location",st=n=>+n?"★".repeat(Math.min(5,+n))+" "+(+n)+"-star":"No star rating";
 let h=`<div class="hv"><span>View:</span>${[["loc","By location"],["star","By stars"],["all","All"]].map(([k,l])=>`<button class="${HV==k?"on":""}" onclick="HV='${k}';draw()">${l}</button>`).join("")}</div>`;
 if(HV=="all")return h+L.map((o,i)=>item(o,i,0)).join("");
 const G=new Map();L.forEach((o,i)=>{const key=HV=="loc"?(o.dest||""):String(+o.stars||0);if(!G.has(key))G.set(key,[]);G.get(key).push([o,i])});
 let keys=[...G.keys()];if(HV=="loc"){const ord=(D.destinations||[]).map(d=>d.id);keys.sort((a,b)=>(ord.indexOf(a)<0?99:ord.indexOf(a))-(ord.indexOf(b)<0?99:ord.indexOf(b)))}else keys.sort((a,b)=>b-a);
 return h+keys.map(k=>{const it=G.get(k),off=it.filter(x=>x[0].off).length;return `<details class="grp" open><summary>${esc(HV=="loc"?dn(k):st(k))} <em>${it.length} hotel${it.length>1?"s":""}${off?", "+off+" hidden":""}</em></summary>${it.map(([o,i])=>item(o,i,1)).join("")}</details>`}).join("")}
const TABG=[["✈️ Travel",["tours","hotels","destinations","travel","hotelInfo","tourInfo"]],["🛍️ Shop",["products","categories","sections","shopInfo"]],["🚚 Freight and tracking",["shipments","lanes","calc"]],["🏠 Prefab houses",["houses","prefabInfo"]],["📄 Home page content",["services","reasons","testimonials","partners","faq"]],["⚙️ Contact and settings",["site","config","contacts","askInfo","credit"]]],tabOpen={};let tabLast=null;
function tabGroups(){const used=TABG.flatMap(g=>g[1]),rest=Object.keys(F).filter(k=>!used.includes(k));return[...TABG,["Other",rest]].map(([n,ks])=>[n,ks.filter(k=>F[k])]).filter(g=>g[1].length)}
function tabGo(k){if(!F[k])return;tab=k;draw()}
function drawTabs(){const g=tabGroups();if(tab!==tabLast){const c=g.find(x=>x[1].includes(tab));if(c)tabOpen[c[0]]=true;tabLast=tab}
 $("tabs").innerHTML=`<select class="tabsel" aria-label="Choose a section" onchange="tabGo(this.value)">${g.map(([n,ks])=>`<optgroup label="${n}">${ks.map(k=>`<option value="${k}"${k==tab?" selected":""}>${F[k].t}${tabDot(k)?" ●":""}</option>`).join("")}</optgroup>`).join("")}</select>`+g.map(([n,ks])=>`<details class="tgrp"${tabOpen[n]?" open":""} ontoggle="tabOpen['${n}']=this.open"><summary>${n}</summary><div>${ks.map(k=>`<button data-k="${k}" class="${k==tab?"on":""}" onclick="tabGo('${k}')">${F[k].t}${tabDot(k)}</button>`).join("")}</div></details>`).join("")}
function draw(){drawTabs();
 const s=F[tab];if(!s.one)D[tab]=D[tab]||[];let h=`<h2>${s.t}</h2>`+(s.h?`<p class="hint">${s.h}</p>`:"");if(!s.one)h+=`<p class="offc" id="offc">${(()=>{const n=D[tab].filter(x=>x.off).length;return n?n+" hidden, "+(D[tab].length-n)+" shown on the site":""})()}</p><p class="hint">Tip: tap the 👁 on an item to hide it from the site without deleting it.</p>`;
 if(s.one)h+=s.f.map(f=>fld(tab,-1,f,D[tab])).join("");
 else h+=hotelGroups(tab,(o,i,g)=>`<details class="it${o.off?" off":""}"><summary><span>${esc(o.ic||o.e||"")} <b class="nm">${esc(o.n)}</b>${dot(tab,o)}<em class="hid">Hidden</em></span><span class="ac"><button class="sw" title="${o.off?"Hidden from the site. Click to show":"Shown on the site. Click to hide"}" onclick="tg(event,${i})">${o.off?"🙈":"👁"}</button>${g?"":`<button onclick="mv(event,${i},-1)">↑</button><button onclick="mv(event,${i},1)">↓</button>`}<button class="del" title="Delete" onclick="rm(event,${i})">🗑</button></span></summary>${s.f.map(f=>fld(tab,i,f,o)).join("")}</details>`)+`<button class="b p" onclick="add()">+ Add new</button>`;
 if(tab=="hotels")h=h.replace("</h2>","</h2>"+importBox());$("ed").innerHTML=h;st();ver()}
function tg(e,i){e.preventDefault();e.stopPropagation();const o=D[tab][i],b=e.currentTarget,d=b.closest("details");if(o.off)delete o.off;else o.off=true;save();d.classList.toggle("off",!!o.off);b.textContent=o.off?"🙈":"👁";b.title=o.off?"Hidden from the site. Click to show":"Shown on the site. Click to hide";const n=D[tab].filter(x=>x.off).length;const c=document.getElementById("offc");if(c)c.textContent=n?n+" hidden, "+(D[tab].length-n)+" shown on the site":""}
function mv(e,i,d){e.preventDefault();const a=D[tab],j=i+d;if(j<0||j>=a.length)return;[a[i],a[j]]=[a[j],a[i]];save();draw()}
function rm(e,i){e.preventDefault();e.stopPropagation();const nm=(D[tab][i]&&(D[tab][i].n||D[tab][i].q||D[tab][i].t))||"this item";if(confirm("Delete \""+nm+"\"?\n\nThis removes it from your draft. To bring it back before publishing, use Reset to published. To just hide it from the site, use the eye button instead.")){D[tab].splice(i,1);save();draw()}}
function add(){const o={...T[tab],id:"x"+Date.now().toString(36)};F[tab].f.forEach(([k,,t])=>{if((t||"").startsWith("sel:")){const L=D[t.slice(4)]||[];o[k]=(L.find(x=>x.shop)||L[0]||{}).id||""}});D[tab].push(o);save();draw();const l=[...document.querySelectorAll("details")].pop();l.open=true;l.scrollIntoView()}
// ---- publishing ----
const API=()=>`https://api.github.com/repos/${G.o}/${G.r}/contents/`;
const H=()=>({Authorization:"Bearer "+G.t,Accept:"application/vnd.github+json"});
const b64=s=>btoa(unescape(encodeURIComponent(s)));
const ready=()=>{if(G.o&&G.r&&G.t)return true;gh();return false};
const cl=()=>$("dlg").innerHTML="";
function gh(){$("dlg").innerHTML=`<div class="im open"><div class="imb"><button class="x" onclick="cl()">×</button><h2>GitHub connection</h2><p style="font-size:13px">Publishing saves your changes to your GitHub repository, and your free host updates itself. The token stays in this browser only. Use a fine-grained token limited to this one repository with Contents: Read and write.</p>
<label class="f"><span>GitHub username</span><input id="go" value="${esc(G.o)}"></label><label class="f"><span>Repository name</span><input id="gr" value="${esc(G.r)}"></label><label class="f"><span>Branch</span><input id="gb" value="${esc(G.b||"main")}"></label><label class="f"><span>Token</span><input id="gt" type="password" value="${esc(G.t)}"></label><button class="b p" onclick="gsave()">Save</button></div></div>`}
async function gsave(){G={o:$("go").value.trim(),r:$("gr").value.trim(),b:$("gb").value.trim()||"main",t:$("gt").value.trim()};await saveG();cl();msg("GitHub details saved")}
// ---- sync and publishing: the site data is kept in a few small files ----
const PARTS={core:{f:"js/content.js",k:["site","config","contacts","askInfo","credit","services","reasons","faq","partners","travel","sections","destinations","meta"]},shop:{f:"js/content-shop.js",k:["products","categories","shopInfo"]},tours:{f:"js/content-tours.js",k:["tours","tourInfo"]},hotels:{f:"js/content-hotels.js",k:["hotels","hotelInfo"]},houses:{f:"js/content-houses.js",k:["houses","prefabInfo"]},extra:{f:"js/content-extra.js",k:["testimonials","shipments"]},freight:{f:"js/content-freight.js",k:["lanes","calc"]}};
function clone(x){return JSON.parse(JSON.stringify(x))}
function canon(o){return JSON.stringify(o,(k,v)=>v&&typeof v=="object"&&!Array.isArray(v)?Object.keys(v).sort().reduce((a,x)=>(a[x]=v[x],a),{}):v)}
const eq=(a,b)=>canon(a)===canon(b),isArr=Array.isArray,isObj=x=>x&&typeof x=="object"&&!isArr(x);
const kf=o=>o&&typeof o=="object"?(o.id??o.n??canon(o)):String(o);
const pickPart=(p,o)=>{const r={};PARTS[p].k.forEach(k=>{if(o[k]!==undefined)r[k]=o[k]});return r};
const pack=o=>{let s=JSON.stringify(o,null,1);for(let i=0;i<3;i++)s=s.replace(/\[\s*([^\[\]{}]*?)\s*\]/g,(m,x)=>"["+x.replace(/\s*\n\s*/g," ")+"]");return s};
const partText=(p,o)=>(p=="core"?"const CONTENT = ":"Object.assign(CONTENT, ")+pack(pickPart(p,o))+(p=="core"?";\n":");\n");
const parsePart=t=>JSON.parse(t.slice(t.indexOf("{"),t.lastIndexOf("}")+1));
const normed=o=>{const k=D;D=clone(o);norm();const r=D;D=k;return r};
const dot=(c,o)=>{const b=(BASE&&BASE[c]||[]).find(x=>kf(x)===kf(o));return !b||!eq(o,b)?'<b class="udot" title="Not published yet"> ●</b>':""};
const tabDot=k=>BASE&&!eq(D[k],BASE[k])?' <b class="udot" title="Not published yet">●</b>':"";
const devName=()=>/Android|iPhone|iPad|Mobile/i.test(navigator.userAgent)?"a phone":"a computer";
function ver(){const e=$("ver");if(e)e.textContent=LASTT?"Last change on GitHub "+new Date(LASTT).toLocaleString():D.meta&&D.meta.at?"Last published "+new Date(D.meta.at).toLocaleString()+" from "+D.meta.by:""}
const saveBase=()=>{try{localStorage.setItem(BS,JSON.stringify(BASE))}catch(e){}};
// three-way merge: what changed here and what changed on the other device are both kept
function mergeVal(b,m,t,pref,C,label){if(eq(m,b))return t;if(eq(t,b)||eq(m,t))return m;
 if(isArr(m)&&isArr(t)&&[...m,...t].every(x=>x&&typeof x=="object"))return mergeArr(isArr(b)?b:[],m,t,pref,C,label);
 if(isObj(m)&&isObj(t))return mergeObj(isObj(b)?b:{},m,t,pref,C,label);
 C.push(label);return pref=="mine"?m:t}
function mergeObj(b,m,t,pref,C,label){const o={};for(const k of new Set([...Object.keys(m),...Object.keys(t),...Object.keys(b)])){const v=mergeVal(b[k],m[k],t[k],pref,C,label+(label?" › ":"")+k);if(v!==undefined)o[k]=v}return o}
function mergeArr(b,m,t,pref,C,label){const mp=a=>new Map(a.map(o=>[kf(o),o])),B=mp(b),M=mp(m),T=mp(t),res=[],nm=o=>String(o.n||o.id||label);
 for(const [k,o] of T){if(M.has(k)){const mm=M.get(k),bb=B.get(k);res.push(bb?mergeVal(bb,mm,o,pref,C,nm(o)):(eq(mm,o)?o:(C.push(nm(o)),pref=="mine"?mm:o)))}
  else if(B.has(k)){if(!eq(o,B.get(k))){C.push(nm(o)+" (deleted on one device)");if(pref!="mine")res.push(o)}}
  else res.push(o)}
 for(const [k,mm] of M){if(!T.has(k)){if(B.has(k)){if(!eq(mm,B.get(k))){C.push(nm(mm)+" (deleted on one device)");if(pref=="mine")res.push(mm)}}else res.push(mm)}}
 if(b.map(kf).join("|")===t.map(kf).join("|")){const mo=m.map(kf);res.sort((x,y)=>{const p=mo.indexOf(kf(x)),q=mo.indexOf(kf(y));return(p<0?1e9:p)-(q<0?1e9:q)})}
 return res}
function merge3(B,M,T,pref){const C=[],o={};for(const k of new Set([...Object.keys(M),...Object.keys(T),...Object.keys(B)])){const v=mergeVal(B[k],M[k],T[k],pref,C,k);if(v!==undefined)o[k]=v}return{out:o,conflicts:[...new Set(C)]}}
async function ghGet(path){for(let n=0;n<2;n++){const r=await fetch(API()+path+"?ref="+G.b+"&_="+Date.now()+n,{headers:H(),cache:"no-store"});if(r.status==404)return null;
  if(!r.ok){let j={};try{j=await r.json()}catch(e){}throw new Error(j.message||"GitHub error "+r.status)}
  let j;try{j=await r.json()}catch(e){if(n)throw new Error("GitHub sent an unexpected reply. Reload this page with Ctrl+Shift+R and try again.");continue}
  let t;if(j.content&&j.encoding=="base64")t=new TextDecoder().decode(Uint8Array.from(atob(j.content.replace(/\n/g,"")),c=>c.charCodeAt(0)));
  else t=await(await fetch(API()+path+"?ref="+G.b+"&_="+Date.now(),{headers:{...H(),Accept:"application/vnd.github.raw"},cache:"no-store"})).text();
  return{sha:j.sha,text:t}}}
async function fetchRemote(){const out={},sh={};await Promise.all(Object.keys(PARTS).map(async p=>{const g=await ghGet(PARTS[p].f);if(g){sh[p]=g.sha;Object.assign(out,parsePart(g.text))}}));SHA=sh;return out}
async function ghCommit(){try{const r=await fetch(`https://api.github.com/repos/${G.o}/${G.r}/commits/${G.b}?_=${Date.now()}`,{headers:H(),cache:"no-store"});if(!r.ok)return null;const j=await r.json();try{LASTT=j.commit.committer.date}catch(e){}ver();return j.sha}catch(e){return null}}
async function sync(quiet){if(!(G.o&&G.r&&G.t))return false;const R=await fetchRemote();LASTC=await ghCommit();if(!Object.keys(R).length)return false;
 const T=normed(R),B=BASE?normed(BASE):T;
 if(!dirty){D=clone(T);BASE=clone(T);saveBase();$("ban").hidden=true;draw();if(!quiet)msg("Up to date with the published site");return true}
 let r=merge3(B,D,T,"mine");
 if(r.conflicts.length&&!confirm("These were changed on this device and also on another device:\n\n• "+r.conflicts.slice(0,8).join("\n• ")+(r.conflicts.length>8?"\n• and "+(r.conflicts.length-8)+" more":"")+"\n\nOK = keep THIS device's version.\nCancel = use the other device's version."))r=merge3(B,D,T,"theirs");
 D=normed(r.out);BASE=clone(T);save();saveBase();$("ban").hidden=true;draw();if(!quiet)msg("Merged with changes from the other device");return true}
const bar=(h,bad)=>{const b=$("ban");b.hidden=false;b.className="ban"+(bad?" bad":"");b.innerHTML=h};
async function startSync(){const d=[0,2000,5000];let err="";for(let n=0;n<3;n++){if(d[n])await new Promise(r=>setTimeout(r,d[n]));try{const ok=await sync(true);if(ok){msg("Checked for changes from other devices");return true}err="no data came back"}catch(e){err=explain(e.message||String(e))}}
 bar('Could not reach GitHub ('+esc(err)+'). You are looking at the copy saved on this device. <button class="b p" onclick="retrySync()">Try again</button>',1);msg("Offline copy");return false}
async function retrySync(){$("ban").hidden=true;msg("Checking GitHub...");await startSync()}
async function checkNewer(){if(!(G.o&&G.r&&G.t)||document.hidden||Date.now()-lastCheck<15000)return;lastCheck=Date.now();
 if(!LASTC){await startSync();return}
 const c=await ghCommit();
 if(c&&c!==LASTC){if(!dirty){try{await sync(true);msg("Updated from GitHub "+new Date().toLocaleTimeString())}catch(e){bar('Could not update: '+esc(explain(e.message))+' <button class="b p" onclick="updateNow()">Try again</button>',1)}}
  else bar('A newer version was published from another device. <button class="b p" onclick="updateNow()">Update now</button>')}}
async function updateNow(){try{await sync()}catch(e){alert("Could not update: "+explain(e.message))}}
setInterval(checkNewer,45000);addEventListener("focus",checkNewer);addEventListener("pageshow",checkNewer);document.addEventListener("visibilitychange",checkNewer);
async function putPart(p,S){S=S||D;const w=await fetch(API()+PARTS[p].f,{method:"PUT",headers:H(),cache:"no-store",body:JSON.stringify({message:"Update "+p+" content from admin",content:b64(partText(p,S)),sha:SHA[p],branch:G.b})});
 if(!w.ok){let j={};try{j=await w.json()}catch(e){}throw new Error((w.status==409||w.status==422?"conflict: ":"")+(j.message||"GitHub refused the upload (error "+w.status+")"))}
 const j=await w.json();if(j.content)SHA[p]=j.content.sha;if(j.commit)LASTC=j.commit.sha}
function changes(){const out=[];Object.keys(D).forEach(k=>{if(k=="meta")return;const x=D[k],y=BASE?BASE[k]:undefined;if(eq(x,y))return;const o={k,t:(F[k]&&F[k].t)||k,items:null},bb=y||[];
 if(isArr(x)&&(y===undefined||isArr(y))&&[...x,...bb].every(z=>z&&typeof z=="object"&&(z.id!==undefined||z.n!==undefined))){const ka=x.map(kf).map(String),kb=bb.map(kf).map(String);
  if(new Set(ka).size==ka.length&&new Set(kb).size==kb.length){const it=[],nm=z=>z.n||z.q||z.id;x.forEach(z=>{const w=bb.find(v=>String(kf(v))==String(kf(z)));if(!w)it.push({key:String(kf(z)),n:nm(z),s:"New"});else if(!eq(z,w))it.push({key:String(kf(z)),n:nm(z),s:"Edited"})});bb.forEach(w=>{if(!x.find(z=>String(kf(z))==String(kf(w))))it.push({key:String(kf(w)),n:nm(w),s:"Removed"})});if(it.length)o.items=it}}
 out.push(o)});return out}
function buildSel(sel){const P=clone(BASE||{});Object.keys(sel).forEach(k=>{const s=sel[k];if(s===true){if(D[k]===undefined)delete P[k];else P[k]=clone(D[k]);return}
 const arr=clone(P[k]||[]),da=D[k]||[];s.forEach(key=>{const d=da.find(z=>String(kf(z))==key),i=arr.findIndex(z=>String(kf(z))==key);
  if(d&&i>=0)arr[i]=clone(d);else if(d){let at=0;const di=da.indexOf(d);for(let j=di-1;j>=0;j--){const p=arr.findIndex(z=>String(kf(z))==String(kf(da[j])));if(p>=0){at=p+1;break}}arr.splice(at,0,clone(d))}else if(i>=0)arr.splice(i,1)});P[k]=arr});return P}
const REFS=[["products","cat","categories"],["categories","sec","sections"],["sections","svc","services"],["tours","region","destinations"],["hotels","dest","destinations"]];
function orphans(S){const r=[];REFS.forEach(([c,f,p])=>{if(!S[c]||!S[p])return;const ids=new Set(S[p].map(x=>String(x.id)));S[c].forEach(x=>{if(x[f]&&!ids.has(String(x[f])))r.push((x.n||x.id)+" (needs a published "+((F[p]&&F[p].t)||p).toLowerCase()+" entry)")})});return r}
async function pubAsk(){if(!ready())return;
 try{msg("Checking for changes from other devices...");await sync(true)}catch(e){msg("Could not check GitHub");alert("Could not check GitHub: "+explain(e.message));return}
 const ch=changes();if(!ch.length){msg("Nothing new to publish");return}msg("");
 $("dlg").innerHTML=`<div class="im open"><div class="imb"><button class="x" onclick="cl()">×</button><h2>What do you want to publish?</h2><p style="font-size:13px">Tick what should go live. Anything you leave unticked stays as a draft on this device. Tap a section's arrow to choose single items.</p><div class="pq" id="pq">${ch.map(o=>`<details class="pt" data-k="${esc(o.k)}"><summary><label><input type="checkbox" class="ptk" checked onchange="pk(this)"> <b>${esc(o.t)}</b> <em>${o.items?o.items.length+" change"+(o.items.length>1?"s":""):"changed"}</em></label></summary>${(o.items||[]).map(i=>`<label class="pi"><input type="checkbox" class="pik" checked data-i="${encodeURIComponent(i.key)}" onchange="pi(this)"><span>${esc(i.n)}<span class="tg ${i.s}">${i.s}</span></span></label>`).join("")}</details>`).join("")}</div><div class="pb"><button class="b" onclick="pall(1)">Tick all</button><button class="b" onclick="pall(0)">Untick all</button><button class="b p" onclick="pgo()">Publish ticked</button></div></div></div>`}
function pk(el){el.closest("details").querySelectorAll(".pik").forEach(x=>x.checked=el.checked)}
function pi(el){const d=el.closest("details"),all=[...d.querySelectorAll(".pik")],n=all.filter(x=>x.checked).length,t=d.querySelector(".ptk");t.checked=n==all.length;t.indeterminate=n>0&&n<all.length}
function pall(v){document.querySelectorAll("#pq input").forEach(x=>{x.checked=!!v;x.indeterminate=false})}
async function pgo(){const sel={};document.querySelectorAll("#pq details.pt").forEach(d=>{const k=d.dataset.k,tab=d.querySelector(".ptk"),its=[...d.querySelectorAll(".pik")];
  if(its.length){const on=its.filter(x=>x.checked);if(on.length==its.length)sel[k]=true;else if(on.length)sel[k]=new Set(on.map(x=>decodeURIComponent(x.dataset.i)))}else if(tab.checked)sel[k]=true});
 if(!Object.keys(sel).length){alert("Nothing is ticked yet.");return}
 const P=buildSel(sel),bad=orphans(P).filter(x=>!orphans(BASE||{}).includes(x));
 if(bad.length&&!confirm("Some items would go live without the thing they belong to:\n\n"+bad.slice(0,6).join("\n")+(bad.length>6?"\n...and "+(bad.length-6)+" more":"")+"\n\nThey would not show properly on the site until that is published too. Publish anyway?"))return;
 cl();await pub(false,sel)}
async function pub(retry,sel){if(!ready())return;try{msg("Checking for changes from other devices...");await sync(true);
 const meta={at:new Date().toISOString(),by:devName()},P=sel?buildSel(sel):clone(D);P.meta=meta;D.meta=meta;
 const ch=Object.keys(PARTS).filter(p=>p=="core"||!eq(pickPart(p,P),pickPart(p,BASE)));
 for(let n=0;n<ch.length;n++){msg(`Publishing file ${n+1} of ${ch.length}...`);await putPart(ch[n],P)}
 try{await put("version.json",b64(JSON.stringify({v:meta.at})),"Update site version")}catch(e){}
 BASE=clone(P);saveBase();dirty=!eq(D,BASE);if(!dirty)try{localStorage.removeItem(DR)}catch(e){}else save();draw();msg(dirty?"Published the ticked items. The rest are still drafts.":"Published. Waiting for the live site to update...");watchLive(meta.at)}
 catch(e){if(!retry&&/conflict|does not match/i.test(e.message))return pub(true,sel);msg("Publish failed");alert("Publish failed: "+explain(e.message))}}
async function watchLive(at){for(let n=0;n<40;n++){await new Promise(r=>setTimeout(r,6000));try{const r=await fetch("js/content.js?_="+Date.now(),{cache:"no-store"});if(!r.ok)return;if((await r.text()).includes(at)){msg("Published and live ✓ "+new Date().toLocaleTimeString());return}}catch(e){return}}msg("Published. The live site is still updating, check again in a minute.")}
async function pull(){if(!ready())return;if(dirty&&!confirm("This throws away your unpublished changes on this device and loads the published version. Continue?"))return;
 try{const T=normed(await fetchRemote());D=clone(T);BASE=clone(T);dirty=false;try{localStorage.removeItem(DR)}catch(e){}saveBase();LASTC=await ghCommit();draw();msg("Loaded the published version")}catch(e){alert("Could not load: "+explain(e.message))}}
function dl(){Object.keys(PARTS).forEach((p,i)=>setTimeout(()=>{const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([partText(p,D)],{type:"text/javascript"}));a.download=PARTS[p].f.split("/").pop();a.click()},i*400))}
async function putNew(path,c64,m){const w=await fetch(API()+path,{method:"PUT",headers:H(),cache:"no-store",body:JSON.stringify({message:m,content:c64,branch:G.b})});if(w.ok)return;let j={};try{j=await w.json()}catch(e){}if(w.status==422)return put(path,c64,m);throw new Error(j.message||"GitHub refused the upload (error "+w.status+")")}
async function optimizeAll(){if(!ready())return;const todo=[];
 Object.keys(F).forEach(k=>{if(F[k].one)return;(D[k]||[]).forEach(o=>{[o.img,...(o.imgs||[])].filter((u,i,a)=>u&&a.indexOf(u)==i&&!/^https?:/i.test(u)&&!(o.thumbs&&o.thumbs[u])).forEach(u=>todo.push([o,u]))})});
 if(!todo.length){msg("All photos already have small copies");return}
 let done=0,bad=0;for(const [o,u] of todo){try{msg(`Making small copies of photos: ${done+bad+1} of ${todo.length}...`);const r=await fetch(u+"?_="+Date.now(),{cache:"no-store"});if(!r.ok)throw 0;const tp=u.replace(/\.(jpe?g|png|webp)$/i,"")+"-t.jpg";await putNew(tp,await shrink(await r.blob(),480,.72),"Add small photo copy");(o.thumbs=o.thumbs||{})[u]=tp;save();done++}catch(e){bad++}}
 msg(`Small copies made for ${done} photo${done==1?"":"s"}${bad?`, ${bad} could not be read`:""}. Click Publish to put them on the site.`)}
async function put(path,c64,m){let sha;
 for(let n=0;n<3;n++){const r=await fetch(API()+path+"?ref="+G.b+"&_="+Date.now()+n,{headers:H(),cache:"no-store"});if(!r.ok){sha=undefined;break}
  try{sha=JSON.parse(await r.text()).sha;break}catch(e){if(n==2)throw new Error("GitHub sent an unexpected reply. Reload this page with Ctrl+Shift+R and try again.")}}
 const w=await fetch(API()+path,{method:"PUT",headers:H(),cache:"no-store",body:JSON.stringify({message:m,content:c64,sha,branch:G.b})});if(!w.ok){let j={};try{j=await w.json()}catch(e){}throw new Error(j.message||"GitHub refused the upload (error "+w.status+")")}}
const explain=m=>/bad credentials/i.test(m)?"GitHub rejected the token. Click 🧰 Tools, then ⚙ GitHub, and enter the token again.":/not valid json|unexpected token/i.test(m)?"GitHub sent an unexpected reply (a saved copy from your browser). Reload this page with Ctrl+Shift+R and try again.":/not found/i.test(m)?"GitHub could not find the repository, or the token has no access to it. Check the username, repository name and that the token has Contents: Read and write.":/not accessible|forbidden|permission/i.test(m)?"The token does not have permission. Create it for this repository with Contents: Read and write.":m;
async function shrink(f,mx=1000,q=.8){let im;try{im=await createImageBitmap(f)}catch(e){im=await new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=()=>no(new Error("This photo format is not supported. Please use a JPG or PNG photo."));i.src=URL.createObjectURL(f)})}
 const w=im.width||im.naturalWidth,h=im.height||im.naturalHeight,s=Math.min(1,mx/Math.max(w,h)),cv=document.createElement("canvas");cv.width=Math.round(w*s);cv.height=Math.round(h*s);cv.getContext("2d").drawImage(im,0,0,cv.width,cv.height);return cv.toDataURL("image/jpeg",q).split(",")[1]}
const importBox=()=>`<div class="it" style="padding:14px"><b>Import many hotels from a spreadsheet</b><p style="font-size:13px;color:#555;margin:6px 0 10px">Save your spreadsheet as a CSV file with these columns: name, destination, stars, price, description, amenities, rooms, photos, credit. Inside a cell separate items with a semicolon. Rooms are written as <i>Room name | price</i>. Only add photos you have permission to use.</p><label class="b upl">📄 Choose CSV file<input type="file" accept=".csv,text/csv" hidden onchange="importHotels(this)"></label> <button class="b" type="button" onclick="hotelTemplate()">Download template</button><p id="impmsg" style="font-size:13px;margin-top:8px"></p></div>`;
function hotelTemplate(){const t='name,destination,stars,price,description,amenities,rooms,photos,credit\nExample Hotel Istanbul,Istanbul,4,95,"Comfortable rooms near the old city, with breakfast.",Free Wi-Fi;Breakfast;Airport transfer,Standard room | 95;Deluxe room | 130,,\nExample Cave Hotel,Cappadocia,5,150,"Cave suites with valley views.",Terrace;Breakfast,Cave suite | 150,,\n',a=document.createElement("a");a.href=URL.createObjectURL(new Blob([t],{type:"text/csv"}));a.download="hotels-template.csv";a.click()}
function parseCSV(t){const rows=[];let r=[],f="",q=false;for(let i=0;i<t.length;i++){const c=t[i];if(q){if(c=='"'){if(t[i+1]=='"'){f+='"';i++}else q=false}else f+=c}else if(c=='"')q=true;else if(c==","){r.push(f);f=""}else if(c=="\n"||c=="\r"){if(c=="\r"&&t[i+1]=="\n")i++;r.push(f);f="";if(r.some(x=>x.trim()))rows.push(r);r=[]}else f+=c}r.push(f);if(r.some(x=>x.trim()))rows.push(r);return rows}
async function importHotels(el){const f=el.files[0];el.value="";if(!f)return;let note="";
 try{const rows=parseCSV((await f.text()).replace(/^\uFEFF/,""));const head=rows.shift().map(x=>x.trim().toLowerCase());if(!head.includes("name"))throw new Error("The first row must contain a column called name.");
  const get=(r,n)=>((r[head.indexOf(n)]||"")+"").trim(),list=s=>s.split(";").map(x=>x.trim()).filter(Boolean);D.hotels=D.hotels||[];D.destinations=D.destinations||[];let added=0,dup=0,newD=0;
  rows.forEach((r,i)=>{const n=get(r,"name");if(!n)return;const dname=get(r,"destination")||"Other";let d=D.destinations.find(x=>x.n.toLowerCase()==dname.toLowerCase());
   if(!d){let id=dname.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"")||"d"+i;while(D.destinations.some(x=>x.id==id))id+="-"+i;d={id,n:dname,e:"📍",c:"#d6e4f7",img:"",d:""};D.destinations.push(d);newD++}
   if(D.hotels.some(h=>h.dest==d.id&&h.n.toLowerCase()==n.toLowerCase())){dup++;return}
   const imgs=list(get(r,"photos")).filter(u=>/^https?:\/\//i.test(u)||/^img\//.test(u));D.hotels.push({id:"h"+Date.now().toString(36)+i,n,dest:d.id,stars:Math.max(0,Math.min(5,+get(r,"stars")||0)),e:"🏨",c:"#a6c1ee",img:imgs[0]||"",imgs,price:+get(r,"price")||0,d:get(r,"description"),amen:list(get(r,"amenities")),rooms:list(get(r,"rooms")),credit:get(r,"credit")});added++});
  save();note=`Imported ${added} hotel${added==1?"":"s"}${dup?`, skipped ${dup} already in the list`:""}${newD?`, created ${newD} new destination${newD==1?"":"s"}`:""}. Click Publish to put them on the site.`}
 catch(e){note="Could not import: "+e.message}
 draw();const m=document.getElementById("impmsg");if(m){m.textContent=note;m.style.color=/Could not/.test(note)?"#901b3a":"#2a6b2a"}}
const vidLabel=u=>{const m=String(u).match(/(?:youtu\.be\/|v=|shorts\/|embed\/)([\w-]{11})/);return /vimeo/.test(u)?"Vimeo video":m?"YouTube video "+m[1]:/\.(mp4|webm|mov)/i.test(u)?"Video file "+String(u).split("/").pop():String(u)};
const vthumbs=(a,c,i,k)=>`<div class="vlist">${a.map((u,j)=>`<div class="vrow"><span>▶ ${esc(vidLabel(u))}</span><button type="button" title="Remove this video" onclick="delVid('${c}',${i},'${k}',${j},this)">✕</button></div>`).join("")}</div><div class="vadd"><input placeholder="Paste a YouTube or Vimeo link" onkeydown="if(event.key=='Enter'){event.preventDefault();addVid('${c}',${i},'${k}',this)}"><button type="button" class="b" onclick="addVid('${c}',${i},'${k}',this)">Add link</button><label class="b upl">🎬 Upload MP4<input type="file" accept="video/mp4,video/webm" hidden onchange="upVid('${c}',${i},'${k}',this)"></label></div><span class="us"></span>`;
const redrawV=(box,c,i,k)=>{box.innerHTML=vthumbs(target(c,i)[k]||[],c,i,k)},vsay=(box,t,bad)=>{const s=box.querySelector(".us");if(s){s.textContent=t;s.style.color=bad?"#901b3a":"#2a6b2a"}};
function addVid(c,i,k,el){const box=el.closest(".vidsf"),inp=box.querySelector(".vadd input:not([type=file])"),u=inp.value.trim();
 if(!(/(youtu\.be\/|youtube\.com\/(watch|shorts|embed|live))/.test(u)||/vimeo\.com\/(video\/)?\d+/.test(u)||/^https?:\/\/.+\.(mp4|webm|mov)(\?.*)?$/i.test(u))){vsay(box,"Please paste a YouTube or Vimeo link, or a direct link to an MP4 file.",1);return}
 const o=target(c,i);(o[k]=o[k]||[]).push(u);save();redrawV(box,c,i,k);vsay(box,"Video added. Click Publish to put it on the site.")}
function delVid(c,i,k,j,b){const box=b.closest(".vidsf");target(c,i)[k].splice(j,1);save();redrawV(box,c,i,k)}
async function upVid(c,i,k,el){const box=el.closest(".vidsf"),f=el.files[0];el.value="";if(!f)return;
 if(!(G.o&&G.r&&G.t)){vsay(box,"Connect GitHub first: click 🧰 Tools at the top, then ⚙ GitHub, then add the video again.",1);gh();return}
 if(f.size>20*1024*1024){vsay(box,"That video is "+Math.round(f.size/1048576)+" MB. Please use a clip under 20 MB, or paste a YouTube link instead.",1);return}
 try{vsay(box,"Uploading video, please wait...");const b=new Uint8Array(await f.arrayBuffer());let s="";for(let n=0;n<b.length;n+=0x8000)s+=String.fromCharCode.apply(null,b.subarray(n,n+0x8000));
  const p="video/"+Date.now()+"."+(/webm/i.test(f.type)?"webm":"mp4");await putNew(p,btoa(s),"Add product video from admin");const o=target(c,i);(o[k]=o[k]||[]).push(p);save();redrawV(box,c,i,k);vsay(box,"Video uploaded. Click Publish to put it on the site.")}
 catch(e){vsay(box,"Upload failed: "+explain(e.message||String(e)),1)}}
const thumbs=(a,c,i,k)=>`<div class="thumbs">${a.map((u,j)=>`<div class="tb"><img src="${esc(u)}" alt=""><span class="tbn"><button type="button" title="Make this the main photo" onclick="mainImg('${c}',${i},'${k}',${j},this)">★</button><button type="button" title="Remove this photo" onclick="delImg('${c}',${i},'${k}',${j},this)">✕</button></span></div>`).join("")}</div><label class="b upl">📷 Add photos<input type="file" accept="image/*" multiple hidden onchange="upMany('${c}',${i},'${k}',this)"></label><span class="us"></span>`;
const redraw=(box,c,i,k)=>{box.innerHTML=thumbs(target(c,i)[k]||[],c,i,k)},syncMain=(o,k)=>{if(k=="imgs")o.img=(o.imgs&&o.imgs[0])||""};
function mainImg(c,i,k,j,b){const o=target(c,i),a=o[k];a.unshift(a.splice(j,1)[0]);syncMain(o,k);save();redraw(b.closest(".imgsf"),c,i,k)}
function delImg(c,i,k,j,b){const o=target(c,i),u=o[k][j];o[k].splice(j,1);if(o.thumbs)delete o.thumbs[u];syncMain(o,k);save();redraw(b.closest(".imgsf"),c,i,k)}
async function upMany(c,i,k,el){const box=el.closest(".imgsf"),files=[...el.files];el.value="";if(!files.length)return;
 const say=(t,bad)=>{const s=box.querySelector(".us");if(s){s.textContent=t;s.style.color=bad?"#901b3a":"#2a6b2a"}};
 if(!(G.o&&G.r&&G.t)){say("Connect GitHub first: click 🧰 Tools at the top, then ⚙ GitHub, save your details, then add the photos again.",1);gh();return}
 let ok=0;for(let n=0;n<files.length;n++){try{say(`Uploading photo ${n+1} of ${files.length}, please wait...`);const data=await shrink(files[n],k=="plans"?2000:1400,.88),tdata=await shrink(files[n],480,.72),p="img/"+Date.now()+"-"+n+".jpg",tp=p.replace(".jpg","-t.jpg");await putNew(p,data,"Add photo from admin");await putNew(tp,tdata,"Add small photo copy");const o=target(c,i);(o[k]=o[k]||[]).push(p);(o.thumbs=o.thumbs||{})[p]=tp;syncMain(o,k);save();ok++;redraw(box,c,i,k)}catch(e){say("Upload failed: "+explain(e.message||String(e)),1);return}}
 say(ok+" photo"+(ok>1?"s":"")+" uploaded. Click Publish at the top to put them on the site.")}
async function up(c,i,k,el){const f=el.files[0],box=el.closest(".f"),us=box.querySelector(".us"),say=(t,bad)=>{us.textContent=t;us.style.color=bad?"#901b3a":"#2a6b2a"};
 if(!f)return;
 if(!(G.o&&G.r&&G.t)){say("Connect GitHub first: click 🧰 Tools at the top, then ⚙ GitHub, save your details, then choose the photo again.",1);el.value="";gh();return}
 try{say("Uploading, please wait...");const data=await shrink(f,1400,.85),tdata=await shrink(f,480,.72),p="img/"+Date.now()+".jpg",tp=p.replace(".jpg","-t.jpg");await putNew(p,data,"Add photo from admin");await putNew(tp,tdata,"Add small photo copy");const o2=target(c,i);o2[k]=p;(o2.thumbs=o2.thumbs||{})[p]=tp;const t=box.querySelector("input:not([type=file])");t.value=p;let im=box.querySelector(".th");if(!im){im=document.createElement("img");im.className="th";t.parentNode.insertBefore(im,us)}im.style.display="";im.src=p;save();say("Photo uploaded. Now click Publish at the top to put it on the site.")}
 catch(e){say("Upload failed: "+explain(e.message||String(e)),1)}
 el.value=""}
// ---- passcode lock: protects the GitHub token stored in this browser ----
const enc=new TextEncoder(),dec=new TextDecoder(),b2s=b=>btoa(String.fromCharCode(...new Uint8Array(b))),s2b=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
let KEY;
async function mk(pw,salt){const m=await crypto.subtle.importKey("raw",enc.encode(pw),"PBKDF2",false,["deriveKey"]);return crypto.subtle.deriveKey({name:"PBKDF2",salt,iterations:200000,hash:"SHA-256"},m,{name:"AES-GCM",length:256},false,["encrypt","decrypt"])}
async function seal(t){const iv=crypto.getRandomValues(new Uint8Array(12));return b2s(iv)+"."+b2s(await crypto.subtle.encrypt({name:"AES-GCM",iv},KEY,enc.encode(t)))}
async function unseal(s){const[i,c]=s.split(".");return dec.decode(await crypto.subtle.decrypt({name:"AES-GCM",iv:s2b(i)},KEY,s2b(c)))}
async function saveG(){const o={o:G.o,r:G.r,b:G.b,tk:G.t?await seal(G.t):""};try{localStorage.setItem(LS,JSON.stringify(o))}catch(e){}}
async function lock(){let L=null;try{L=JSON.parse(localStorage.getItem("olf_lock"))}catch(e){}const has=!!L;
 $("dlg").innerHTML=`<div class="im open" style="z-index:300;background:#1b2b48"><div class="imb"><h2>${has?"Admin passcode":"Create an admin passcode"}</h2><p style="font-size:13px">${has?"Enter your passcode to continue.":"Choose a passcode for this device. It locks the admin page and protects your GitHub token in this browser. If you forget it, you will need to enter the token again."}</p><label class="f"><span>Passcode (6+ characters)</span><input id="pw" type="password"></label><p id="pe" style="color:#901b3a;min-height:20px"></p><button class="b p" id="pb">${has?"Unlock":"Save passcode"}</button>${has?'<button class="b" id="pr">Forgot passcode</button>':""}</div></div>`;
 const go=async()=>{const pw=$("pw").value;if(pw.length<6){$("pe").textContent="Use at least 6 characters.";return}
  try{if(has){KEY=await mk(pw,s2b(L.salt));if(await unseal(L.check)!=="ok")throw 0}else{const salt=crypto.getRandomValues(new Uint8Array(16));KEY=await mk(pw,salt);localStorage.setItem("olf_lock",JSON.stringify({salt:b2s(salt),check:await seal("ok")}))}
   if(G.tk)G.t=await unseal(G.tk);else if(G.t)await saveG();
   cl();draw();if(G.o&&G.r&&G.t)startSync()}catch(e){$("pe").textContent="Wrong passcode."}};
 $("pb").onclick=go;$("pw").onkeydown=e=>{if(e.key=="Enter")go()};$("pw").focus();
 if(has)$("pr").onclick=()=>{if(confirm("This removes the passcode and the saved GitHub token from this browser. Unpublished drafts are kept. Continue?")){localStorage.removeItem("olf_lock");localStorage.removeItem(LS);G={};lock()}}}
lock();

;(()=>{const h=document.querySelector(".ah"),f=()=>document.documentElement.style.setProperty("--ahh",h.offsetHeight+"px");f();addEventListener("resize",f);addEventListener("load",f);if(window.ResizeObserver)new ResizeObserver(f).observe(h)})();

// ===== share pages: one small page per product and house so links show a proper preview =====
async function shareSync(){if(!ready())return;const base=location.origin+location.pathname.replace(/admin\.html$/,""),X=s=>String(s??"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c])),safe=s=>String(s).replace(/[^a-z0-9_-]/gi,"_"),abs=u=>!u?"":/^https?:/i.test(u)?u:base+encodeURI(u);
 const it=[];(D.products||[]).filter(p=>!p.off).forEach(p=>it.push({f:"p/"+safe(p.id)+".html",n:p.n,d:p.d||p.more||"",i:(p.imgs&&p.imgs[0])||p.img,to:"shop.html#item/"+encodeURIComponent(p.id)}));
 (D.houses||[]).filter(h=>!h.off).forEach((h,i)=>it.push({f:"p/house-"+(i+1)+".html",n:h.n,d:h.d||h.more||"Pre-fabricated house with a 3D walk-through.",i:(h.imgs&&h.imgs[0])||h.img,to:"prefab.html#h/"+i}));
 if(!it.length){msg("Nothing to share yet");return}
 if(!confirm("Create or refresh "+it.length+" share pages and update the sitemap? This takes about a minute.")){return}
 let done=0,bad=0;const q=it.slice();
 const run=async()=>{while(q.length){const x=q.shift(),u=base+x.f,dd=String(x.d).replace(/\s+/g," ").slice(0,160),im=abs(x.i);
  const html=`<!doctype html><html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${X(x.n)} | OLF</title><meta name="description" content="${X(dd)}"><link rel="canonical" href="${X(u)}"><meta property="og:type" content="website"><meta property="og:title" content="${X(x.n)} | OLF"><meta property="og:description" content="${X(dd)}"><meta property="og:url" content="${X(u)}">${im?`<meta property="og:image" content="${X(im)}">`:""}<meta name="twitter:card" content="${im?"summary_large_image":"summary"}"><meta http-equiv="refresh" content="0;url=../${X(x.to)}"><script>location.replace("../${x.to.replace(/"/g,"")}")</script></head><body><p><a href="../${X(x.to)}">${X(x.n)}</a></p></body></html>`;
  try{await put(x.f,b64(html),"Share page: "+x.n)}catch(e){bad++}done++;msg("Share pages "+done+"/"+it.length+"...")}};
 await Promise.all([run(),run(),run()]);
 try{const g=await ghGet("sitemap.xml");if(g){let s=g.text.replace(/\n?<!--share-->[\s\S]*?<!--\/share-->/,"");const d=new Date().toISOString().slice(0,10);s=s.replace("</urlset>","<!--share-->\n"+it.map(x=>`<url><loc>${X(base+x.f)}</loc><lastmod>${d}</lastmod></url>`).join("\n")+"\n<!--/share-->\n</urlset>");await put("sitemap.xml",b64(s),"Update sitemap")}}catch(e){bad++}
 D.meta=D.meta||{};D.meta.share=true;save();draw();
 msg(bad?"Share pages done, "+bad+" failed. Try again.":"Share pages ready. Click Publish so order links use them.")}

// keep scroll position and open items when the list redraws on the same tab
(function(){const d0=draw;let lastTab=null;draw=function(){const same=lastTab===tab,y=window.scrollY,open=[...document.querySelectorAll("#ed details")].map(x=>x.open);d0();lastTab=tab;if(same){const ds=[...document.querySelectorAll("#ed details")];if(ds.length==open.length)ds.forEach((x,i)=>{if(open[i])x.open=true});window.scrollTo(0,y)}}})();
;(()=>{const m=document.getElementById("tm");if(!m)return;document.addEventListener("click",e=>{if(m.open&&(!m.contains(e.target)||e.target.closest(".tmb button")))m.open=false});document.addEventListener("keydown",e=>{if(e.key=="Escape"&&m.open){m.open=false;m.querySelector("summary").focus()}})})();
