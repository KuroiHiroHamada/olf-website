const TOURS=CONTENT.tours,DESTS=CONTENT.destinations||[];
const $=i=>document.getElementById(i),esc=s=>String(s??"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const pic=o=>o.img?`<img src="${esc(thumbOf(o,o.img))}" alt="${esc(o.n)}" loading="lazy" decoding="async">`:esc(o.e||"");
const dn=id=>(DESTS.find(d=>d.id==id)||{}).n||"";
// the "All" card shows the photo of the matching card on the Travel page
const allPic=pic({e:"🧭",...(CONTENT.travel||[]).find(x=>x.id=="tours"),n:"All tours"}).replace('src="img/1795125683004','style="object-position:50% 97%" $&');
const tile=(href,bg,icon,name,desc,n)=>`<a class="house" href="${href}"><div class="pic" style="background:${esc(bg)}">${icon}</div><div class="in"><h3 style="text-align:left;margin:0">${esc(name)}</h3><p style="margin-top:6px">${esc(desc||"")}</p><span class="tag">${n} tour${n==1?"":"s"}</span><p style="color:var(--blue);margin-top:6px">Browse →</p></div></a>`;
function route(){let h=decodeURIComponent(location.hash.slice(1)),one=null;if(h.startsWith("tour/")){one=TOURS.find(x=>x.id==h.slice(5));h=one?one.region||"all":""}const d=DESTS.find(x=>x.id==h);
 $("dests").hidden=!!h;$("catalog").hidden=!h;
 if(!h){$("crumbs").innerHTML='<a href="travel.html">Travel</a> › Tours';$("dests").innerHTML=DESTS.map(x=>tile("#"+encodeURIComponent(x.id),x.c,pic(x),x.n,x.d,TOURS.filter(t=>t.region==x.id).length)).join("")+tile("#all","#e3d9f7",allPic,"All tours","See every tour in one list",TOURS.length);return}
 const title=d?d.n:"All tours";$("crumbs").innerHTML=`<a href="travel.html">Travel</a> › <a href="#">Tours</a> › ${esc(title)}`;$("ct").textContent=title;$("cd").textContent=d?d.d||"":"Every tour we offer.";
 $("tours").innerHTML=TOURS.filter(t=>!d||t.region==d.id).map(t=>`<div class="house" onclick="tour('${t.id}')"><div class="pic" style="background:${esc(t.c)}">${pic(t)}</div><div class="in"><h3 style="text-align:left;margin:0">${itemLink("tour-"+t.id,t.n)}</h3><span class="tag">${esc(dn(t.region))}</span>${t.days?`<span class="tag">${esc(t.days)}</span>`:""}<p style="margin-top:8px">${esc(t.d)}</p>${t.price?`<p class="price">${esc(t.price)}</p>`:""}</div></div>`).join("")||`<div class="empty"><p><b>No tours listed here yet.</b></p><p>Tell us what you would like to see and we will arrange it.</p><button class="btn" type="button" onclick="requestTour()">${esc(INFO.reqBtn||"Request a tour")}</button></div>`;scrollTo(0,0);if(one)tour(one.id)}
const specTable=a=>(a||[]).length?`<h3 style="text-align:left;margin:14px 0 4px">Good to know</h3><table class="spec">${a.map(l=>{const i=l.indexOf(":");return i>0?`<tr><td>${esc(l.slice(0,i))}</td><td>${esc(l.slice(i+1).trim())}</td></tr>`:`<tr><td colspan="2">${esc(l)}</td></tr>`}).join("")}</table>`:"";
function tour(id){const t=TOURS.find(x=>x.id==id);
 document.getElementById("imc").innerHTML=`<div class="pwrap"><div>${galleryHTML(mediaItems(t),t.n,`<div class="gph" style="background:${esc(t.c)}">${esc(t.e||"")}</div>`)}${t.credit?`<p class="ghint">Photo: ${esc(t.credit)}</p>`:""}</div><div class="pinfo"><h2>${esc(t.n)}</h2><p>${esc(t.more||t.d)}</p>${t.days||t.price?`<p>${[t.days?`<b>${esc(t.days)}</b>`:"",t.price?`<span class="price">${esc(t.price)}</span>`:""].filter(Boolean).join(" · ")}</p>`:""}<ul>${(t.hl||[]).map(h=>`<li>${esc(h)}</li>`).join("")}</ul>${specTable(t.specs)}<a class="btn" href="book.html?s=travel&note=${encodeURIComponent("Tour enquiry: "+t.n)}">Enquire about this tour</a>${shareBtn("tour-"+t.id,t.n,"tours.html#tour/"+encodeURIComponent(t.id))}</div></div>`;
 im.querySelector(".imb").classList.add("big");im.classList.add("open")}

// ----- a guest asks for a place or tour that is not in the list -----
const INFO=CONTENT.tourInfo||{},today=()=>new Date().toISOString().slice(0,10);
const RT=INFO.reqTitle||"Can't find where you want to tour?",RX=INFO.reqText||"Tell us the place you have in mind and what you would like to do. We will check what is possible and come back to you with options and a price.";
$("req").innerHTML=`<div class="reqbar"><div><h3 style="margin:0">${esc(RT)}</h3><p style="margin-top:4px;color:var(--muted)">${esc(RX)}</p></div><button class="btn btn-accent" type="button" onclick="requestTour()">${esc(INFO.reqBtn||"Request a tour")}</button></div>`;
function requestTour(){const b=im.querySelector(".imb");b.classList.remove("big");
 document.getElementById("imc").innerHTML=`<h2>${esc(RT)}</h2><p>${esc(RX)}</p>
 <form class="hform" onsubmit="sendTourRequest(event)"><input name="place" placeholder="Place or region you want to visit" list="tdl" required><datalist id="tdl">${DESTS.map(d=>`<option value="${esc(d.n)}">`).join("")}</datalist>
 <input name="idea" placeholder="What would you like to do or see? (optional)">
 <label>Travel from (optional)<input name="cin" type="date" min="${today()}" onchange="this.form.cout.min=this.value"></label><label>Travel to (optional)<input name="cout" type="date" min="${today()}"></label>
 <label>Travelers<input name="people" type="number" min="1" value="2"></label><label>Number of days (optional)<input name="days" type="number" min="1"></label>
 <input name="budget" placeholder="Budget per person, for example 500 USD (optional)">
 <input name="name" placeholder="Your name" required><input name="phone" placeholder="Phone / WhatsApp" required>
 <textarea name="note" rows="2" placeholder="Anything else we should know?"></textarea><button class="btn" style="width:100%">Send request on WhatsApp</button></form>`;
 im.classList.add("open")}
function sendTourRequest(e){e.preventDefault();const v=Object.fromEntries(new FormData(e.target)),n=v.cin&&v.cout?Math.round((new Date(v.cout)-new Date(v.cin))/864e5):0;
 if(v.cin&&v.cout&&n<0)return formErr(e.target,"The end date must not be before the start date. Please choose a later end date.");
 const msg=`Tour request (not in our list)\nPlace: ${v.place}\nWould like to: ${v.idea||"-"}\nDates: ${v.cin?v.cin+" to "+(v.cout||"?"):"not decided"}\nTravelers: ${v.people}, days: ${v.days||"-"}\nBudget per person: ${v.budget||"-"}\nName: ${v.name}\nPhone: ${v.phone}\nNotes: ${v.note||"-"}`;
 sendWA(msg,"tours")}

addEventListener("hashchange",route);route();
