const $=i=>document.getElementById(i),e2=s=>String(s??"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const SH=CONTENT.shipments||[],STEPS=["Received","Departed Istanbul","In transit","Customs clearance","Arrived","Out for delivery","Delivered"];
$("tw").href="https://wa.me/"+waNum("freight")+"?text="+encodeURIComponent("Hello, I need help tracking my shipment.");
function show(q){q=q.trim().toLowerCase();const s=SH.find(x=>String(x.n).trim().toLowerCase()==q);
 if(!q){$("tr").innerHTML="";return}
 if(!s){$("tr").innerHTML=`<p><b>No shipment found for "${e2(q)}".</b> Check the number and try again.</p>`;return}
 const k=Math.max(0,STEPS.indexOf(s.status));
 const ev=(s.events||[]).map(l=>{const p=String(l).split("|");return p.length>1?[p[0].trim(),p.slice(1).join("|").trim()]:["",l]});
 $("tr").innerHTML=`<h2 style="margin:0 0 6px">${e2(s.n)}</h2><p><span class="tstat">${e2(s.status||"Received")}</span></p><div class="steps" aria-hidden="true">${STEPS.map((_,i)=>`<i class="${i<=k?"on":""}"></i>`).join("")}</div><p>${s.route?"<b>Route:</b> "+e2(s.route)+"<br>":""}${s.eta?"<b>Expected:</b> "+e2(s.eta)+"<br>":""}${s.note?e2(s.note):""}</p>${ev.length?`<ul class="tl">${ev.map(x=>`<li>${x[0]?`<time>${e2(x[0])}</time>`:""}${e2(x[1])}</li>`).join("")}</ul>`:""}`}
$("tf").onsubmit=e=>{e.preventDefault();show($("tn").value);history.replaceState(null,"","#"+encodeURIComponent($("tn").value.trim()))};
const h=decodeURIComponent(location.hash.slice(1));if(h){$("tn").value=h;show(h)}
