let GP=[];
// Swipeable photo gallery and full-screen viewer, shared by the shop and the hotels.

const gi=()=>{const t=$("gt");return t&&t.clientWidth?Math.round(t.scrollLeft/t.clientWidth):0};
function galTo(i){const t=$("gt");t.scrollTo({left:i*t.clientWidth,behavior:"smooth"})}
function gal(d){galTo(Math.max(0,Math.min(GP.length-1,gi()+d)))}
function gdot(){const i=gi(),c=$("gcn"),th=$("gth"),t=$("gt");if(c)c.textContent=(i+1)+" / "+(t?t.children.length:0);if(t)[...t.children].forEach((s,k)=>{if(k!=i)stopSlide(s)});document.querySelectorAll("#gd i").forEach((e,k)=>e.classList.toggle("on",k==i));document.querySelectorAll("#gth > *").forEach((e,k)=>{e.classList.toggle("on",k==i);if(k==i&&th)th.scrollTo({left:e.offsetLeft-(th.clientWidth-e.clientWidth)/2,behavior:"smooth"})})}
function vidInfo(u){u=String(u||"").trim();let m;
 if((m=u.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:.*&)?v=|shorts\/|embed\/|live\/))([\w-]{11})/)))return{k:"yt",id:m[1]};
 if((m=u.match(/vimeo\.com\/(?:video\/)?(\d+)/)))return{k:"vimeo",id:m[1]};
 if(/\.(mp4|webm|mov)(\?|$)/i.test(u))return{k:"mp4",u};return null}
function mediaItems(o){const ph=(o.imgs&&o.imgs.length?o.imgs:(o.img?[o.img]:[])).map(u=>({k:"img",u,th:thumbOf(o,u)}));return ph.concat((o.videos||[]).map(vidInfo).filter(Boolean))}
const vPoster=v=>v.k=="yt"?`https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`:"";
function galleryHTML(items,alt,empty){GP=items.filter(x=>x.k=="img").map(x=>x.u);let ii=-1;
 const slide=(x,n)=>{if(x.k=="img"){ii++;return `<img src="${esc(x.u)}" alt="${esc(alt)}, photo ${ii+1}" ${n?'loading="lazy" decoding="async" ':""}onclick="lightbox(${ii})">`}
  if(x.k=="mp4")return `<div class="vslide"><video controls playsinline preload="metadata" src="${esc(x.u)}"></video></div>`;
  return `<div class="vslide" data-k="${x.k}" data-id="${esc(x.id)}" onclick="playVid(this)">${x.k=="yt"?`<img src="${vPoster(x)}" alt="Video" loading="lazy">`:`<span class="vbg">Video</span>`}<span class="play">▶</span></div>`};
 const th=(x,i)=>x.k=="img"?`<img src="${esc(x.th)}" class="${i?"":"on"}" alt="" loading="lazy" onclick="galTo(${i})">`:`<span class="vth ${i?"":"on"}" onclick="galTo(${i})">▶</span>`;
 const n=items.length;
 return `<div class="gal"><div class="gtrack" id="gt" onscroll="gdot()">${n?items.map((x,i)=>slide(x,i)).join(""):empty}</div>${n>1?`<button class="gnav prev" onclick="gal(-1)" aria-label="Previous">‹</button><button class="gnav next" onclick="gal(1)" aria-label="Next">›</button>${n>8?`<div class="gcount" id="gcn">1 / ${n}</div>`:`<div class="gdots" id="gd">${items.map((_,i)=>`<i class="${i?"":"on"}"></i>`).join("")}</div>`}`:""}</div>${n>1?`<div class="gthumbs" id="gth">${items.map(th).join("")}</div>`:""}${n?`<p class="ghint">${n>1?"Swipe or use the arrows for more. ":""}${GP.length?"Tap a photo to enlarge it.":""}</p>`:""}`}
function stopSlide(s){const v=s.querySelector("video");if(v)v.pause();if(s.dataset.orig&&s.querySelector("iframe")){s.innerHTML=s.dataset.orig;delete s.dataset.orig}}
function playVid(s){if(s.querySelector("iframe"))return;s.dataset.orig=s.innerHTML;const src=s.dataset.k=="yt"?`https://www.youtube-nocookie.com/embed/${s.dataset.id}?autoplay=1&rel=0`:`https://player.vimeo.com/video/${s.dataset.id}?autoplay=1`;s.innerHTML=`<iframe src="${src}" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen loading="lazy"></iframe>`}
// ----- full-screen photo viewer -----
function lbi(){const t=$("lbt");return t&&t.clientWidth?Math.round(t.scrollLeft/t.clientWidth):0}
function lbCount(){$("lbc").textContent=GP.length>1?(lbi()+1)+" / "+GP.length:""}
function lbGo(d){const t=$("lbt"),i=Math.max(0,Math.min(GP.length-1,lbi()+d));t.scrollTo({left:i*t.clientWidth,behavior:"smooth"})}
function closeLb(){const l=$("lb");if(l)l.classList.remove("open")}
function lightbox(i){let lb=$("lb");if(!lb){document.body.insertAdjacentHTML("beforeend",'<div id="lb"><button class="x" aria-label="Close" onclick="closeLb()">×</button><span class="lbc" id="lbc"></span><button class="gnav prev" id="lbp" onclick="lbGo(-1)" aria-label="Previous photo">‹</button><button class="gnav next" id="lbn" onclick="lbGo(1)" aria-label="Next photo">›</button><div class="lbt" id="lbt" onscroll="lbCount()"></div></div>');lb=$("lb");lb.addEventListener("click",e=>{if(e.target.tagName=="DIV")closeLb()})}
 $("lbt").innerHTML=GP.map(u=>`<div><img src="${esc(u)}" alt=""></div>`).join("");$("lbp").hidden=$("lbn").hidden=GP.length<2;lb.classList.add("open");$("lbt").scrollLeft=i*$("lbt").clientWidth;lbCount()}
addEventListener("keydown",e=>{const l=$("lb");if(!l||!l.classList.contains("open"))return;if(e.key=="Escape"){e.stopImmediatePropagation();closeLb()}if(e.key=="ArrowRight")lbGo(1);if(e.key=="ArrowLeft")lbGo(-1)},true);
