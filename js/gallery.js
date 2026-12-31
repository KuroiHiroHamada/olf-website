let GP=[];const gq=i=>document.getElementById(i),ge=s=>String(s??"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
// Swipeable photo gallery and full-screen viewer, shared by the shop and the hotels.

const gi=()=>{const t=gq("gt");return t&&t.clientWidth?Math.round(t.scrollLeft/t.clientWidth):0};
function galTo(i){const t=gq("gt");t.scrollTo({left:i*t.clientWidth,behavior:"smooth"})}
function gal(d){galTo(Math.max(0,Math.min(GP.length-1,gi()+d)))}
function gdot(){const i=gi(),c=gq("gcn"),th=gq("gth"),t=gq("gt");if(c)c.textContent=(i+1)+" / "+(t?t.children.length:0);if(t)[...t.children].forEach((s,k)=>{if(k!=i)stopSlide(s)});document.querySelectorAll("#gd i").forEach((e,k)=>e.classList.toggle("on",k==i));document.querySelectorAll("#gth > *").forEach((e,k)=>{e.classList.toggle("on",k==i);if(k==i&&th)th.scrollTo({left:e.offsetLeft-(th.clientWidth-e.clientWidth)/2,behavior:"smooth"})})}
function vidInfo(u){u=String(u||"").trim();let m;
 if((m=u.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:.*&)?v=|shorts\/|embed\/|live\/))([\w-]{11})/)))return{k:"yt",id:m[1]};
 if((m=u.match(/vimeo\.com\/(?:video\/)?(\d+)/)))return{k:"vimeo",id:m[1]};
 if(/\.(mp4|webm|mov)(\?|$)/i.test(u))return{k:"mp4",u};return null}
function mediaItems(o){const ph=(o.imgs&&o.imgs.length?o.imgs:(o.img?[o.img]:[])).map(u=>({k:"img",u,th:thumbOf(o,u)}));return ph.concat((o.videos||[]).map(vidInfo).filter(Boolean))}
const vPoster=v=>v.k=="yt"?`https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`:"";
function galleryHTML(items,alt,empty){GP=items.filter(x=>x.k=="img").map(x=>x.u);let ii=-1;
 const slide=(x,n)=>{if(x.k=="img"){ii++;return `<img src="${ge(x.u)}" alt="${ge(alt)}, photo ${ii+1}" ${n?'loading="lazy" decoding="async" ':""}onclick="lightbox(${ii})">`}
  if(x.k=="mp4")return `<div class="vslide"><video controls playsinline preload="metadata" src="${ge(x.u)}"></video></div>`;
  return `<div class="vslide" data-k="${x.k}" data-id="${ge(x.id)}" onclick="playVid(this)">${x.k=="yt"?`<img src="${vPoster(x)}" alt="Video" loading="lazy">`:`<span class="vbg">Video</span>`}<span class="play">▶</span></div>`};
 const th=(x,i)=>x.k=="img"?`<img src="${ge(x.th)}" class="${i?"":"on"}" alt="" loading="lazy" onclick="galTo(${i})">`:`<span class="vth ${i?"":"on"}" onclick="galTo(${i})">▶</span>`;
 const n=items.length;
 return `<div class="gal"><div class="gtrack" id="gt" onscroll="gdot()">${n?items.map((x,i)=>slide(x,i)).join(""):empty}</div>${n>1?`<button class="gnav prev" onclick="gal(-1)" aria-label="Previous">‹</button><button class="gnav next" onclick="gal(1)" aria-label="Next">›</button>${n>8?`<div class="gcount" id="gcn">1 / ${n}</div>`:`<div class="gdots" id="gd">${items.map((_,i)=>`<i class="${i?"":"on"}"></i>`).join("")}</div>`}`:""}</div>${n>1?`<div class="gthumbs" id="gth">${items.map(th).join("")}</div>`:""}${n?`<p class="ghint">${n>1?"Swipe or use the arrows for more. ":""}${GP.length?"Tap a photo to enlarge it.":""}</p>`:""}`}
function stopSlide(s){const v=s.querySelector("video");if(v)v.pause();if(s.dataset.orig&&s.querySelector("iframe")){s.innerHTML=s.dataset.orig;delete s.dataset.orig}}
function playVid(s){if(s.querySelector("iframe"))return;s.dataset.orig=s.innerHTML;const src=s.dataset.k=="yt"?`https://www.youtube-nocookie.com/embed/${s.dataset.id}?autoplay=1&rel=0`:`https://player.vimeo.com/video/${s.dataset.id}?autoplay=1`;s.innerHTML=`<iframe src="${src}" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen loading="lazy"></iframe>`}
// ----- full-screen photo viewer -----
function lbi(){const t=gq("lbt");return t&&t.clientWidth?Math.round(t.scrollLeft/t.clientWidth):0}
function lbCount(){gq("lbc").textContent=LBP.length>1?(lbi()+1)+" / "+LBP.length:""}
function lbGo(d){gq("lbt").querySelectorAll(".z").forEach(d=>{d.classList.remove("z");d.firstChild.style.width=""});gq("lb").classList.remove("zm");const t=gq("lbt"),i=Math.max(0,Math.min(LBP.length-1,lbi()+d));t.scrollTo({left:i*t.clientWidth,behavior:"smooth"})}
let LBP=[],LBF=null;
function closeLb(){const l=gq("lb");if(l&&l.classList.contains("open")){l.classList.remove("open");if(LBF&&LBF.isConnected)LBF.focus({preventScroll:true})}}
// lightbox(2) opens a photo of the gallery on screen; lightbox(0,[...],"credit") opens any list of photos
function lightbox(i,list,cap){let lb=gq("lb");LBP=list||GP;LBF=document.activeElement;if(!lb){document.body.insertAdjacentHTML("beforeend",'<div id="lb" role="dialog" aria-modal="true" aria-label="Photo"><button class="x" aria-label="Close" onclick="closeLb()">×</button><span class="lbc" id="lbc"></span><button class="gnav prev" id="lbp" onclick="lbGo(-1)" aria-label="Previous photo">‹</button><button class="gnav next" id="lbn" onclick="lbGo(1)" aria-label="Next photo">›</button><div class="lbt" id="lbt" onscroll="lbCount()"></div><p class="lbcap" id="lbcap"></p></div>');lb=gq("lb");lb.addEventListener("click",e=>{if(e.target.tagName=="IMG")lbZoom(e);else if(e.target.tagName=="DIV")closeLb()})}
 gq("lbt").innerHTML=LBP.map(u=>`<div><img src="${ge(u)}" alt=""></div>`).join("");gq("lbcap").textContent=(cap?cap+" · ":"")+"Tap the photo to zoom";gq("lbp").hidden=gq("lbn").hidden=LBP.length<2;lb.classList.remove("zm");lb.classList.add("open");gq("lbt").scrollLeft=i*gq("lbt").clientWidth;lbCount();lb.querySelector(".x").focus({preventScroll:true})}
// tap to zoom in on that spot, tap again to go back
function lbZoom(e){const g=e.target,d=g.parentElement,b=g.getBoundingClientRect(),fx=(e.clientX-b.left)/b.width,fy=(e.clientY-b.top)/b.height,on=!d.classList.contains("z");d.classList.toggle("z",on);gq("lb").classList.toggle("zm",on);if(on){g.style.width=Math.round(b.width*2.5)+"px";d.scrollLeft=fx*b.width*2.5-d.clientWidth/2;d.scrollTop=fy*b.height*2.5-d.clientHeight/2}else g.style.width=""}
// a drawn floor plan as a picture, so it can open full screen too
function svgPic(s){const c=s.cloneNode(true),v=s.viewBox.baseVal;c.setAttribute("xmlns","http://www.w3.org/2000/svg");c.setAttribute("width",v.width*2);c.setAttribute("height",v.height*2);c.setAttribute("font-family","sans-serif");c.setAttribute("style","background:#fff");return"data:image/svg+xml;charset=utf-8,"+encodeURIComponent(new XMLSerializer().serializeToString(c))}
// single pictures in the pop-ups, and drawn floor plans, open full screen when tapped
addEventListener("click",e=>{const t=e.target;if(!t.closest||t.closest("#lb"))return;const s=t.closest(".fplan svg,.ipl svg");if(s){const a=[...s.closest(".fplan,.ipl").querySelectorAll("svg")];return lightbox(a.indexOf(s),a.map(svgPic))}if(t.matches("#imc img.mimg,#imc .cmpt img"))lightbox(0,[t.currentSrc||t.src])});
addEventListener("keydown",e=>{const l=gq("lb");if(!l||!l.classList.contains("open"))return;if(e.key=="Escape"){e.stopImmediatePropagation();closeLb()}if(e.key=="ArrowRight")lbGo(1);if(e.key=="ArrowLeft")lbGo(-1)},true);
