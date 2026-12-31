const HOUSES=CONTENT.houses,FH=2.8,WH=2.7,T=.12,$=i=>document.getElementById(i);
const DEF=[[["l",0,0,5,4],["h",5,0,1.5,7.5],["k",6.5,0,3,3.5],["t",6.5,3.5,3,1.5],["b",0,4,5,3.5],["b",6.5,5,3,2.5]]];
const pl=h=>h.plan&&h.plan.length?h.plan:DEF;
const NAMES={l:"Living room",k:"Kitchen",b:"Bedroom",t:"Bathroom",h:"Hall",s:"Stairs",o:"Terrace",n:"Balcony"};
$("houses").innerHTML=HOUSES.map((h,i)=>`<div class="house" onclick="openHouse(${i})"><div class="pic" style="background:${h.c}">${h.img?`<img src="${h.img}" alt="">`:h.e}</div><div class="in"><h3 style="text-align:left;margin:0">${itemLink("house-"+hSlug(h.n),h.n)}</h3><span class="tag">${h.size||""}</span>${h.type?`<span class="tag">${h.type}</span>`:""}<span class="tag">${pl(h).length} floor${pl(h).length>1?"s":""}</span>${hPrice(h)?`<p style="margin-top:8px">${hPrice(h)}</p>`:""}<p style="color:var(--blue);margin-top:6px">Click to explore in 3D →</p><button class="btn pbtn" onclick="event.stopPropagation();showPlan(${i})">📐 Floor plan</button><a class="btn pbtn fpl" hidden data-key="house-${hSlug(h.n)}" href="p/house-${hSlug(h.n)}.html" onclick="event.stopPropagation()">See full page</a><label class="cmpl" onclick="event.stopPropagation()"><input type="checkbox" aria-label="Compare ${h.n}" onchange="pickCmp(${i},this)"> Compare</label></div></div>`).join("");shLoad().then(fpShow);
let R,S,C,G,HL,DL,PL,M=null,Q={},COL=[],ST=[],H0,ctr={x:0,z:0},topH=3,mode="out",fl=0,cur=0,P={x:0,z:0},py=0,cy=0,ry=0,rx=0,az=.7,oe=.3,dist=16,fov=75,drag=0,mv={f:0,s:0,t:0};
const TRIM="#f6f6f2",GY=-.35;
// only a real price is shown
function hPrice(h){return/\d/.test(h.price||"")?h.price:""}
const inr=(r,x,z)=>x>r[1]&&x<r[1]+r[3]&&z>r[2]&&z<r[2]+r[4],isO=r=>r[0]=="o"||r[0]=="n",cond=(rs,x,z)=>rs.some(r=>!isO(r)&&inr(r,x,z));

// ---- roofs, one line per catalogue house. b: size check, so an edited plan falls back to the automatic roof.
// open: no wall between two halls, two living areas or two terraces that touch  w: lean-to round a corner [x0,z0,x1,z1,house corner x,z]  y: bay windows [centre along the wall,wall line,width,depth,"e" for an east wall]
// a: steep roof with rooms in it (see attic)  e: roof strips without posts  c: extra posts [x,z,height]  n: windows set by hand [floor,direction,wall line,[[centre,width,from,to,low]]]
// g: gables [x,z,width,depth,ridge axis,slope]  l: lean-to roofs [x,z,w,d,low side,low height,high height]  p: porches [x,z,w,d,low side]
const RF={
 "RH 107":{b:[7.63,8.96,1],g:[[0,0,7.63,8.98,"x"],[0,4.49,3.81,4.49,"z"]]},
 "RH 108":{b:[9.51,7.73,1],g:[[1.5,0,8.01,7.73,"x"],[0,0,3,3.91,"x"],[4.44,5,1.88,3.93,"z"]]},
 "RH 109":{b:[11.39,7.05,1],g:[[0,0,11.39,5.6,"x"],[0,2.8,5.07,4.25,"z"],[7.58,2.8,3.81,4.25,"z"]]},
 "RH 110":{b:[8.88,7.73,1],g:[[0,0,8.88,7.73,"x"],[3.81,3.87,5.07,5.11,"z"]]},
 "RH 200":{b:[6.38,6.48,2],g:[[0,0,6.38,6.48,"x"],[2.56,3.24,3.82,3.24,"z"]]},
 "RH 201":{b:[6.38,7.68,2],g:[[0,0,6.38,7.68,"x"],[3.24,3.84,3.14,3.84,"z"]]},
 "RH 125":{b:[13.9,7.1,1],g:[[0,0,13.9,5.8,"x"],[0,2.9,3.19,4.2,"z"],[10.2,2.9,3.7,4.2,"z"]],y:[[1.6,7.1,2.1,.59],[12.05,7.1,2.3,.59]],n:[[0,"h",7.1,[[1.6,1.7,.35,2.12,1],[12.05,1.7,.35,2.12,1]]]]},
 "RH 126":{b:[9.61,9.52,1],open:1,g:[[0,0,8.93,9.52,"z"],[3.24,5,5.69,6.39,"z"],[4.46,3.8,5.15,4.45,"x"]],y:[[6.02,9.61,2.5,.59,"e"]]},
 "RH 202":{b:[7.63,6.47,2],open:1,trim:"#c8a678",g:[[0,0,7.63,6.47,"x"],[3.82,3.23,3.81,3.24,"z"]],e:[[0,5.2,1.35,1.9,"s",2.32,2.62],[1.35,6.47,2.47,.63,"s",2.32,2.42]],c:[[.07,7.03,2.32],[3.75,7.03,2.32]]},
 "RH 203":{b:[6.3,7.72,2],g:[],a:{x:[0,5.1],z:[0,7.72],e:4.35,s:.95,d:[["w",0,1.28,2.58],["w",0,4.85,6.15],["e",5.1,2.7,5.2,6.3]],f:[[0,-1,0,5.1],[7.72,1,0,5.1]]},l:[[5.1,5.2,1.2,2.52,"e",2.85,3.4]],p:[[0,7.72,6.3,1.89,"s"]],n:[[1,"v",0,[[1.93,1,.85,2.12],[5.5,1,.85,2.12]]],[1,"v",5.1,[]],[1,"v",6.3,[[3.95,.9,.9,2.12]]],[1,"h",0,[[1.5,1,.85,2.05],[3.82,.6,1.35,2.05]]],[1,"h",7.72,[[2.55,3.4,.85,2.1]]]]},
 "RH 204":{b:[7.62,7.1,2],g:[[0,0,7.62,7.1,"x"],[0,3.55,3.86,3.55,"z"]]},
 "RH 132":{b:[14.53,8.94,1],open:1,g:[[0,0,14.53,6.48,"x"],[0,3,6,5.94,"z"],[8.2,3,6.33,5.94,"z"]],c:[[5.93,8.87]]},
 "RH 209":{b:[8.88,7.73,2],open:1,g:[[1.25,0,7.63,7.73,"x"]],p:[[1.25,7.73,7.63,1.25,"s"],[0,2.61,1.25,1.26,"w"]]},
 "RH 210":{b:[7.73,9.39,2],open:1,g:[],a:{x:[0,7.73],z:[0,10.77],e:2.95,s:1,d:[["w",1.26,1.75,3.25],["w",1.26,6.35,7.85],["e",7.73,2.4,5.07,7.73]],f:[[0,-1,1.26,6.47],[9.39,1,1.26,6.26]],k:10.77,c:[[1.26,1.58,0,9.39],[6.15,6.47,0,2.4],[6.15,6.47,5.07,9.39]]},n:[[1,"v",1.26,[[2.5,.95,1.2,2.4],[7.1,.95,1.2,2.4]]],[1,"v",6.26,[]],[1,"v",6.47,[]],[1,"v",7.73,[[3.73,.9,1.1,2.2]]],[1,"h",9.39,[[2.75,.75,.85,2.1],[4.98,.75,.85,2.1]]]]},
 "RH 212":{b:[7.73,7.64,2],g:[[0,0,7.73,7.64,"x"],[3.76,3.82,3.97,6.34,"z"]],p:[[0,7.64,3.76,2.52,"s"]]},
 "RH 213":{b:[7.63,8.93,2],g:[[0,0,7.63,8.93,"x"],[3,4.47,4.63,5.72,"z"]]},
 "RH 106":{b:[7.63,7.76,1],open:1,g:[[0,0,7.63,7.76,"z"],[3.82,5,3.81,3.36,"z"]]},
 "RH 123":{b:[10.14,8.98,1],open:1,g:[[0,0,10.14,8.98,"x"],[3.45,4.49,3.23,5.74,"z"]]},
 "RH 124":{b:[10.13,8.93,1],open:1,g:[[1.25,0,8.88,7.7,"z"],[1.25,4,5.07,4.93,"z"]],p:[[0,3.2,1.25,2.47,"w"]],w:[[6.32,5.12,12.13,9.6,10.13,7.7]],y:[[3.78,8.93,2.4,.59]]},
 "RH 133":{b:[13.9,8.98,1],open:1,g:[[0,0,13.9,8.98,"x"],[0,4.49,5.13,4.49,"z"]]},
 "RH 134":{b:[14.53,9.61,1],open:1,g:[[0,0,14.53,9.61,"x"],[0,4.8,3.86,4.81,"z"],[10.72,4.8,3.81,4.81,"z"]]}};
const bbox=rs=>{let a=[1e9,1e9,-1e9,-1e9];rs.forEach(r=>{a=[Math.min(a[0],r[1]),Math.min(a[1],r[2]),Math.max(a[2],r[1]+r[3]),Math.max(a[3],r[2]+r[4])]});return a};
function roofOf(h,p){const all=bbox([].concat(...p).filter(r=>!isO(r))),s=RF[h.n];
 if(s){const w=all[2],d=all[3];if(p.length==s.b[2]&&Math.abs(w-s.b[0])<.12&&Math.abs(d-s.b[1])<.12)return{g:s.g,l:s.l||[],p:s.p||[],w:s.w||[],y:s.y||[],open:s.open,a:s.a,e:s.e||[],c:s.c||[],n:s.n||[],trim:s.trim||TRIM}}
 const top=bbox(p[p.length-1].filter(r=>!isO(r))),w=top[2]-top[0],d=top[3]-top[1],o={g:[[top[0],top[1],w,d,w>=d?"x":"z"]],l:[],p:[],trim:TRIM};
 const side=(r,b)=>r[2]+r[4]/2>b[3]-.3?"s":r[1]+r[3]/2>b[2]-.3?"e":r[1]+r[3]/2<b[0]+.3?"w":r[2]+r[4]/2<b[1]+.3?"n":null;
 p[0].filter(r=>r[0]=="o").forEach(r=>{const k=side(r,top);if(k&&!(p[1]||[]).some(q=>q[0]=="n"&&inr(q,r[1]+r[3]/2,r[2]+r[4]/2)))o.p.push([r[1],r[2],r[3],r[4],k])});
 return o}

// ---- shapes are collected per material and joined, so a whole house is only a few draw calls
const K=k=>Q[k]||(Q[k]={p:[],n:[],u:[],c:[]}),COLS={},rgb=c=>COLS[c]||(COLS[c]=new THREE.Color(c));
function tri(k,a,b,c,ua,ub,uc,n,col){const q=K(k),o=rgb(col||"#ffffff");[[a,ua],[b,ub],[c,uc]].forEach(([v,u])=>{q.p.push(v[0],v[1],v[2]);q.n.push(n[0],n[1],n[2]);q.u.push(u[0],u[1]);q.c.push(o.r,o.g,o.b)})}
function quad(k,a,b,c,d,uv,cen,col){const e=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],f=[d[0]-a[0],d[1]-a[1],d[2]-a[2]];let n=[e[1]*f[2]-e[2]*f[1],e[2]*f[0]-e[0]*f[2],e[0]*f[1]-e[1]*f[0]];const l=Math.hypot(...n);if(l<1e-9)return;n=n.map(v=>v/l);
 const m=[0,1,2].map(i=>(a[i]+b[i]+c[i]+d[i])/4-cen[i]),out=n[0]*m[0]+n[1]*m[1]+n[2]*m[2]>=0;
 const wu=v=>Math.abs(n[1])>.7?[v[0],v[2]]:Math.abs(n[0])>Math.abs(n[2])?[v[2],v[1]]:[v[0],v[1]],w=uv||[wu(a),wu(b),wu(c),wu(d)];
 if(out){tri(k,a,b,c,w[0],w[1],w[2],n,col);tri(k,a,c,d,w[0],w[2],w[3],n,col)}else{n=n.map(v=>-v);tri(k,a,c,b,w[0],w[2],w[1],n,col);tri(k,a,d,c,w[0],w[3],w[2],n,col)}}
// k: one material, or [-x,+x,-z,+z,bottom,top]
function cube(x0,x1,y0,y1,z0,z1,k,col){const c=[(x0+x1)/2,(y0+y1)/2,(z0+z1)/2],m=Array.isArray(k)?k:[k,k,k,k,k,k];
 quad(m[0],[x0,y0,z0],[x0,y0,z1],[x0,y1,z1],[x0,y1,z0],0,c,col);quad(m[1],[x1,y0,z0],[x1,y0,z1],[x1,y1,z1],[x1,y1,z0],0,c,col);
 quad(m[2],[x0,y0,z0],[x1,y0,z0],[x1,y1,z0],[x0,y1,z0],0,c,col);quad(m[3],[x0,y0,z1],[x1,y0,z1],[x1,y1,z1],[x0,y1,z1],0,c,col);
 quad(m[4],[x0,y0,z0],[x1,y0,z0],[x1,y0,z1],[x0,y0,z1],0,c,col);quad(m[5],[x0,y1,z0],[x1,y1,z0],[x1,y1,z1],[x0,y1,z1],0,c,col)}
const box=(w,h,d,x,y,z,c,k)=>cube(x-w/2,x+w/2,y,y+h,z-d/2,z+d/2,k||"paint",c);
function beam(a,b,t,c){const d=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],l=Math.hypot(...d),h=Math.hypot(d[0],d[2]),s=h<1e-6?[t/2,0,0]:[-d[2]/h*t/2,0,d[0]/h*t/2],v=h<1e-6?[0,0,t/2]:[-d[0]*d[1]/h/l*t/2,h/l*t/2,-d[2]*d[1]/h/l*t/2];
 const at=(p,i,j)=>[0,1,2].map(k=>p[k]+s[k]*i+v[k]*j),A=[at(a,-1,-1),at(a,1,-1),at(a,1,1),at(a,-1,1)],B=[at(b,-1,-1),at(b,1,-1),at(b,1,1),at(b,-1,1)],cen=[0,1,2].map(k=>(a[k]+b[k])/2);
 quad("paint",A[0],A[1],A[2],A[3],0,cen,c);quad("paint",B[0],B[1],B[2],B[3],0,cen,c);for(let i=0;i<4;i++){const j=(i+1)%4;quad("paint",A[i],B[i],B[j],A[j],0,cen,c)}}
// a sloping roof sheet: e0,e1 along the low edge, r0,r1 along the high edge
function sheet(e0,e1,r0,r1,t,trim){const dn=p=>[p[0],p[1]-t,p[2]],cen=[0,1,2].map(k=>(e0[k]+e1[k]+r0[k]+r1[k])/4-(k==1?t/2:0)),L=Math.hypot(e1[0]-e0[0],e1[2]-e0[2]),V=Math.hypot(r0[0]-e0[0],r0[1]-e0[1],r0[2]-e0[2]),ax=Math.abs(e1[0]-e0[0])>.01?0:2,u=p=>p[ax];
 quad("roof",e0,e1,r1,r0,[[u(e0),0],[u(e1),0],[u(r1),V],[u(r0),V]],cen);quad("paint",dn(e0),dn(e1),dn(r1),dn(r0),0,cen,trim);
 [[e0,e1],[e1,r1],[r1,r0],[r0,e0]].forEach(([a,b])=>quad("paint",a,b,dn(b),dn(a),0,cen,trim))}
function gable([x,z,w,d,ax,sl=.27],y,main){const og=.32,t=.13,X=ax=="x",half=(X?d:w)/2,H=sl*half,hi=y+H+t,b0=X?x:z,b1=X?x+w:z+d,on=(v,m0,m1)=>main&&(Math.abs(v-m0)<.12||Math.abs(v-m1)<.12)?.36:0,g0=main?on(b0,X?main[0]:main[1],X?main[0]+main[2]:main[1]+main[3]):0,g1=main?on(b1,X?main[0]:main[1],X?main[0]+main[2]:main[1]+main[3]):0,cr=main&&main[4]!=ax,s0=X?z:x,s1=X?z+d:x+w,m0=main&&(X?main[1]:main[0]),m1=main&&m0+(X?main[3]:main[2]),oh0=cr&&Math.abs(s0-m0)<.12?-.02:.38,oh1=cr&&Math.abs(s1-m1)<.12?-.02:.38,t0=b0-g0,t1=b1+g1,a0=t0-(g0?.2:og),a1=t1+(g1?.2:og),c0=X?z:x,mid=c0+half,pt=(a,c,v)=>X?[a,v,c]:[c,v,a];
 sheet(pt(a0,c0-oh0,y-oh0*sl+t),pt(a1,c0-oh0,y-oh0*sl+t),pt(a0,mid,hi),pt(a1,mid,hi),t,TRIM);sheet(pt(a0,c0+2*half+oh1,y-oh1*sl+t),pt(a1,c0+2*half+oh1,y-oh1*sl+t),pt(a0,mid,hi),pt(a1,mid,hi),t,TRIM);
 beam(pt(a0,mid,hi+.01),pt(a1,mid,hi+.01),.12,H0.roof||"#c0272d");
 [[t0,-1,g0],[t1,1,g1]].forEach(([a,s,g])=>{const n=X?[s,0,0]:[0,0,s];if(g){const q=pt(a-s*.03,mid,0);box(X?.06:2*half,.13,X?2*half:.06,q[0],y-.12,q[2],TRIM)}const A=pt(a,c0,y),B=pt(a,c0+2*half,y),T=pt(a,mid,y+H),uv=p=>[X?p[2]:p[0],p[1]-y],fw=(X?s>0:s<0)?[B,A,T]:[A,B,T];tri("gab",fw[0],fw[1],fw[2],uv(fw[0]),uv(fw[1]),uv(fw[2]),n)});
 box(X?w:w,.04,X?d:d,x+w/2,y-.03,z+d/2,TRIM)}
function lean([x,z,w,d,k,lo,hi],closed){const o=.25,t=.09,ns=k=="n"||k=="s",a0=(ns?x:z)-o,a1=(ns?x+w:z+d)+o,s=(hi-lo)/(ns?d:w),low=k=="s"?z+d:k=="n"?z:k=="e"?x+w:x,high=k=="s"?z:k=="n"?z+d:k=="e"?x:x+w,g=k=="s"||k=="e"?1:-1,pt=(a,c,v)=>ns?[a,v,c]:[c,v,a];
 sheet(pt(a0,low+g*o,lo-s*o+t),pt(a1,low+g*o,lo-s*o+t),pt(a0,high,hi+t),pt(a1,high,hi+t),t,TRIM);
 if(closed)[[a0+o,-1],[a1-o,1]].forEach(([a,q])=>{const A=pt(a,low,FH),B=pt(a,high,FH),T=pt(a,high,hi),U=pt(a,low,Math.max(FH,lo));quad("gab",A,B,T,U,0,pt(a-q,(low+high)/2,FH))})}

// lean-to roof that turns the corner of the house (south and east sides), with its posts
function wrap([x0,z0,x1,z1,wx,wz],lo=2.32,hi=2.72){const o=.25,t=.09,ss=(hi-lo)/(z1-wz),se=(hi-lo)/(x1-wx),X=x1+o,Z=z1+o,ls=lo-ss*o+t,le=lo-se*o+t,c=(ls+le)/2,h=hi+t;
 sheet([x0,c,Z],[X,c,Z],[x0,h,wz],[wx,h,wz],t,TRIM);sheet([X,c,z0-o],[X,c,Z],[wx,h,z0-o],[wx,h,wz],t,TRIM);beam([X,c+.01,Z],[wx,h+.01,wz],.1,H0.roof||"#c0272d");
 const q=.07;[[x0+q,z1-q],[(x0+x1)/2,z1-q],[x1-q,z1-q],[x1-q,z0+q]].forEach(([x,z])=>box(2*q,lo,2*q,x,0,z,TRIM));box(x1-x0,.14,.1,(x0+x1)/2,lo-.12,z1-q,TRIM);box(.1,.14,z1-z0,x1-q,lo-.12,(z0+z1)/2,TRIM)}
// bay window on a south wall: three glazed sides under a small roof
function bay([c0,w0,w,d,E]){const a=w/2,b=w*.27,F=T/2,Z=(u,o,y)=>E?[w0+o,y,c0+u]:[c0+u,y,w0+o],P=[[-a,F],[-b,d],[b,d],[a,F]],lp=(p,q,k)=>[p[0]+(q[0]-p[0])*k,p[1]+(q[1]-p[1])*k],cen=Z(0,0,1.3),V=(p,y)=>Z(p[0],p[1],y);
 const pan=(p,q,y0,y1,k,c)=>quad(k,V(p,y0),V(q,y0),V(q,y1),V(p,y1),0,cen,c),v=(p,y0,y1,t)=>beam(V(p,y0),V(p,y1),t,TRIM),hz=(p,q,y,t)=>beam(V(p,y),V(q,y),t,TRIM);
 for(let i=0;i<3;i++){const p=P[i],q=P[i+1];pan(p,q,GY,0,"brick");pan(p,q,0,.3,"ext");pan(p,q,2.12,2.36,"ext");pan(p,q,.3,2.12,"glass");hz(p,q,.3,.09);hz(p,q,2.12,.09);hz(p,q,2.36,.14);if(i==1)v(lp(p,q,.5),.3,2.12,.07)}
 P.forEach(p=>v(p,0,2.36,.1));const R0=P.map(p=>Z(p[0]*1.12,p[1]+(p[1]>.2?.14:0),2.4)),A=Z(0,F,2.74),low=[cen[0],0,cen[2]];
 for(let i=0;i<3;i++){const p=R0[i],q=R0[i+1],L=Math.hypot(q[0]-p[0],q[2]-p[2]);quad("roof",p,q,A,A,[[0,0],[L,0],[L/2,1],[L/2,1]],low)}}
// steep roof with rooms inside. x,z: edges, e: height at the eaves, s: slope, d: dormers [side,wall line,z from,z to,outer wall of a projecting part],
// f: end walls [z,facing,wall from,wall to], k: front line of the roof when it hangs over a balcony, c: where you cannot stand upright
const attic={
 y:(A,x)=>A.e+A.s*Math.max(0,Math.min(x-A.x[0],A.x[1]-x)),
 // cut away everything of the rooms that would stick out through the roof
 clip(A){const hi=(5.6-A.e)/A.s,Zn=A.d.map(d=>d[0]=="w"?[Math.min(d[1],A.x[0])-.2,A.x[0]+hi+.1,d[2]-.08,d[3]+.08]:[A.x[1]-hi-.1,(d[4]||d[1])+.3,d[2]-.08,d[3]+.08]),
  xs=[...new Set(Zn.flatMap(q=>[q[0],q[1]]))],zs=[...new Set(Zn.flatMap(q=>[q[2],q[3]]))],M0=(A.x[0]+A.x[1])/2;
  const cut=(poly,f)=>{const o=[];poly.forEach((p,i)=>{const q=poly[(i+1)%poly.length],a=f(p),b=f(q);if(a>=0)o.push(p);if((a>=0)!=(b>=0)){const t=a/(a-b);o.push(p.map((v,k)=>v+(q[k]-v)*t))}});return o};
  for(const k in Q){const q=Q[k],N={p:[],n:[],u:[],c:[]};for(let i=0;i<q.p.length/9;i++){let pc=[[0,1,2].map(j=>{const m=i*3+j;return[q.p[m*3],q.p[m*3+1],q.p[m*3+2],q.u[m*2],q.u[m*2+1]]})];const nn=q.n.slice(i*9,i*9+3),cc=q.c.slice(i*9,i*9+3);
    if(pc[0].some(v=>v[1]>A.e-.05)){[[0,[...xs,M0]],[2,zs]].forEach(([ax,L])=>L.forEach(v=>{pc=pc.flatMap(p=>{const a=Math.min(...p.map(t=>t[ax])),b=Math.max(...p.map(t=>t[ax]));return a<v-1e-6&&b>v+1e-6?[cut(p,t=>t[ax]-v),cut(p,t=>v-t[ax])]:[p]})}));
     pc=pc.map(p=>{const cx=p.reduce((s,t)=>s+t[0],0)/p.length,cz=p.reduce((s,t)=>s+t[2],0)/p.length;if(Zn.some(z=>cx>z[0]&&cx<z[1]&&cz>z[2]&&cz<z[3]))return p;return cut(p,t=>A.e+.02+A.s*Math.max(-.01,cx<M0?t[0]-A.x[0]:A.x[1]-t[0])-t[1])})}
    pc.forEach(p=>{for(let j=1;j<p.length-1;j++)[p[0],p[j],p[j+1]].forEach(t=>{N.p.push(t[0],t[1],t[2]);N.n.push(...nn);N.u.push(t[3],t[4]);N.c.push(...cc)})})}Q[k]=N}},
 draw(A){const[x0,x1]=A.x,[z0,z1]=A.z,M0=(x0+x1)/2,H=(x1-x0)/2,hi=(5.6-A.e)/A.s,t=.13,o=.36,og=.34,top=A.e+H*A.s,yy=d=>A.e+A.s*d+t;
  ["w","e"].forEach(sd=>{const X=d=>sd=="w"?x0+d:x1-d,D=A.d.filter(d=>d[0]==sd).sort((a,b)=>a[2]-b[2]),sh=(a,b,d0,d1)=>{if(b-a>.02&&d1-d0>.05)sheet([X(d0),yy(d0),a],[X(d0),yy(d0),b],[X(d1),yy(d1),a],[X(d1),yy(d1),b],t,TRIM)};let z=z0-og;
   D.forEach(d=>{sh(z,d[2],-o,H);const w=sd=="w"?d[1]-x0:x1-d[1];if(w>.1)sh(d[2],d[3],-o,w-.05);sh(d[2],d[3],hi,H);z=d[3];
    const dw=d[3]-d[2],L=Math.min(H-.05,hi+.27*dw/2/A.s+.12),out=sd=="w"?d[1]:(d[4]||d[1]),inn=X(L);gable([Math.min(out,inn),d[2],Math.abs(out-inn),dw,"x"],5.6);
    // side walls of the dormer
    [[d[2],-1],[d[3],1]].forEach(([c,s])=>{const wx=d[1],a=attic.y(A,wx),zo=c+s*.07,zi=c-s*.068,tri3=(q,k,v)=>quad(k,[wx,a,q],[wx,5.62,q],[X(hi),5.62,q],[X(hi),5.62,q],0,[wx,5,v]);tri3(zo,"ext",c-s);tri3(zi,"int",c+s)});
    if(!d[4])[d[2],d[3]].forEach(c=>box(.14,5.6-attic.y(A,d[1]),.14,d[1],attic.y(A,d[1]),c,TRIM))});sh(z,z1+og,-o,H)});
  beam([M0,top+t+.01,z0-og],[M0,top+t+.01,z1+og],.12,H0.roof||"#c0272d");
  const face=(k,z,s,p)=>quad(k,...p.map(q=>[q[0],q[1],z]),0,[M0,4,z-s]);
  A.f.forEach(([z,s,a,b])=>{const q=z+s*.05,h=hi-.1,yt=A.e+h*A.s;if(a-x0>.1)face("ext",q,s,[[x0,2.75],[a,2.75],[a,attic.y(A,a)],[x0,A.e]]);if(x1-b>.1)face("ext",q,s,[[b,2.75],[x1,2.75],[x1,A.e],[b,attic.y(A,b)]]);face("gab",q,s,[[x0+h,yt],[x1-h,yt],[M0,top],[M0,top]])});
  if(A.k){const h=2.25,yt=A.e+h*A.s;[1,-1].forEach(s=>face("gab",A.k+s*.02,s,[[x0+h,yt],[x1-h,yt],[M0,top],[M0,top]]));box(x1-x0-2*h+.2,.14,.12,M0,yt-.1,A.k,TRIM)}}};

function share(A,B){for(const[p,q]of[[A,B],[B,A]]){
 if(Math.abs(p[1]+p[3]-q[1])<.06){const a=Math.max(p[2],q[2]),b=Math.min(p[2]+p[4],q[2]+q[4]);if(b-a>=.9)return{o:"v",c:q[1],a:(a+b)/2,l:b-a}}
 if(Math.abs(p[2]+p[4]-q[2])<.06){const a=Math.max(p[1],q[1]),b=Math.min(p[1]+p[3],q[1]+q[3]);if(b-a>=.9)return{o:"h",c:q[2],a:(a+b)/2,l:b-a}}}return null}

// ---- stairs you can walk: a floor strip on one side, two flights and a landing (or one straight flight if narrow)
function edge(rs,o,c,a0,a1,nx,nz){let b=null;rs.forEach(r=>{if(r[0]=="s"||isO(r))return;const lo=Math.max(a0,o=="h"?r[1]:r[2]),hi=Math.min(a1,o=="h"?r[1]+r[3]:r[2]+r[4]),l=hi-lo;if(l<.62||!inr(r,o=="h"?(lo+hi)/2:c+nx*.2,o=="h"?c+nz*.2:(lo+hi)/2))return;
  const s=({h:4,l:3,k:2}[r[0]]||.5)+Math.min(l,1);if(!b||s>b.s)b={o,c,a:(lo+hi)/2,l,s}});return b}
function strips(r,k,sp,rs,far){const[,x,z,w,d]=r,x1=x+w,z1=z+d,E={s:["h",z1,x,x1,0,1],n:["h",z,x,x1,0,-1],e:["v",x1,z,z1,1,0],w:["v",x,z,z1,-1,0]},op={s:"n",n:"s",e:"w",w:"e"},cut=(e)=>{const[o,c,a0,a1,nx,nz]=E[e];return k=="s"?[o,c,z1-sp,a1,nx,nz]:k=="n"?[o,c,a0,z+sp,nx,nz]:k=="e"?[o,c,x1-sp,a1,nx,nz]:[o,c,a0,x+sp,nx,nz]};
 const L=far?[edge(rs,...E[op[k]])]:[edge(rs,...E[k]),...(k=="s"||k=="n"?["w","e"]:["n","s"]).map(e=>edge(rs,...cut(e)))];return L.filter(Boolean).sort((a,b)=>b.s-a.s)[0]||null}
function planStairs(p){ST=[];for(let f=0;f<p.length-1;f++){const r=p[f].find(r=>r[0]=="s");if(!r)continue;const one=Math.min(r[3],r[4])<1.6;let best=null;
  for(const k of one?(r[3]<r[4]?["n","s"]:["w","e"]):["s","n","w","e"]){const L=k=="s"||k=="n"?r[4]:r[3],sp=Math.min(.9,L*.36),a=strips(r,k,sp,p[f],one),b=strips(r,k,sp,p[f+1],false),s=(a?a.s:-9)+(b?b.s:-9);if(!best||s>best.s+.01)best={s,k,sp,L,a,b}}
  ST.push({f,r,one,k:best.k,sp:best.sp,L:best.L,W:best.k=="s"||best.k=="n"?r[3]:r[4],ld:Math.min(.8,best.L*.27),dn:best.a,up:best.b})}}
const loc=(t,x,z)=>{const[,a,b,w,d]=t.r;return t.k=="s"?[x-a,b+d-z]:t.k=="n"?[x-a,z-b]:t.k=="e"?[z-b,a+w-x]:[z-b,x-a]};
function hts(t,x,z){const[u,v]=loc(t,x,z),b=t.f*FH;if(v<t.sp)return t.one?[b+FH]:[b,b+FH];if(t.one)return[b+FH*(t.L-v)/(t.L-t.sp)];if(v>t.L-t.ld)return[b+FH/2];const q=(v-t.sp)/(t.L-t.ld-t.sp);return[b+(u<t.W/2?q*FH/2:FH-q*FH/2)]}
// height of the floor under a point, or null if it is too big a step from where you stand
function ground(x,z,y){let c=[];ST.forEach(t=>{if(inr(t.r,x,z))c=c.concat(hts(t,x,z))});if(!c.length)c=[Math.round(y/FH)*FH];let b=null;c.forEach(v=>{if(Math.abs(v-y)<.46&&(b===null||Math.abs(v-y)<Math.abs(b-y)))b=v});return b}
function drawStairs(t){const[,x,z,w,d]=t.r,b=t.f*FH,wood="#a9794c",dk="#4b3526",W=t.W;
 const put=(u0,u1,v0,v1,y0,y1,c)=>{const X=t.k=="s"||t.k=="n",a0=t.k=="s"?z+d-v1:t.k=="n"?z+v0:t.k=="e"?x+w-v1:x+v0,a1=a0+v1-v0;X?cube(x+u0,x+u1,y0,y1,a0,a1,"paint",c):cube(a0,a1,y0,y1,z+u0,z+u1,"paint",c)},g=.07;
 const post=(u,v,y)=>put(u-.02,u+.02,v-.02,v+.02,y,y+.9,dk);
 if(t.one){const N=14,s=(t.L-t.sp)/N;for(let i=0;i<N;i++){const y=b+FH*(i+1)/N,v=t.L-(i+1)*s;put(g,W-g,v,v+s,Math.max(b,y-.45),y-.03,"#e9e4da");put(g,W-g,v-.02,v+s,y-.03,y,wood)}}
 else{const N=7,s=(t.L-t.ld-t.sp)/N,m=W/2;for(let i=0;i<N;i++){const v=t.sp+i*s,ya=b+FH/2*(i+1)/N,yb=b+FH-FH/2*i/N;
   put(g,m-.05,v,v+s,Math.max(b,ya-.45),ya-.03,"#e9e4da");put(g,m-.05,v-.02,v+s,ya-.03,ya,wood);put(m+.05,W-g,v,v+s,yb-.45,yb-.03,"#e9e4da");put(m+.05,W-g,v-.02,v+s,yb-.03,yb,wood);
   if(i%2==0){post(m-.08,v+s/2,ya);post(m+.08,v+s/2,yb)}}
  put(g,W-g,t.L-t.ld,t.L-g,b+FH/2-.15,b+FH/2,wood);
  const P3=(u,v,y)=>t.k=="s"?[x+u,y,z+d-v]:t.k=="n"?[x+u,y,z+v]:t.k=="e"?[x+w-v,y,z+u]:[x+v,y,z+u];
  beam(P3(m-.08,t.sp,b+1.05),P3(m-.08,t.L-t.ld,b+FH/2+.95),.05,dk);beam(P3(m+.08,t.sp,b+FH+.92),P3(m+.08,t.L-t.ld,b+FH/2+.95),.05,dk);
  for(let u=g;u<m;u+=.14)put(u-.012,u+.012,t.sp-.03,t.sp-.006,b+FH,b+FH+.9,dk);put(g,m,t.sp-.04,t.sp,b+FH+.88,b+FH+.93,dk)}
 put(0,W,0,t.sp,b+FH-.1,b+FH,"#f3f1ec");put(.05,W-.05,.05,t.sp,b+FH,b+FH+.012,"#b98f63")}

// true where two rooms of the same open kind meet, so no wall is drawn between them
const grp=(rs,r)=>{let i=rs.indexOf(r);while(i>0&&rs[i][5]=="+")i--;return i},same=(rs,a,b)=>grp(rs,a)==grp(rs,b)||OPEN&&a[0]==b[0]&&"hlo".includes(a[0]);
let OPEN=0;const opn=(rs,o,c,a)=>{const at=k=>rs.find(r=>inr(r,o=="h"?a:c+k,o=="h"?c+k:a)),p=at(-.1),q=at(.1);return!!p&&!!q&&same(rs,p,q)};
function doors(rooms,h,f){const D=[],PR={b:"hl",t:"hl",k:"hl",l:"hl",o:"hl",n:"bh"};
 const on=(r,p)=>p.o=="h"?(Math.abs(r[2]-p.c)<.07||Math.abs(r[2]+r[4]-p.c)<.07)&&p.a>r[1]&&p.a<r[1]+r[3]:(Math.abs(r[1]-p.c)<.07||Math.abs(r[1]+r[3]-p.c)<.07)&&p.a>r[2]&&p.a<r[2]+r[4];
 const wide=(a,b,l)=>Math.min(a=="l"&&b=="l"?9:a=="l"||b=="l"||a=="h"&&b=="h"?1.5:.9,Math.max(.76,l-.3)),e=f==0&&h.door;
 ST.forEach(t=>[[t.f,t.dn],[t.f+1,t.up]].forEach(([q,s])=>{if(q==f&&s)D.push({o:s.o,c:s.c,a:s.a,w:Math.min(1.1,s.l-.1),y0:0,y1:2.1})}));
 const eo=OPEN&&e?rooms.filter(r=>r[0]=="o"&&on(r,{o:e[2],c:e[2]=="h"?e[1]:e[0],a:e[2]=="h"?e[0]:e[1]})):[],skip=r=>eo.some(q=>q===r||r[0]=="o"&&share(q,r)),E=()=>D.push({o:e[2],c:e[2]=="h"?e[1]:e[0],a:e[2]=="h"?e[0]:e[1],w:.9,y0:0,y1:2.1,leaf:"main"});if(eo.length)E();
 rooms.forEach((a,i)=>rooms.forEach((b,j)=>{if(j>i&&same(rooms,a,b)){const s=share(a,b);if(s)D.push({...s,w:s.l,y0:0,y1:2.1})}}));
 rooms.forEach(r=>{const t=r[0];if(skip(r))return;for(const k of PR[t]||""){let best=null;for(const need of[1,.9]){rooms.forEach(q=>{if(q!==r&&q[0]==k){const s=share(r,q);if(s&&s.l>=need&&(!best||s.l+(OPEN&&t=="n"&&s.o=="h"?1:0)>best.l+(OPEN&&t=="n"&&best.o=="h"?1:0)))best=s}});if(best)break}
  if(best){D.push({...best,w:isO(r)?.9:wide(t,k,best.l),y0:0,y1:2.1,leaf:t=="o"&&!e?"main":isO(r)?"glass":0});break}}});
 const par=rooms.map((_,i)=>i),find=i=>par[i]==i?i:(par[i]=find(par[i])),link=()=>D.forEach(d=>{const t=[];rooms.forEach((r,i)=>{if(r[0]!="s"&&on(r,d))t.push(i)});for(let i=1;i<t.length;i++)par[find(t[i])]=find(t[0])});
 for(let n=0;n<40;n++){link();let best=null;rooms.forEach((a,i)=>rooms.forEach((b,j)=>{if(j>i&&find(i)!=find(j)&&a[0]!="n"&&b[0]!="n"&&a[0]!="s"&&b[0]!="s"){const s=share(a,b);if(s&&s.l>=.9){const sc=s.l+(a[0]=="h")+(b[0]=="h");if(!best||sc>best.sc)best={s,sc,a,b}}}}));
  if(!best)break;D.push({...best.s,w:wide(best.a[0],best.b[0],best.s.l),y0:0,y1:2.1})}
 if(e){if(!eo.length)E()}
 else if(f==0&&!rooms.some(r=>r[0]=="o")){const r=rooms.find(r=>r[0]=="h")||rooms.find(r=>r[0]=="l");if(r)D.push({o:"h",c:r[2]+r[4],a:r[1]+r[3]/2,w:.9,y0:0,y1:2.1,leaf:"main"})}
 return D}

// ---- walls: every wall line is cut into pieces where rooms begin and end, so each side gets the right finish
function lines(rooms){const L=[];rooms.forEach(r=>{if(isO(r))return;const[,x,z,w,d]=r;[["h",z,x,x+w],["h",z+d,x,x+w],["v",x,z,z+d],["v",x+w,z,z+d]].forEach(([o,c,a,b])=>{let l=L.find(l=>l.o==o&&Math.abs(l.c-c)<.07);if(!l)L.push(l={o,c,iv:[],br:[]});l.iv.push([a,b]);[a,b].forEach(v=>{if(!l.br.some(q=>Math.abs(q-v)<.05))l.br.push(v)})})});
 const out=[];L.forEach(l=>{l.br.sort((a,b)=>a-b);for(let i=0;i<l.br.length-1;i++){const s=l.br[i],e=l.br[i+1],m=(s+e)/2;if(!l.iv.some(v=>m>v[0]&&m<v[1]))continue;const h=l.o=="h",a=cond(rooms,h?m:l.c-.15,h?l.c-.15:m),b=cond(rooms,h?m:l.c+.15,h?l.c+.15:m);if(a||b)out.push({o:l.o,c:l.c,s,e,a,b})}});return out}
function wins(rooms,D,LN){const W=[];LN.filter(l=>l.a!=l.b).forEach(l=>{const h=l.o=="h",g=l.a?-.3:.3,at=m=>rooms.find(r=>!isO(r)&&inr(r,h?m:l.c+g,h?l.c+g:m));
  const cuts=[l.s];rooms.forEach(r=>{if(isO(r))return;[h?r[1]:r[2],h?r[1]+r[3]:r[2]+r[4]].forEach(v=>{if(v>l.s+.05&&v<l.e-.05&&(h?Math.min(Math.abs(r[2]-l.c),Math.abs(r[2]+r[4]-l.c)):Math.min(Math.abs(r[1]-l.c),Math.abs(r[1]+r[3]-l.c)))<.07)cuts.push(v)})});cuts.push(l.e);cuts.sort((a,b)=>a-b);
  for(let i=0;i<cuts.length-1;i++){let s=cuts[i],e=cuts[i+1];if(e-s<1.1)continue;const r=at((s+e)/2);if(!r||!"bklth".includes(r[0]))continue;
   D.filter(p=>p.o==l.o&&Math.abs(p.c-l.c)<.1&&p.a>s-.3&&p.a<e+.3).forEach(p=>{const a=p.a-p.w/2-.15,b=p.a+p.w/2+.15;if(a-s>e-b)e=Math.min(e,a);else s=Math.max(s,b)});
   const L=e-s,m=(s+e)/2;if(L<(r[0]=="h"?1.7:1.05))continue;if(r[0]=="t"){W.push({o:l.o,c:l.c,a:m,w:.6,y0:1.35,y1:2.05,glass:1});continue}
   const low=r[0]=="l"&&h&&l.a,y0=low?.35:r[0]=="k"?1.05:.85,n=L>4.6?2:1;for(let j=0;j<n;j++)W.push({o:l.o,c:l.c,a:n==1?m:s+L*(j+.5)/n,w:Math.min(low?1.7:1.5,L/n-.5),y0,y1:2.12,glass:1,low})}});return W}
function wall(l,OP,y,f,LN,rooms,top,trim){const{o,c,s:a0,e:a1,a,b}=l,h=o=="h",kn=a?"int":"ext",kp=b?"int":"ext",ext=a!=b,B=(s,e,y0,y1,t,k,col)=>h?cube(s,e,y0,y1,c-t,c+t,k,col):cube(c-t,c+t,y0,y1,s,e,k,col);
 const grow=(v,g)=>{if(LN.some(q=>q!==l&&q.o==o&&Math.abs(q.c-c)<.07&&(Math.abs(q.s-v)<.05||Math.abs(q.e-v)<.05)))return 0;let n=0;[-1,1].forEach(i=>[-1,1].forEach(j=>{if(cond(rooms,h?v+i*.15:c+i*.15,h?c+j*.15:v+j*.15))n++}));return n>=3?T/2:0};
 const g0=grow(a0),g1=grow(a1),m=h?["int","int",kn,kp,"int","int"]:[kn,kp,"int","int","int","int"],ops=OP.filter(p=>p.o==o&&Math.abs(p.c-c)<.1&&p.a+p.w/2>a0&&p.a-p.w/2<a1).sort((p,q)=>p.a-q.a);let cu=a0;
 const seg=(s,e,y0,y1)=>{if(e-s<.02||y1-y0<.03)return;B(s-(s==a0?g0:0),e+(e==a1?g1:0),y+y0,y+y1,T/2,m,"#ffffff");
  if(y0==0){COL.push(h?[s,e,c-T/2,c+T/2,f]:[c-T/2,c+T/2,s,e,f]);if(ext)B(s,e,y-.02,y+.09,T/2+.02,"paint",trim)}};
 for(const p of ops){const s=Math.max(a0,p.a-p.w/2),e=Math.min(a1,p.a+p.w/2);seg(cu,s,0,WH);if(p.y0>0)seg(s,e,0,p.y0);seg(s,e,p.y1,WH);cu=e}
 seg(cu,a1,0,WH);
 if(ext){B(a0,a1,y+WH-.07,y+WH+(top?.11:.16),T/2+.025,"paint",trim);
  [a0,a1].forEach(v=>{let n=0;[-1,1].forEach(i=>[-1,1].forEach(j=>{if(cond(rooms,h?v+i*.15:c+i*.15,h?c+j*.15:v+j*.15))n++}));if(n==1&&h){const q=.1;cube(v-q,v+q,y-.02,y+WH+.1,c-q,c+q,"paint",trim)}});
  // upright joints between the wall panels
  const n=Math.max(1,Math.round((a1-a0)/1.25)),q=a?1:-1;for(let i=1;i<n;i++){const v=a0+(a1-a0)*i/n;if(ops.some(p=>Math.abs(p.a-v)<p.w/2+.1))continue;const w=.018,d0=c+q*T/2,d1=d0+q*.008;h?cube(v-w,v+w,y+.09,y+WH-.07,Math.min(d0,d1),Math.max(d0,d1),"seam"):cube(Math.min(d0,d1),Math.max(d0,d1),y+.09,y+WH-.07,v-w,v+w,"seam")}}}
function frame(p,y,rooms){const h=p.o=="h",s=p.a-p.w/2,e=p.a+p.w/2,y0=y+p.y0,y1=y+p.y1,B=(a,b,v0,v1,t,k,c)=>h?cube(a,b,v0,v1,p.c-t,p.c+t,k,c):cube(p.c-t,p.c+t,v0,v1,a,b,k,c),t=T/2+.03,w=.07;
 B(s-.02,s+w,y0,y1,t,"paint",TRIM);B(e-w,e+.02,y0,y1,t,"paint",TRIM);B(s-.02,e+.02,y1-w,y1+.02,t,"paint",TRIM);
 if(p.glass){B(s-.05,e+.05,y0-.03,y0+w,t+.02,"paint",TRIM);const n=p.w>2.8?6:p.w>1.55?3:p.w>.95?2:1;for(let i=1;i<n;i++){const v=s+p.w*i/n;B(v-.035,v+.035,y0,y1,.035,"paint",TRIM)}B(s+w,e-w,y0+w,y1-w,.01,"glass")}
 if(p.leaf=="glass"){B(s+w,e-w,y,y+.75,.025,"paint",TRIM);[s+w+.04,e-w-.04].forEach(v=>B(v-.04,v+.04,y,y1-w,.025,"paint",TRIM));B(s+w,e-w,y1-w-.08,y1-w,.025,"paint",TRIM);B(s+w,e-w,y+.75,y1-w-.08,.01,"glass")}
 if(p.leaf=="main"){const a=s+w,b=e-w,W=b-a;B(a,b,y,y1-w,.025,"paint","#4a2618");B(a+W*.12,a+W*.6,y+.06,y1-w-.06,.032,"paint","#f3f1ec");[.55,1,1.45].forEach(v=>B(a+W*.36-.05,a+W*.36+.05,y+v-.05,y+v+.05,.037,"paint","#2c3a44"));B(b-.12,b-.09,y+.9,y+1.2,.06,"paint","#c9ccd0")}}
function rail(r,rooms,y){const[,x,z,w,d]=r,c="#2f343c";[["h",z+.06,x,x+w,0,-1],["h",z+d-.06,x,x+w,0,1],["v",x+.06,z,z+d,-1,0],["v",x+w-.06,z,z+d,1,0]].forEach(([o,v,a0,a1,nx,nz])=>{const m=(a0+a1)/2,h=o=="h",B=(s,e,y0,y1,t)=>h?cube(s,e,y0,y1,v-t,v+t,"paint",c):cube(v-t,v+t,y0,y1,s,e,"paint",c);
 // rail only where the edge is open
 const cut=[a0,a1];rooms.forEach(q=>{if(q!==r)[h?q[1]:q[2],h?q[1]+q[3]:q[2]+q[4]].forEach(k=>{if(k>a0+.05&&k<a1-.05)cut.push(k)})});cut.sort((p,q)=>p-q);
 for(let i=0;i<cut.length-1;i++){const s=cut[i],e=cut[i+1],k=(s+e)/2;if(rooms.some(q=>q!==r&&inr(q,h?k:v+nx*.36,h?v+nz*.36:k)))continue;
  B(s,e,y+.98,y+1.03,.025);B(s,e,y+.1,y+.13,.015);for(let u=s+.07;u<e;u+=.14)B(u-.009,u+.009,y+.1,y+1,.009);COL.push(h?[s,e,v-.03,v+.03,Math.round(y/FH)]:[v-.03,v+.03,s,e,Math.round(y/FH)])}})}
function terrace(r,y,f,D,W){const[t,x,z,w,d]=r,x1=x+w,z1=z+d,cx=x+w/2,cz=z+d/2,walls=COL.filter(c=>c[4]==f),placed=[];
 const ov=(a,b,m)=>a[0]<b[1]+m&&a[1]>b[0]-m&&a[2]<b[3]+m&&a[3]>b[2]-m;
 const dz=D.map(p=>p.o=="h"?[p.a-p.w/2-.2,p.a+p.w/2+.2,p.c-.95,p.c+.95]:[p.c-.95,p.c+.95,p.a-p.w/2-.2,p.a+p.w/2+.2]);
 const wz=W.filter(p=>!p.low).map(p=>p.o=="h"?[p.a-p.w/2-.1,p.a+p.w/2+.1,p.c-.45,p.c+.45]:[p.c-.45,p.c+.45,p.a-p.w/2-.1,p.a+p.w/2+.1]);
 const lw=W.filter(p=>p.low).map(p=>p.o=="h"?[p.a-p.w/2,p.a+p.w/2,p.c-.4,p.c+.4]:[p.c-.4,p.c+.4,p.a-p.w/2,p.a+p.w/2]);
 const free=(px,pz,a,e,tall)=>{const R=[px-a/2,px+a/2,pz-e/2,pz+e/2];return R[0]>=x+.1&&R[1]<=x1-.1&&R[2]>=z+.1&&R[3]<=z1-.1&&!walls.some(c=>ov(R,c,.04))&&!dz.some(q=>ov(R,q,0))&&!lw.some(q=>ov(R,q,0))&&!(tall&&wz.some(q=>ov(R,q,0)))&&!placed.some(q=>ov(R,q,.05))};
 const part=(p,k,c,sv)=>{const a=k=="N"||k=="S",wx=a?c[0]+p[0]:k=="W"?c[0]-sv/2+p[1]:c[0]+sv/2-p[1],wzz=k=="N"?c[1]-sv/2+p[1]:k=="S"?c[1]+sv/2-p[1]:c[1]+p[0];
  box(a?p[2]:p[3],p[4],a?p[3]:p[2],wx,y+p[5],wzz,p[6])};
 const against=(parts,su,sv,tall)=>{for(const[k,L]of[["N",w],["S",w],["W",d],["E",d]].sort((a,b)=>b[1]-a[1])){const span=L/2-su/2-.15;
   for(const o of span>0?[0,-span,span,-span/2,span/2]:[0]){const hz=k=="N"||k=="S",c=k=="N"?[cx+o,z+.12+sv/2]:k=="S"?[cx+o,z1-.12-sv/2]:k=="W"?[x+.12+sv/2,cz+o]:[x1-.12-sv/2,cz+o],A=hz?su:sv,E=hz?sv:su;
    if(free(c[0],c[1],A,E,tall)){placed.push([c[0]-A/2,c[0]+A/2,c[1]-E/2,c[1]+E/2]);parts.forEach(p=>part(p,k,c,sv));return true}}}return false};
 const loose=(parts,su,sv,tall)=>{for(const[a,b]of[[0,0],[.9,.6],[-.9,.6],[.9,-.6],[-.9,-.6],[0,1.1],[0,-1.1],[1.6,0],[-1.6,0]]){const px=cx+a,pz=cz+b;
   if(free(px,pz,su,sv,tall)){placed.push([px-su/2,px+su/2,pz-sv/2,pz+sv/2]);parts.forEach(p=>part(p,"N",[px,pz],sv));return true}}return false};
 if(t=="o"&&Math.min(w,d)>1.2){const lg=[-.34,.34].flatMap(a=>[.13,.77].map(b=>[a,b,.05,.05,.7,0,"#8a5f3a"])),ch=s=>[[s*.78,.45,.44,.44,.05,.42,"#a87a4d"],[s*.98,.45,.05,.44,.5,.45,"#a87a4d"],...[.62,.94].flatMap(a=>[.27,.63].map(b=>[s*a,b,.04,.04,.42,0,"#7a5433"]))];loose([[0,.45,.85,.85,.05,.7,"#b98a5a"],...lg,...ch(-1),...ch(1)],2,.9)||loose([[0,.45,.85,.85,.05,.7,"#b98a5a"],...lg],.9,.9)}}
// ---- surfaces, painted in code so nothing extra has to be downloaded
function rnd(s){return()=>{s=(s*16807)%2147483647;return(s-1)/2147483646}}
function tex(w,h,mx,mz,draw){const c=document.createElement("canvas");c.width=w;c.height=h;draw(c.getContext("2d"),w,h,rnd(7));const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(1/mx,1/mz);t.encoding=THREE.sRGBEncoding;t.anisotropy=8;return t}
function mats(){const std=(o)=>new THREE.MeshStandardMaterial({roughness:.85,metalness:0,...o}),fill=(g,c,w,h)=>{g.fillStyle=c;g.fillRect(0,0,w,h)},
 speck=(g,w,h,r,n,a,cs)=>{for(let i=0;i<n;i++){g.globalAlpha=a*r();g.fillStyle=cs[i%cs.length];const s=1+r()*3;g.fillRect(r()*w,r()*h,s,s)}g.globalAlpha=1};
 M={paint:std({vertexColors:true}),ext:std({color:"#ffffff"}),seam:std({color:"#888888"}),int:std({color:"#f4efe6"}),
  gab:std({map:tex(128,32,1.25,1,(g,w,h)=>{fill(g,"#f7f7f3",w,h);fill(g,"#d5d6d2",3,h)})}),
  roof:std({roughness:.5,metalness:.15,side:THREE.DoubleSide,map:tex(64,16,.3,1,(g,w,h)=>{const q=g.createLinearGradient(0,0,w,0);[[0,"#ffffff"],[.12,"#ffffff"],[.2,"#9a9a9a"],[.3,"#dcdcdc"],[.85,"#e6e6e6"],[.93,"#f4f4f4"],[1,"#ffffff"]].forEach(([a,c])=>q.addColorStop(a,c));fill(g,q,w,h)})}),
  glass:new THREE.MeshStandardMaterial({color:"#6f93ab",transparent:true,opacity:.42,roughness:.08,metalness:.35}),
  wood:std({map:tex(512,512,1.6,1.6,(g,w,h,r)=>{for(let i=0;i<8;i++){const y=i*64,o=r()*w;for(let k=-2;k<2;k++){g.fillStyle=`hsl(${28+r()*5},${38+r()*8}%,${55+r()*9}%)`;g.fillRect(o+k*w/1.5,y,w/1.5,64)}for(let k=0;k<26;k++){g.globalAlpha=.08;g.fillStyle="#4a2d14";g.fillRect(r()*w,y+r()*62,60+r()*160,1)}g.globalAlpha=1;g.fillStyle="#7a5534";g.fillRect(0,y,w,1.5)}})}),
  tile:std({roughness:.4,map:tex(128,128,.4,.4,(g,w,h)=>{fill(g,"#cfd1cd",w,h);g.strokeStyle="#a5aaa8";g.lineWidth=3;g.strokeRect(0,0,w,h)})}),
  deck:std({map:tex(256,256,1.2,1.2,(g,w,h,r)=>{for(let i=0;i<4;i++)for(let k=0;k<4;k++){const l=70+r()*7;g.fillStyle=`hsl(40,5%,${l}%)`;g.fillRect(i*64,k*64,64,64)}speck(g,w,h,r,900,.25,["#ffffff","#777777"]);g.strokeStyle="#a5a39e";g.lineWidth=2;for(let i=0;i<4;i++){g.strokeRect(i*64,-2,64,h+4);g.strokeRect(-2,i*64,w+4,64)}})}),
  brick:std({map:tex(256,128,.8,.32,(g,w,h,r)=>{fill(g,"#b9b2a5",w,h);for(let j=0;j<4;j++)for(let i=-1;i<4;i++){g.fillStyle=`hsl(${30+r()*8},${12+r()*8}%,${62+r()*12}%)`;g.fillRect(i*64+(j%2)*32+2,j*32+2,60,28)}})}),
  path:std({map:tex(256,256,1.6,1.6,(g,w,h,r)=>{fill(g,"#b3ada2",w,h);speck(g,w,h,r,5000,.6,["#d9d4c8","#8d877c","#a39c90"])})}),
  leaf:std({vertexColors:true,flatShading:true,roughness:1})};
 M.grass=std({roughness:1,map:tex(512,512,7,7,(g,w,h,r)=>{fill(g,"#6d9a45",w,h);speck(g,w,h,r,26000,.5,["#86b356","#547d33","#7aa84c","#9abf68"])})});matsIn(std,fill,speck)}
// see-through surfaces: no shadows, drawn last in this order
const NOSH={ao:1,aos:1,clear:2,glass:3,lamp:.5};
const FM={b:"wood",l:"wood",h:"wood",s:"wood",k:"tile",t:"tile",o:"deck",n:"deck"};

function plant(x,y,z,r,rand,c){const g=new THREE.IcosahedronGeometry(r,1),p=g.attributes.position,q=K("leaf"),m={};for(let i=0;i<p.count;i+=3){const v=[0,1,2].map(j=>{const a=[p.getX(i+j),p.getY(i+j),p.getZ(i+j)],k=a.map(n=>n.toFixed(2)).join();m[k]=m[k]||.8+rand()*.35;return[x+a[0]*m[k],y+a[1]*m[k],z+a[2]*m[k]]});
  const e=v[1].map((n,j)=>n-v[0][j]),f=v[2].map((n,j)=>n-v[0][j]);let n=[e[1]*f[2]-e[2]*f[1],e[2]*f[0]-e[0]*f[2],e[0]*f[1]-e[1]*f[0]];const l=Math.hypot(...n)||1;n=n.map(t=>t/l);tri("leaf",v[0],v[1],v[2],[0,0],[0,0],[0,0],n,c)}g.dispose()}
function pine(x,z,s,c){const q=K("leaf"),N=9;beam([x,GY,z],[x,GY+1.2*s,z],.22*s,"#6b4d33");for(let k=0;k<5;k++){const y=GY+(.6+k*.95)*s,R0=(1.75-k*.31)*s,H=1.65*s,o=k*.4;for(let i=0;i<N;i++){const a=o+i/N*6.2832,b=o+(i+1)/N*6.2832,A=[x+Math.sin(a)*R0*(i%2?1:.86),y,z+Math.cos(a)*R0*(i%2?1:.86)],B=[x+Math.sin(b)*R0*((i+1)%2?1:.86),y,z+Math.cos(b)*R0*((i+1)%2?1:.86)],T=[x,y+H,z],m=(a+b)/2;tri("leaf",A,B,T,[0,0],[0,0],[0,0],[Math.sin(m)*.8,.6,Math.cos(m)*.8],c);tri("leaf",B,A,[x,y,z],[0,0],[0,0],[0,0],[0,-1,0],c)}}}
// lawn, path, steps and planting around the house
function garden(h,p,D0,bb,far){const r=rnd(h.n.split("").reduce((a,c)=>a*31+c.charCodeAt(0)|0,7)&0xffff||9),rs=p[0],e=D0.find(d=>d.leaf=="main")||D0.find(d=>d.leaf);
 if(e){let nx=0,nz=0;if(e.o=="h")nz=cond(rs,e.a,e.c+.2)?-1:1;else nx=cond(rs,e.c+.2,e.a)?-1:1;let x=e.o=="h"?e.a:e.c,z=e.o=="h"?e.c:e.a;
  const o=rs.find(q=>q[0]=="o"&&x+nx*.3>q[1]-.01&&x+nx*.3<q[1]+q[3]+.01&&z+nz*.3>q[2]-.01&&z+nz*.3<q[2]+q[4]+.01);let k=0;
  if(o){const F=[[0,1,o[1]+o[3]/2,o[2]+o[4]],[1,0,o[1]+o[3],o[2]+o[4]/2],[-1,0,o[1],o[2]+o[4]/2],[0,-1,o[1]+o[3]/2,o[2]]].filter(f=>!cond(rs,f[2]+f[0]*.4,f[3]+f[1]*.4)&&!(OPEN&&cond(rs,f[2]+f[0]*1.5+f[1]*.9,f[3]+f[1]*1.5+f[0]*.9))),f=F.find(f=>f[1]==1)||F[0];if(f){nx=f[0];nz=f[1];if(nz){x=Math.max(o[1]+.8,Math.min(o[1]+o[3]-.8,x));z=f[3]}else{x=f[2];z=Math.max(o[2]+.8,Math.min(o[2]+o[4]-.8,z))}const o2=OPEN&&rs.find(q=>q!==o&&q[0]=="o"&&inr(q,x+nx*.2,z+nz*.2));if(o2){if(nz>0)z=o2[2]+o2[4];else if(nx>0)x=o2[1]+o2[3]}}}
  else k=1.3; // a door without a terrace has a small porch, added in build()
  const w=.75,at=(a,b,y0,y1,t,m)=>nz?cube(x-t,x+t,y0,y1,Math.min(z+nz*a,z+nz*b),Math.max(z+nz*a,z+nz*b),m):cube(Math.min(x+nx*a,x+nx*b),Math.max(x+nx*a,x+nx*b),y0,y1,z-t,z+t,m);
  at(k+.08,k+.45,GY,-.17,w+.15,"deck");at(k+.4,far+6,GY,GY+.03,w,"path");
  [-1,1].forEach(s=>{for(let i=0;i<3;i++){const a=k+1.4+i*1.5,b=s*(w+.45);plant(nz?x+b:x+nx*a,GY+.18,nz?z+nz*a:z+b,.27+r()*.1,r,["#4f7f3a","#6b9a3f","#3f6d35"][i])}})}
 // low shrubs along the back and sides
 for(let i=0;i<9;i++){const s=i%3,t=.08+.84*r(),x=s==0?bb[0]-.75:s==1?bb[2]+.75:bb[0]+(bb[2]-bb[0])*t,z=s==2?bb[1]-.75:bb[1]+(bb[3]-bb[1])*t*.6;if(!rs.some(q=>x>q[1]-.4&&x<q[1]+q[3]+.4&&z>q[2]-.4&&z<q[2]+q[4]+.4)&&!(e&&Math.abs(x-(e.o=="h"?e.a:e.c))<1.9&&Math.abs(z-(e.o=="h"?e.c:e.a))<1.9))plant(x,GY+.25,z,.34+r()*.16,r,["#47733a","#5d8b41","#3c6636"][s])}
 // trees well outside the camera path, so they never block the house
 for(let i=0;i<30;i++){const a=i/30*6.2832+r()*.15,d=far+5+r()*13,x=ctr.x+Math.sin(a)*d,z=ctr.z+Math.cos(a)*d,s=1+r()*.6;if(e&&Math.abs(Math.sin(a))<.12&&Math.cos(a)>0)continue;
  if(i%3)pine(x,z,s,["#3d6b3a","#2f5a35","#4a7a40"][i%3]);else{beam([x,GY,z],[x,GY+2.2*s,z],.26*s,"#6b4d33");plant(x,GY+3*s,z,1.5*s,r,"#5a8a3c");plant(x+.9*s,GY+2.6*s,z+.4*s,1*s,r,"#4e7c36");plant(x-.7*s,GY+3.6*s,z-.5*s,1*s,r,"#679846")}}}

function posts(p,ro,main){const t=.07,seen=new Set(),top=p.length-1,base=[...ro.p,...(ro.e||[]),...(ro.w||[]).flatMap(([a,b,c,d,x,z])=>[[a,z,c-a,d-z],[x,b,c-x,d-b]])];
 const put=(x,z,y0,y1)=>{const k=x.toFixed(1)+","+z.toFixed(1)+","+y0;if(seen.has(k)||y1-y0<.5)return;seen.add(k);box(t*2,y1-y0,t*2,x,y0,z,TRIM)},inP=(x,z)=>base.some(q=>x>q[0]-.05&&x<q[0]+q[2]+.05&&z>q[1]-.05&&z<q[1]+q[3]+.05),
 roofed=(x,z)=>ro.a&&p.length>1&&ro.a.z[1]>z&&ro.a.x[0]<x&&ro.a.x[1]>x||ro.g.some(g=>x>g[0]-.3&&x<g[0]+g[2]+.3&&z>g[1]-.3&&z<g[1]+g[3]+.3);
 p.forEach((rs,f)=>rs.filter(isO).forEach(r=>[[r[1]+t,r[2]+t,-1,-1],[r[1]+r[3]-t,r[2]+t,1,-1],[r[1]+t,r[2]+r[4]-t,-1,1],[r[1]+r[3]-t,r[2]+r[4]-t,1,1]].forEach(([x,z,sx,sz])=>{
  if([[1,1],[1,-1],[-1,1],[-1,-1]].some(([a,b])=>cond(rs,x+a*.25,z+b*.25)&&!(a==-sx&&b==-sz)))return;const y=f*FH;if(f==0&&inP(x,z))return;
  const up=p.slice(f+1).findIndex(q=>q.some(k=>x>k[1]-.02&&x<k[1]+k[3]+.02&&z>k[2]-.02&&z<k[2]+k[4]+.02));
  if(up>=0)put(x,z,y,(f+1+up)*FH-.1);else if(roofed(x,z))put(x,z,y,top*FH+WH+.1);
  if(f>0&&!p[f-1].some(k=>x>k[1]-.02&&x<k[1]+k[3]+.02&&z>k[2]-.02&&z<k[2]+k[4]+.02)&&!inP(x,z))put(x,z,GY,y-.1)})))}
function porch(q,rs,trim){const[x,z,w,d,k,lo=2.32,hi=2.72]=q,t=.07,ns=k=="s"||k=="n";lean([x,z,w,d,k,lo,hi]);cube(x,x+w,-.1,.012,z,z+d,"deck");cube(x-.1,x+w+.1,GY,-.02,z-.1,z+d+.1,"brick");
 const L=ns?w:d,n=L>5.5?3:2,c=k=="s"?z+d-t:k=="n"?z+t:k=="e"?x+w-t:x+t;for(let i=0;i<n;i++){const a=(ns?x:z)+t+(L-2*t)*i/(n-1),X=ns?a:c,Z=ns?c:a;box(t*2,lo,t*2,X,0,Z,TRIM)}
 box(ns?w:.1,.14,ns?.1:d,ns?x+w/2:c,lo-.12,ns?c:z+d/2,TRIM)}

const byHand=(N,f,W)=>{(N||[]).filter(n=>n[0]==f).forEach(([,o,c,L])=>{W=W.filter(w=>!(w.o==o&&Math.abs(w.c-c)<.1&&(!L.length||f||L.some(l=>Math.abs(l[0]-w.a)<1.2)))).concat(L.map(l=>({o,c,a:l[0],w:l[1],y0:l[2],y1:l[3],glass:1,low:l[4]})))});return W};
function build(h){if(G){S.remove(G);G.traverse(o=>{if(o.geometry)o.geometry.dispose()})}G=new THREE.Group();COL=[];Q={};
 const p=pl(h);topH=p.length*FH;const bb=bbox([].concat(...p).filter(r=>!isO(r)));ctr={x:(bb[0]+bb[2])/2,z:(bb[1]+bb[3])/2};const size=Math.max(bb[2]-bb[0],bb[3]-bb[1]);{const v=$("view"),a=v.clientWidth/(v.clientHeight||1)||1.5;vA=a;dist=(size*1.2+6.5)*far(a)}
 const ro=roofOf(h,p),trim=ro.trim;OPEN=ro.open||0;RFA=ro.a||null;RFC=ro.a&&ro.a.c;CAM={};planStairs(p);M.ext.color.set(h.wall||"#e8d9b0");M.seam.color.set(h.wall||"#e8d9b0").multiplyScalar(.72);M.roof.color.set(h.roof||"#c0272d");
 let D0=[];
 p.forEach((rooms,f)=>{const y=f*FH,D=doors(rooms,h,f),LN=lines(rooms).filter(l=>!(l.a&&l.b&&opn(rooms,l.o,l.c,(l.s+l.e)/2))),W=byHand(ro.n,f,wins(rooms,D,LN)),OP=D.filter(d=>!opn(rooms,d.o,d.c,d.a)).concat(W),nx=p[f+1];if(!f)D0=D;
  rooms.forEach(r=>{const[t,x,z,w,d]=r,cx=x+w/2,cz=z+d/2;
   if(!f)cube(x-.1,x+w+.1,GY,-.02,z-.1,z+d+.1,"brick");
   if(!(t=="s"&&f>0)){box(w,.09,d,cx,y-.1,cz,"#f3f1ec");box(w,.022,d,cx,y-.01,cz,0,FM[t]||"wood")}
   // ceiling, unless there is a room above
   if(!isO(r)&&!(t=="s"&&nx)){let cover=nx&&nx.some(q=>q[1]<=x+.05&&q[2]<=z+.05&&q[1]+q[3]>=x+w-.05&&q[2]+q[4]>=z+d-.05);if(!cover)box(w,.06,d,cx,y+WH,cz,"#fbfaf7")}
   if(t=="n")rail(r,rooms,y)});
  LN.forEach(l=>wall(l,OP,y,f,LN,rooms,f==p.length-1,trim));OP.forEach(o=>frame(o,y,rooms));finish(rooms,LN,OP,y);rooms.forEach(r=>r[0]=="o"?terrace(r,y,f,D,W):isO(r)||r[0]=="s"?0:furnish(r,y,f,D,W,rooms,LN))});
 ST.forEach(drawStairs);if(ro.a){posts(p,ro);attic.clip(ro.a);attic.draw(ro.a);(ro.a.c||[]).forEach(c=>COL.push([...c,1]))}const y=(p.length-1)*FH+WH+.1;ro.g.forEach((g,i)=>gable(g,y,i?ro.g[0]:null));ro.l.forEach(l=>lean(l,1));ro.e&&ro.e.forEach(q=>{lean(q);box(q[2],.12,.1,q[0]+q[2]/2,q[5]-.1,q[1]+q[3]-.07,TRIM)});(ro.c||[]).forEach(([x,z,t])=>box(.14,t||FH-.05,.14,x,0,z,TRIM));ro.p.forEach(q=>porch(q,p[0],trim));(ro.w||[]).forEach(q=>wrap(q));(ro.y||[]).forEach(bay);if(!ro.a)posts(p,ro);
 // small covered porch where an outside door has no terrace
 D0.filter(d=>d.leaf=="main").forEach(e=>{const h=e.o=="h",s=cond(p[0],h?e.a:e.c+.2,h?e.c+.2:e.a)?-1:1,X=h?e.a:e.c+s*.3,Z=h?e.c+s*.3:e.a;if(p[0].some(r=>r[0]=="o"&&X>r[1]-.01&&X<r[1]+r[3]+.01&&Z>r[2]-.01&&Z<r[2]+r[4]+.01)||ro.p.some(q=>X>q[0]&&X<q[0]+q[2]&&Z>q[1]&&Z<q[1]+q[3]))return;
  porch(h?[e.a-.8,s>0?e.c+.06:e.c-1.36,1.6,1.3,s>0?"s":"n",2.25,2.6]:[s>0?e.c+.06:e.c-1.36,e.a-.8,1.3,1.6,s>0?"e":"w",2.25,2.6],p[0],trim)});
 garden(h,p,D0,bb,dist);
 for(const k in Q){const q=Q[k],g=new THREE.BufferGeometry();g.setAttribute("position",new THREE.Float32BufferAttribute(q.p,3));g.setAttribute("normal",new THREE.Float32BufferAttribute(q.n,3));g.setAttribute("uv",new THREE.Float32BufferAttribute(q.u,2));if(M[k].vertexColors)g.setAttribute("color",new THREE.Float32BufferAttribute(q.c,3));const m=new THREE.Mesh(g,M[k]);m.castShadow=!NOSH[k]&&k!="path";m.receiveShadow=!NOSH[k];if(NOSH[k])m.renderOrder=NOSH[k];G.add(m)}
 Q={};const lawn=new THREE.Mesh(new THREE.CircleGeometry(170,48),M.grass),uv=lawn.geometry.attributes.uv,ps=lawn.geometry.attributes.position;for(let i=0;i<uv.count;i++)uv.setXY(i,ps.getX(i),ps.getY(i));lawn.rotation.x=-Math.PI/2;lawn.position.set(ctr.x,GY,ctr.z);lawn.receiveShadow=true;G.add(lawn);
 const sh=size*.75+5,c=DL.shadow.camera;DL.position.set(ctr.x+size*.9+5,topH+15,ctr.z+size*1.1+8);DL.target.position.set(ctr.x,1,ctr.z);c.left=c.bottom=-sh;c.right=c.top=sh;c.near=1;c.far=80;c.updateProjectionMatrix();G.add(DL.target);S.add(G);R.shadowMap.needsUpdate=true}
const hit=(x,z)=>COL.some(b=>b[4]==fl&&x>b[0]-.22&&x<b[1]+.22&&z>b[2]-.22&&z<b[3]+.22);
// one step: walls stop you, stairs carry you up or down
function step(x,z){const y=ground(x,z,py);if(y===null)return false;const f0=fl;fl=Math.max(0,Math.min(pl(H0).length-1,Math.floor((y+.05)/FH+.5)));if(hit(x,z)){fl=f0;return false}P.x=x;P.z=z;py=y;if(f0!=fl)ui();return true}
function ui(){const p=pl(H0),cnt={},tot={};p[fl].forEach(r=>{if(r[5]!="+")tot[r[0]]=(tot[r[0]]||0)+1});
 $("modes").innerHTML=`<button class="${mode=="out"?"on":""}" onclick="setMode('out')">🏠 Outside</button>`+p.map((_,f)=>`<button class="${mode=="in"&&fl==f?"on":""}" onclick="goto(${f})">🚶 ${f?"Upper":"Ground"} floor</button>`).join("")+`<button onclick="showPlan(${cur})">📐 Floor plan</button>`;
 $("rooms").innerHTML=mode=="in"?p[fl].map((r,j)=>{if(r[5]=="+")return"";cnt[r[0]]=(cnt[r[0]]||0)+1;return r[0]=="s"?"":`<button onclick="jump(${j})">${NAMES[r[0]]}${tot[r[0]]>1?" "+cnt[r[0]]:""}</button>`}).join(""):"";
 $("pad").style.display=mode=="in"?"grid":"none";
 const tc=matchMedia("(pointer:coarse)").matches,ht=mode=="in"?(tc?"Drag to look around. Use the buttons to walk.":"Drag to look around. Walk with W A S D or the arrow keys, or use the buttons.")+(ST.length?" You can walk up and down the stairs.":"")+" Furniture and colours are examples.":(tc?"Drag to turn the house. Choose a floor to walk inside.":"Drag to rotate, scroll to zoom. Choose a floor to walk inside."),hn=$("hint");if(hn.textContent!=ht){hn.textContent=ht;hn.style.animation="none";hn.offsetWidth;hn.style.animation=""}}
function setMode(m){mode=m;HL.intensity=m=="out"?.62:.84;PL.intensity=m=="out"?0:.4;M.glass.roughness=m=="out"?.08:.7;HL.groundColor.set(m=="out"?"#a9b08f":"#d8d0c4");DL.intensity=m=="out"?.95:.6;setF();ui()}
function goto(f){fl=f;const p=pl(H0)[f],r=(f?0:p.filter(r=>r[0]=="l").sort((a,b)=>b[3]*b[4]-a[3]*a[4])[0])||p.find(r=>r[0]=="h")||p.find(r=>r[0]!="s");look(p.indexOf(r));setMode("in")}
function look(j){const r=pl(H0)[fl][j],c=CAM[fl+"_"+j]||{x:r[1]+r[3]/2,z:r[2]+r[4]/2,ry:0};P={x:c.x,z:c.z};py=cy=fl*FH;ry=c.ry;rx=-.16}
function jump(j){look(j);ui()}
function init(){const el=$("view");const CM=THREE.ColorManagement;if(CM){if("legacyMode"in CM)CM.legacyMode=false;if("enabled"in CM)CM.enabled=true}
 const small=Math.min(screen.width,screen.height)<700;R=new THREE.WebGLRenderer({antialias:true});R.setPixelRatio(Math.min(devicePixelRatio||1,small?1.6:2));R.outputEncoding=THREE.sRGBEncoding;R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;R.shadowMap.autoUpdate=false;el.appendChild(R.domElement);S=new THREE.Scene();
 const sky=document.createElement("canvas");sky.width=2;sky.height=256;const sg=sky.getContext("2d"),gr=sg.createLinearGradient(0,0,0,256);gr.addColorStop(0,"#5fa4dd");gr.addColorStop(.55,"#bcdcf2");gr.addColorStop(1,"#e9f3f6");sg.fillStyle=gr;sg.fillRect(0,0,2,256);S.background=new THREE.CanvasTexture(sky);S.background.encoding=THREE.sRGBEncoding;S.fog=new THREE.Fog("#d3e6ee",45,150);
 C=new THREE.PerspectiveCamera(45,1,.08,300);mats();HL=new THREE.HemisphereLight(0xffffff,0xa9b08f,.62);S.add(HL);DL=new THREE.DirectionalLight(0xfff3e0,.95);DL.castShadow=true;DL.shadow.mapSize.set(small?1024:2048,small?1024:2048);DL.shadow.bias=-.0006;DL.shadow.normalBias=.015;S.add(DL);PL=new THREE.PointLight(0xffe6c4,0,9,1.2);S.add(PL);
 el.addEventListener("touchstart",e=>e.preventDefault(),{passive:false});el.oncontextmenu=e=>e.preventDefault();let lx,ly;el.onpointerdown=e=>{drag=1;lx=e.clientX;ly=e.clientY;el.setPointerCapture(e.pointerId)};el.onpointerup=el.onpointercancel=()=>drag=0;
 el.onpointermove=e=>{if(!drag)return;const dx=e.clientX-lx,dy=e.clientY-ly;lx=e.clientX;ly=e.clientY;
  if(mode=="in"){ry-=dx*.005;rx=Math.max(-1.2,Math.min(1.2,rx-dy*.005))}else{az-=dx*.008;oe=Math.max(.05,Math.min(1.4,oe+dy*.006))}};
 el.onwheel=e=>{e.preventDefault();if(mode=="out")dist=Math.max(5,Math.min(70,dist+e.deltaY*.03));else{fov=Math.max(40,Math.min(95,fov+e.deltaY*.05));setF()}};
 const K={w:["f",1],arrowup:["f",1],s:["f",-1],arrowdown:["f",-1],d:["s",1],a:["s",-1],arrowleft:["t",1],arrowright:["t",-1]};
 addEventListener("keydown",e=>{const k=K[e.key.toLowerCase()];if(k&&$("modal").classList.contains("open")){mv[k[0]]=k[1];e.preventDefault()}});
 addEventListener("keyup",e=>{const k=K[e.key.toLowerCase()];if(k)mv[k[0]]=0});
 document.querySelectorAll("#pad button").forEach(b=>{const k=b.dataset.k,set=v=>{if(k=="f")mv.f=v;if(k=="b")mv.f=-v;if(k=="l")mv.t=v;if(k=="r")mv.t=-v};
  b.addEventListener("touchstart",e=>e.preventDefault(),{passive:false});b.oncontextmenu=e=>e.preventDefault();b.onpointerdown=e=>{e.preventDefault();set(1)};b.onpointerup=b.onpointerleave=b.onpointercancel=()=>set(0)});
 new ResizeObserver(fit).observe(el);PR0=R.getPixelRatio();
 (function loop(){requestAnimationFrame(loop);if(!$("modal").classList.contains("open")||!G){tL=0;return}
  pace();
  if(mode=="in"){ry+=mv.t*.03;const nx=P.x+(-Math.sin(ry)*mv.f+Math.cos(ry)*mv.s)*.06,nz=P.z+(-Math.cos(ry)*mv.f-Math.sin(ry)*mv.s)*.06;
   if(nx!=P.x||nz!=P.z)step(nx,nz)||step(nx,P.z)||step(P.x,nz);cy+=(py-cy)*.2;C.position.set(P.x,cy+1.6,P.z);{const q=pl(H0)[fl].find(r=>inr(r,P.x,P.z));if(q)PL.intensity=q[0]=="t"?.22:.4,PL.position.set(q[1]+q[3]/2,cy+2.1,q[2]+q[4]/2)}C.rotation.set(rx,ry,0,"YXZ")}
  else{if(!drag)az+=.003;C.position.set(ctr.x+Math.sin(az)*Math.cos(oe)*dist,topH*.5+Math.sin(oe)*dist,ctr.z+Math.cos(az)*Math.cos(oe)*dist);C.lookAt(ctr.x,topH*.4,ctr.z)}
  R.render(S,C)})()}
// ---- full screen. FUL: 0 window, 1 chosen with the button, 2 automatic on phones
let FUL=0,HP=0,vA=1.5,PR0=1,PQ=1,tL=0,tN=0,tS=0;
const phone=()=>matchMedia("(max-width:760px),(max-height:500px) and (pointer:coarse)").matches;
// camera further back and a wider view when the picture is narrow, so the house still fits
function far(a){return Math.max(1,Math.min(1.7,1.2/a))}
function setF(){const a=C.aspect,k=mode=="out"?Math.max(1,.7/a):Math.max(1,Math.min(1.3,.75/a));C.fov=Math.atan(Math.tan((mode=="out"?45:fov)*Math.PI/360)*k)*360/Math.PI;C.updateProjectionMatrix()}
function sharp(w,h){return Math.max(Math.min(.75,PR0),Math.min(PR0,Math.sqrt(6e6/(w*h||1)))*(FUL?PQ:1))}
function fit(){const el=$("view"),w=el.clientWidth,h=el.clientHeight;if(!w||!h)return;R.setPixelRatio(sharp(w,h));R.setSize(w,h);const a=w/h;dist*=far(a)/far(vA);vA=a;C.aspect=a;setF();if(G)R.render(S,C)}
// a slow device gets a slightly less sharp picture instead of a jerky one
function pace(){const t=performance.now(),d=t-tL;tL=t;if(!FUL||d>400)return;tS+=d;if(++tN<45)return;const m=tS/tN;tN=tS=0;if(m>38&&PQ>.5){PQ*=.8;fit()}}
function fsOn(k){FUL=k;tN=tS=0;$("modal").classList.add("fs");const d=document.documentElement,x=document.querySelector("#modal .x");d.classList.add("fsl");x.setAttribute("aria-label",k==1?"Exit full screen":"Close");x.title=k==1?"Exit full screen":"Close";
 if(k==1)x.focus({preventScroll:true});else{HP=1;history.pushState({house:1},"")}
 if(d.requestFullscreen&&(k==1||matchMedia("(pointer:coarse)").matches)&&!(navigator.userActivation&&!navigator.userActivation.isActive))try{const q=d.requestFullscreen({navigationUI:"hide"});if(q)q.catch(()=>{})}catch(e){}}
function fsOff(){if(!FUL)return;const k=FUL;FUL=0;$("modal").classList.remove("fs");document.documentElement.classList.remove("fsl");const x=document.querySelector("#modal .x");x.setAttribute("aria-label","Close");x.title="Close";if(document.fullscreenElement)document.exitFullscreen().catch(()=>{});if(k==1)$("fsb").focus({preventScroll:true})}
function xM(){if(FUL==1)fsOff();else closeM()}
document.addEventListener("fullscreenchange",()=>{if(!document.fullscreenElement&&FUL==1)fsOff()});
addEventListener("keydown",e=>{if(e.key=="Escape"&&FUL==1&&!document.querySelector("#im.open"))fsOff()},true);
// the phone's Back button closes the house instead of leaving the page
addEventListener("popstate",()=>{if(HP){HP=0;if($("modal").classList.contains("open"))closeM()}});
function openHouse(i){if(!FUL&&phone())fsOn(2);if(typeof THREE=="undefined"){$("modal").classList.add("open");$("rn").textContent="Loading the 3D viewer...";const s=document.createElement("script");s.src="https://cdn.jsdelivr.net/npm/three@0.149.0/build/three.min.js";s.onload=()=>openHouse(i);s.onerror=()=>{$("rn").textContent="The 3D viewer could not load. Please check your internet connection and try again."};document.head.appendChild(s);return}
 $("modal").classList.add("open");if(!R)init();cur=i;H0=HOUSES[i];build(H0);fl=0;py=cy=0;az=.7;oe=.24;
 $("rn").textContent=`${H0.n}${H0.size?" · "+H0.size:""}${H0.type?" · "+H0.type:""}`;
 $("shr").innerHTML=shareBtn("house-"+hSlug(H0.n),"Prefab house "+H0.n,"prefab.html#h/"+hSlug(H0.n));$("info").textContent=hPrice(H0);$("book").href="book.html?s=prefab&note="+encodeURIComponent(`Interested in ${H0.n}${H0.size?" ("+H0.size+")":""}`);
 $("modal").classList.add("open");setMode("out")}
function closeM(){$("modal").classList.remove("open");mv.f=mv.s=mv.t=0;fsOff();if(HP){HP=0;history.back()}}

// ---- floor plan: owner's photos if uploaded, otherwise a drawn plan ----
function planSVG(h,f){const rs=pl(h)[f];let x0=1e9,z0=1e9,x1=-1e9,z1=-1e9;rs.forEach(r=>{x0=Math.min(x0,r[1]);z0=Math.min(z0,r[2]);x1=Math.max(x1,r[1]+r[3]);z1=Math.max(z1,r[2]+r[4])});
 const S=40,P=14,W=(x1-x0)*S+P*2,H=(z1-z0)*S+P*2,X=v=>(v-x0)*S+P,Z=v=>(v-z0)*S+P;
 const col={l:"#e8f1ff",k:"#fff3e0",b:"#eaf6dc",t:"#dff3f7",h:"#f3f3f3",s:"#e5e5e5",o:"#f7ecff",n:"#fff8d6"};
 let o=`<svg viewBox="0 0 ${W} ${H}" style="width:100%;height:auto;max-height:70vh;background:#fff" role="img" aria-label="Floor plan">`;
 rs.forEach(r=>{const[t,x,z,w,d]=r;o+=`<rect x="${X(x)}" y="${Z(z)}" width="${w*S}" height="${d*S}" fill="${col[t]||"#eee"}" stroke="#1b2b48" stroke-width="3"/>`;
  if(r[5]=="+")return;const ar=rs.filter(q=>grp(rs,q)==rs.indexOf(r)).reduce((a,q)=>a+q[3]*q[4],0);
  if(t!="s"){const cx=X(x)+w*S/2,cy=Z(z)+d*S/2,fs=Math.max(9,Math.min(14,w*S/7));o+=`<text x="${cx}" y="${cy-2}" text-anchor="middle" font-size="${fs}" font-weight="700" fill="#1b2b48">${NAMES[t]||""}</text><text x="${cx}" y="${cy+fs}" text-anchor="middle" font-size="${fs-1}" fill="#556">${ar.toFixed(0)} m²</text>`}else o+=`<text x="${X(x)+w*S/2}" y="${Z(z)+d*S/2+4}" text-anchor="middle" font-size="11" fill="#556">Stairs</text>`});
 rs.forEach((a,i)=>rs.forEach((b,j)=>{if(j>i&&grp(rs,a)==grp(rs,b))[[a,b],[b,a]].forEach(([p,q])=>{const v=Math.abs(p[1]+p[3]-q[1])<.03,h=Math.abs(p[2]+p[4]-q[2])<.03,L=v?[Math.max(p[2],q[2]),Math.min(p[2]+p[4],q[2]+q[4])]:[Math.max(p[1],q[1]),Math.min(p[1]+p[3],q[1]+q[3])];if((v||h)&&L[1]-L[0]>.1){const k=.04;o+=v?`<line x1="${X(q[1])}" x2="${X(q[1])}" y1="${Z(L[0]+k)}" y2="${Z(L[1]-k)}" stroke="${col[a[0]]}" stroke-width="4"/>`:`<line y1="${Z(q[2])}" y2="${Z(q[2])}" x1="${X(L[0]+k)}" x2="${X(L[1]-k)}" stroke="${col[a[0]]}" stroke-width="4"/>`}})}));
 return o+"</svg>"}
function showPlan(i){const h=HOUSES[i],ph=(h.plans||[]).filter(Boolean),im=document.getElementById("im"),c=document.getElementById("imc");if(!im)return;
 let b=`<h2>${h.n} floor plan</h2><p style="font-size:13px">${h.size||""} ${h.type?" · "+h.type:""}</p>`;
 if(ph.length&&typeof galleryHTML=="function")b+=galleryHTML(mediaItems({imgs:ph,thumbs:h.thumbs}),h.n+" floor plan","");
 else{b+=`<div class="fplan">${pl(h).map((_,f)=>`<h3 style="margin:14px 0 6px">${f?"Upper":"Ground"} floor</h3>${planSVG(h,f)}`).join("")}</div><p class="ghint">Tap a plan or picture to see it full screen.</p>${h.img?`<h3 style="margin:14px 0 6px">Catalogue page</h3><img class="mimg" style="height:auto;object-fit:contain" src="${esc2(h.img)}" alt="Catalogue page for ${esc2(h.n)}">`:""}`+`<p style="font-size:12px;color:#667">Approximate layout drawn from the 3D model. Ask us for the detailed plan.</p>`}
 b+=`<a class="btn" style="margin-top:12px;display:inline-block" href="${waNum("houses")?"https://wa.me/"+waNum("houses")+"?text="+encodeURIComponent("Hello, I would like the floor plan and a quote for "+h.n):"book.html"}">Ask about this house</a>`;
 c.innerHTML=b;im.querySelector(".imb").classList.add("big");im.classList.add("open")}

// links to one house: #h/rh-210 (older links with a position number, #h/3, still work)
function hSlug(s){return String(s??"").trim().toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"")}
function hashHouse(){const m=location.hash.match(/^#h\/([a-z0-9-]+)/i);if(!m)return;let i=HOUSES.findIndex(h=>hSlug(h.n)==m[1].toLowerCase());if(i<0&&/^\d+$/.test(m[1])&&HOUSES[+m[1]])i=+m[1];if(i>=0)setTimeout(()=>openHouse(i),300)}
addEventListener("hashchange",hashHouse);hashHouse();

// ----- a customer wants a house that is not in the catalogue -----
(function(){const I=CONTENT.prefabInfo||{},RT=I.reqTitle||"Don't see the house you want?",RX=I.reqText||"Tell us the size, rooms and budget you have in mind. We can adapt one of these designs or arrange a custom prefab house, and come back to you with options and a price.",BT=I.reqBtn||"Request a custom house";
 const sec=document.createElement("section");sec.className="sec";sec.style.paddingTop="0";sec.innerHTML=`<div class="reqbar"><div><h3 style="margin:0">${esc2(RT)}</h3><p style="margin-top:4px;color:var(--muted)">${esc2(RX)}</p></div><button class="btn btn-accent" type="button" id="reqh">${esc2(BT)}</button></div>`;
 const m=document.querySelector("main")||document.querySelector(".sec");(m&&m.parentNode?m.parentNode:document.body).insertBefore(sec,document.getElementById("modal")||null);
 document.getElementById("reqh").onclick=()=>{const b=im.querySelector(".imb");b.classList.remove("big");
  document.getElementById("imc").innerHTML=`<h2>${esc2(RT)}</h2><p>${esc2(RX)}</p>
  <form class="hform" id="rqf"><select name="base" aria-label="Closest design"><option value="">Closest design (optional)</option>${HOUSES.map(h=>`<option>${esc2(h.n)}</option>`).join("")}</select>
  <label>Bedrooms<input name="beds" type="number" min="1" value="3"></label><label>Floors<input name="floors" type="number" min="1" max="4" value="1"></label>
  <input name="size" placeholder="Approximate size in m2 (optional)"><input name="budget" placeholder="Budget, for example 40000 USD (optional)">
  <input name="where" placeholder="Where will it be built? City and country" required>
  <select name="plot" aria-label="Land"><option>I already have the land</option><option>I do not have land yet</option></select>
  <input name="name" placeholder="Your name" required><input name="phone" placeholder="Phone / WhatsApp" required>
  <textarea name="note" rows="2" placeholder="Anything else, such as style, materials or a photo link?"></textarea><button class="btn" style="width:100%">Send request on WhatsApp</button></form>`;
  document.getElementById("rqf").onsubmit=e=>{e.preventDefault();const v=Object.fromEntries(new FormData(e.target));
   sendWA(`Custom prefab house request\nClosest design: ${v.base||"none"}\nBedrooms: ${v.beds}, floors: ${v.floors}\nSize: ${v.size||"-"} m2\nBudget: ${v.budget||"-"}\nBuild location: ${v.where}\nLand: ${v.plot}\nName: ${v.name}\nPhone: ${v.phone}\nNotes: ${v.note||"-"}`,"houses")};
  im.classList.add("open")}})();

// ===== filter the houses by bedrooms, size and floors, and compare up to 3 side by side =====
const hBed=h=>+(String(h.type||"").match(/\d+/)||[0])[0],hM2=h=>parseFloat(String(h.size||"").replace(",","."))||0;
const FIL=[{k:"b",t:"Bedrooms",o:[...new Set(HOUSES.map(hBed))].filter(Boolean).sort((a,b)=>a-b).map(n=>[String(n),h=>hBed(h)==n])},
 {k:"m",t:"Size",o:[["Up to 80 m²",0,80],["81 to 100 m²",80,100],["101 to 130 m²",100,130],["Over 130 m²",130,1e9]].map(([l,a,b])=>[l,h=>hM2(h)>a&&hM2(h)<=b]).filter(o=>HOUSES.some(o[1]))},
 {k:"f",t:"Floors",o:[...new Set(HOUSES.map(h=>pl(h).length))].sort().map(n=>[String(n),h=>pl(h).length==n])}].filter(g=>g.o.length>1);
const FS={},CMP=[],CMAX=3,cards=[...$("houses").children];
$("hfil").innerHTML=FIL.map((g,gi)=>`<div class="hfr" role="group" aria-label="${g.t}"><b>${g.t}</b><div class="chips">${["Any",...g.o.map(o=>o[0])].map((l,j)=>`<button type="button" data-g="${gi}" data-j="${j-1}" onclick="setFil(${gi},${j-1})">${l}</button>`).join("")}</div></div>`).join("")+`<p class="fnote" id="hcount" role="status"></p>`;
$("houses").insertAdjacentHTML("beforeend",'<div class="empty" id="hnone" hidden><p><b>No houses match all of these.</b></p><p>Try a different size or number of bedrooms, or ask us for a custom design.</p><button class="btn" type="button" onclick="clearFil()">Show all houses</button></div>');
document.body.insertAdjacentHTML("beforeend",'<div id="cbar" hidden role="region" aria-label="Compare houses"><span id="cbt" role="status"></span><button class="btn btn-accent" id="cgo" type="button" onclick="showCmp()">Compare</button><button class="cclr" type="button" onclick="clearCmp()">Clear</button></div>');
function setFil(g,j){FS[g]=j;drawFil()}
function clearFil(){FIL.forEach((g,i)=>FS[i]=-1);drawFil()}
function drawFil(){let n=0;const on=FIL.some((g,i)=>(FS[i]??-1)>=0);HOUSES.forEach((h,i)=>{const ok=FIL.every((g,gi)=>{const j=FS[gi]??-1;return j<0||g.o[j][1](h)});cards[i].style.display=ok?"":"none";n+=ok});
 document.querySelectorAll("#hfil button[data-g]").forEach(b=>{const s=(FS[b.dataset.g]??-1)==b.dataset.j;b.classList.toggle("on",s);b.setAttribute("aria-pressed",s)});
 $("hnone").hidden=n>0;$("hcount").innerHTML=(on?`${n} of ${HOUSES.length} houses match`:`${n} houses`)+". Tick Compare on 2 or 3 houses to see them side by side."+(on?' <button type="button" class="cclr" onclick="clearFil()">Clear filters</button>':"")}
function drawCmp(){const full=CMP.length>=CMAX;cards.forEach((c,i)=>{const x=c.querySelector(".cmpl input"),s=CMP.includes(i);x.checked=s;x.disabled=full&&!s;x.parentElement.classList.toggle("dis",x.disabled);c.classList.toggle("sel",s)});
 $("cbar").hidden=!CMP.length;document.body.classList.toggle("hascmp",!!CMP.length);$("cbt").textContent=CMP.map(i=>HOUSES[i].n).join(", ")+(CMP.length==1?". Pick one more":"");$("cgo").disabled=CMP.length<2}
function pickCmp(i,el){const k=CMP.indexOf(i);if(k>=0)CMP.splice(k,1);else if(CMP.length<CMAX)CMP.push(i);drawCmp()}
function clearCmp(){CMP.length=0;drawCmp()}
function dropCmp(i){pickCmp(i);CMP.length>1?showCmp():closeInfo()}
function showCmp(){if(CMP.length<2)return;const H=CMP.map(i=>HOUSES[i]),n=H.length,rs=h=>pl(h).flat().filter(r=>r[5]!="+"),cnt=(h,t)=>rs(h).filter(r=>r[0]==t).length;
 const out=h=>cnt(h,"o")?cnt(h,"n")?"Terrace and balcony":"Terrace":cnt(h,"n")?"Balcony":"None";
 const rows=[["Size",h=>h.size||"-"],["Bedrooms",h=>hBed(h)||"-"],["Layout",h=>h.type||"-"],["Floors",h=>pl(h).length],["Bathrooms",h=>cnt(h,"t")||"-"],["Outdoor space",out],...(H.some(hPrice)?[["Price",h=>hPrice(h)||"Ask us"]]:[])];
 $("imc").innerHTML=`<h2>Compare houses</h2><table class="cmpt"><thead><tr>${H.map((h,k)=>`<th scope="col">${h.img?`<img src="${h.img}" alt="">`:""}<span>${h.n}</span><button type="button" class="cclr" aria-label="Remove ${h.n}" onclick="dropCmp(${CMP[k]})">Remove</button></th>`).join("")}</tr></thead><tbody>${rows.map(([t,f])=>{const v=H.map(f),d=new Set(v.map(String)).size>1;return `<tr class="cl"><th colspan="${n}" scope="rowgroup">${t}</th></tr><tr class="${d?"df":""}">${v.map(x=>`<td>${x}</td>`).join("")}</tr>`}).join("")}<tr class="ca">${CMP.map(i=>`<td><button class="btn" type="button" onclick="closeInfo();openHouse(${i})">View in 3D</button><button class="cclr" type="button" onclick="showPlan(${i})">Floor plan</button></td>`).join("")}</tr></tbody></table><p class="fnote">Differences are in bold. Bathrooms and outdoor space are counted from our 3D plans, so please confirm them with us when you ask for a quote.</p><a class="btn btn-accent" style="margin-top:12px" href="book.html?s=prefab&note=${encodeURIComponent("I am comparing these houses: "+H.map(h=>h.n+(h.size?" ("+h.size+")":"")).join(", "))}">Ask about these houses</a>`;
 const b=im.querySelector(".imb");b.classList.add("big");b.scrollTop=0;im.classList.add("open");const x=b.querySelector(".x");if(x)x.focus({preventScroll:true})}
drawFil();drawCmp();
