// Citation map of the awesome-directed-fuzzing list (page: src/pages/directed-fuzzing.astro).
// Data: src/data/directed-fuzzing.json. "cites" holds indexes into the papers array.
import DATA from "../data/directed-fuzzing.json";

const root=document.querySelector(".adf"),$=s=>root.querySelector(s),NS="http://www.w3.org/2000/svg";
const sv=(t,a={},x)=>{const e=document.createElementNS(NS,t);for(const k in a)e.setAttribute(k,a[k]);if(x!=null)e.textContent=x;return e};
const el=(t,a={},...c)=>{const e=document.createElement(t);for(const k in a)k==="onclick"?e.onclick=a[k]:k==="style"?e.style.cssText=a[k]:e.setAttribute(k,a[k]);e.append(...c.filter(x=>x!=null));return e};
const G=DATA,N=G.papers,E=[];
const cut=(s,n)=>s.length>n?s.slice(0,n-1).trimEnd()+"…":s;
N.forEach((p,i)=>{p.i=i;p.in=[];p.out=p.cites;
 const h=p.title.split(":")[0];p.short=p.short||h});
N.forEach(p=>p.out.forEach(j=>{N[j].in.push(p.i);E.push([p.i,j])}));
N.forEach(p=>{p.deg=p.in.length+p.out.length;p.r=3.5+2.1*Math.sqrt(p.deg)});
const byDeg=(a,b)=>N[b].deg-N[a].deg||a-b;
N.forEach(p=>{p.in.sort(byDeg);p.out.sort(byDeg)});
const plural=(n,w)=>n+" "+w+(n===1?"":"s");
const ven=p=>p.venue.replace(/^arxiv/,"arXiv").replace(/^thesis$/,"Thesis'22").replace(/^Usenix/,"USENIX");
const cited=p=>p.citations==null?"no citation count":p.citations.toLocaleString("en")+(p.citations===1?" citation":" citations");
const meta=p=>`${ven(p)} · ${cited(p)} · ${plural(p.deg,"link")}`;

/* ---------- layout ---------- */
let W=0,H=0,view="map",sel=null,q="",sort="links",scale=1,vs=1;
const stage=$("#adf-stage");
const R=p=>p.r*scale*vs,CH=6.3,LH=14,wide=()=>W>=640,ruler=document.createElement("canvas").getContext("2d"),lw=p=>(ruler.font="12px "+getComputedStyle(root).fontFamily,ruler.measureText(p.short).width+3);
function separate(pos,box,n=60,fixed=-1,ids=N.map(p=>p.i),gap=3){
 for(let k=0;k<n;k++){
  for(let a=0;a<ids.length;a++)for(let b=a+1;b<ids.length;b++){
   const i=ids[a],j=ids[b],dx=pos[j][0]-pos[i][0],dy=pos[j][1]-pos[i][1],d=Math.hypot(dx,dy)||.01,m=R(N[i])+R(N[j])+gap;
   if(d<m){const s=(m-d)/d/2;if(i!==fixed){pos[i][0]-=dx*s;pos[i][1]-=dy*s}if(j!==fixed){pos[j][0]+=dx*s;pos[j][1]+=dy*s}}}
  for(const i of ids){const r=R(N[i]);pos[i][0]=Math.max(box[0]+r,Math.min(box[2]-r,pos[i][0]));pos[i][1]=Math.max(box[1]+r,Math.min(box[3]-r,pos[i][1]))}
 }return pos}
/* same idea for a dot plus the name under it, so every name has room */
function spread(pos,box,ids,n){const h=ids.map(i=>[Math.max(R(N[i]),lw(N[i])/2)+3,R(N[i])+2,R(N[i])+LH+2]);
 for(let k=0;k<n;k++){let moved=false;
  for(let a=0;a<ids.length;a++)for(let b=a+1;b<ids.length;b++){const i=ids[a],j=ids[b],A=h[a],B=h[b],dx=pos[j][0]-pos[i][0],dy=pos[j][1]-pos[i][1];
   const ox=A[0]+B[0]-Math.abs(dx),oy=dy>=0?A[2]+B[1]-dy:B[2]+A[1]+dy;if(ox<=0||oy<=0)continue;moved=true;
   const ax=ox<oy?0:1,d=(ax?oy:ox)*.52*((ax?dy:dx)<0?-1:1);pos[i][ax]-=d;pos[j][ax]+=d}
  ids.forEach((i,a)=>{const c=h[a];pos[i][0]=Math.max(box[0]+c[0],Math.min(box[2]-c[0],pos[i][0]));pos[i][1]=Math.max(box[1]+c[1],Math.min(box[3]-c[2],pos[i][1]))});
  if(!moved)break}
 return pos}
/* force layout in a unit space, once; fitted to the stage afterwards */
const base=(()=>{const n=N.length,x=N.map((p,i)=>{const a=i*2.39996,r=30*Math.sqrt(i+1);return[r*Math.cos(a),r*Math.sin(a)]}),v=N.map(()=>[0,0]);
 for(let t=0;t<420;t++){const al=1-t/420;
  for(let i=0;i<n;i++){for(let j=i+1;j<n;j++){const dx=x[j][0]-x[i][0],dy=x[j][1]-x[i][1],d2=dx*dx+dy*dy+40,f=2600*al/d2;v[i][0]-=dx*f/8;v[i][1]-=dy*f/8;v[j][0]+=dx*f/8;v[j][1]+=dy*f/8}
   v[i][0]-=x[i][0]*.022*al;v[i][1]-=x[i][1]*.022*al}
  for(const[a,b]of E){const dx=x[b][0]-x[a][0],dy=x[b][1]-x[a][1],d=Math.hypot(dx,dy)||1,s=.5*al*(d-70)/d/Math.min(N[a].deg,N[b].deg),k=N[a].deg/(N[a].deg+N[b].deg);
   v[b][0]-=dx*s*k;v[b][1]-=dy*s*k;v[a][0]+=dx*s*(1-k);v[a][1]+=dy*s*(1-k)}
  for(let i=0;i<n;i++){x[i][0]+=v[i][0]*=.6;x[i][1]+=v[i][1]*=.6}}
 return x})();
const linked=N.filter(p=>p.deg).map(p=>p.i),alone=N.filter(p=>!p.deg).map(p=>p.i);
function mapPos(){vs=1;const pad=Math.min(40,W*.05),box=[pad,12,W-pad,H-96],q=k=>{const s=linked.map(i=>base[i][k]);return[Math.min(...s),Math.max(...s)]},[x0,x1]=q(0),[y0,y1]=q(1);
 const pos=base.map(([x,y])=>[box[0]+20+(x-x0)/(x1-x0)*(box[2]-box[0]-40),box[1]+20+(y-y0)/(y1-y0)*(box[3]-box[1]-40)]);
 wide()?spread(pos,box,linked,1500):separate(pos,box,160,-1,linked,18*scale);
 alone.forEach((i,k)=>pos[i]=[W*(k+.5)/alone.length,H-68]);return pos} /* papers without links sit in a row below */
const years=[...new Set(N.map(p=>p.year))].sort();
const yearX=y=>{const pad=Math.min(56,W*.07);return pad+(y-years[0])/(years.at(-1)-years[0])*(W-2*pad)};
function timePos(){const pos=[],av=H-100,g=years.map(y=>N.filter(p=>p.year===y).sort((a,b)=>b.deg-a.deg)),name=wide()?LH+3:4;
 vs=1;for(const c of g){const d=c.reduce((s,p)=>s+2*p.r*scale,0);vs=Math.min(vs,Math.max(.3,(av-c.length*name)/d))}
 g.forEach((c,k)=>{const col=[];c.forEach((p,k)=>k%2?col.push(p):col.unshift(p));let y=(H-20)/2-col.reduce((s,p)=>s+2*R(p)+name,0)/2;
  col.forEach(p=>{y+=R(p);pos[p.i]=[yearX(years[k]),y];y+=R(p)+name})});return pos}
/* venues: boxes sized by number of papers, papers on a grid inside, oldest first */
const groups=[...N.reduce((m,p)=>m.set(p.group,[...(m.get(p.group)||[]),p]),new Map())].sort((a,b)=>(a[0]==="Other venues")-(b[0]==="Other venues")||b[1].length-a[1].length);
let cells=[];
function venuePos(){const pos=[];cells=[];const HD=20,wt=g=>g[1].length+.9;
 const split=(gs,x,y,w,h)=>{if(gs.length===1){cells.push([gs[0],x,y,w,h]);return}
  const tot=gs.reduce((s,g)=>s+wt(g),0);let best=[1e9,1,0],acc=0;for(let k=1;k<gs.length;k++){acc+=wt(gs[k-1]);const d=Math.abs(acc-tot/2);if(d<best[0])best=[d,k,acc/tot]}
  const[,k,f]=best;w>h*1.15?(split(gs.slice(0,k),x,y,w*f,h),split(gs.slice(k),x+w*f,y,w*(1-f),h)):(split(gs.slice(0,k),x,y,w,h*f),split(gs.slice(k),x,y+h*f,w,h*(1-f)))};
 const m=wide()?16:6;split(groups,m,6,W-2*m,H-52);
 const need=wide()?LH:2,grid=([g,x,y,w,h])=>{const n=g[1].length;let b=null;for(let c=1;c<=n;c++){const q=Math.ceil(n/c),s=wide()?Math.min((w-10)/c/100,((h-HD-8)/q-need)/46):Math.min((w-10)/c,(h-HD-8)/q);if(!b||s>b[0])b=[s,c,q]}return b};
 vs=1;for(const c of cells){const[,k,q]=grid(c),s=Math.min((c[3]-10)/k,(c[4]-HD-8)/q-need),mx=Math.max(...c[0][1].map(p=>p.r))*2*scale;vs=Math.min(vs,Math.max(.3,(s-2)/mx))}
 for(const c of cells){const[[,ps],x,y,w,h]=c,[,cols,rows]=grid(c),cw=c[5]=(w-10)/cols,ch=(h-HD-8)/rows;[...ps].sort((a,b)=>a.year-b.year||a.i-b.i).forEach((p,k)=>{const rw=Math.floor(k/cols),inRow=rw===rows-1?ps.length-cols*rw:cols;
   pos[p.i]=[x+5+(w-10-inRow*cw)/2+cw*(k%cols+.5),y+HD+4+ch*(rw+.5)-(wide()?LH/2:0)]})}
 return pos}
const fitName=(s,w)=>{lw(N[0]);let n=s.length;while(n>4&&ruler.measureText(cut(s,n)).width>w)n--;return cut(s,n)};
const colW=()=>wide()?Math.min(215,W*.22):0,colMax=()=>Math.floor((H-120)/33),column=ids=>wide()&&ids.length<=colMax();
function focusPos(s){const pos=mapPos();vs=wide()?Math.min(1,Math.sqrt(H*W/9500/(N[s].deg+1))):1;const p=N[s],both=new Set(p.out),L=p.out,Rr=p.in.filter(j=>!both.has(j)),cy=(H-30)/2,c=ids=>!ids.length?30:column(ids)?colW()+34:14;
 /* the fuller side gets more room; names keep a clear column on each side that has any */
 const l0=c(L),r0=W-c(Rr),a=Math.sqrt(L.length),b=Math.sqrt(Rr.length),m=R(p)+14,f=a+b?a/(a+b):.5,cx=a&&b?Math.max(l0+m+40,Math.min(r0-m-40,l0+(r0-l0)*f)):a+b?(a?Math.min(W*.72,l0+(r0-l0)*.8):Math.max(W*.28,l0+(r0-l0)*.2)):W/2;pos[s]=[cx,cy];
 const half=(ids,side)=>{const room=Math.min(side<0?cx-l0:r0-cx,(H-70)/2)-10,k0=Math.min(24*scale,(room-R(p)-14*scale)/Math.sqrt(ids.length+1));
  ids.forEach((j,k)=>{const f=(k*.618034+.5)%1,a=(f-.5)*Math.PI*.94,r=R(p)+14*scale+k0*Math.sqrt(k+1);pos[j]=[cx+side*r*Math.cos(a),cy+r*Math.sin(a)]})};
 half(L,-1);half(Rr,1);
 separate(pos,[l0-(column(L)?16:0),10,r0+(column(Rr)?16:0),H-44],80,s,[s,...L,...Rr]);
 if(wide())[[L,-1],[Rr,1]].forEach(([ids,side])=>{if(column(ids))return;const e=cx+side*(R(p)+6);
  const ex=Math.max(...ids.map(j=>Math.abs(pos[j][0]-cx))),ey=Math.max(...ids.map(j=>Math.abs(pos[j][1]-cy))),fx=Math.max(1,Math.min(2.2,((side<0?cx:W-cx)-60)/ex)),fy=Math.max(1,Math.min(1.5,(H/2-50)/ey));
  ids.forEach(j=>{pos[j][0]=cx+(pos[j][0]-cx)*fx;pos[j][1]=cy+(pos[j][1]-cy)*fy});spread(pos,side<0?[8,30,e,H-44]:[e,30,W-8,H-44],ids,1800)});
 return pos}

/* ---------- drawing ---------- */
const lines=E.map(([a,b])=>$("#adf-edges").appendChild(sv("line")));
const gs=N.map(p=>{const g=$("#adf-nodes").appendChild(sv("g",{"data-id":p.id}));p.c=g.appendChild(sv("circle",{class:"dot"}));p.h=g.appendChild(sv("circle",{class:"hit"}));
 g.onclick=()=>select(p.i);g.onpointerenter=e=>{if(e.pointerType!=="touch")hover(p.i)};g.onpointerleave=()=>hover(null);return g});
let cur=null,raf=0;
function paint(pos){cur=pos;N.forEach((p,i)=>gs[i].setAttribute("transform",`translate(${pos[i][0].toFixed(1)},${pos[i][1].toFixed(1)})`));
 E.forEach(([a,b],k)=>{const l=lines[k];l.setAttribute("x1",pos[a][0]);l.setAttribute("y1",pos[a][1]);l.setAttribute("x2",pos[b][0]);l.setAttribute("y2",pos[b][1])})}
function go(to){cancelAnimationFrame(raf);$("#adf-labels").replaceChildren();
 if(!cur||matchMedia("(prefers-reduced-motion:reduce)").matches){paint(to);labels();return}
 const from=cur.map(p=>[...p]),t0=performance.now();
 const step=t=>{const u=Math.min(1,Math.max(0,(t-t0)/650)),e=1-(1-u)**3;paint(to.map((p,i)=>[from[i][0]+(p[0]-from[i][0])*e,from[i][1]+(p[1]-from[i][1])*e]));u<1?raf=requestAnimationFrame(step):labels()};
 raf=requestAnimationFrame(step)}
function matches(p){return!q||(p.title+" "+p.short+" "+p.group+" "+p.venue+" "+p.year+" "+p.abstract).toLowerCase().includes(q)}
function classes(){const s=sel!=null&&N[sel];
 N.forEach((p,i)=>{gs[i].setAttribute("class",s?(i===sel?"sel":s.out.includes(i)?"out":s.in.includes(i)?"in":"gone"):matches(p)?"":"dim")});
 $("#adf-edges").style.opacity=view==="venue"&&!s?.5:1;
 E.forEach(([a,b],k)=>lines[k].setAttribute("class",s?(a===sel?"out":b===sel?"in":"gone"):q?"dim":""))}
function labels(){const L=$("#adf-labels");L.replaceChildren();
 if(view==="time"&&sel==null)years.forEach(y=>L.append(sv("text",{class:"year",x:yearX(y),y:22,"text-anchor":"middle"},W<560?"’"+String(y).slice(2):y)));
 if(view==="venue"&&sel==null)cells.forEach(([[g,ps],x,y,w,h])=>L.append(sv("rect",{x:x+2,y:y+2,width:w-4,height:h-4,rx:5}),sv("text",{class:"year",x:x+9,y:y+17},cut(g==="USENIX Security"&&w<150?"USENIX":g,Math.floor((w-(wide()?40:14))/7.3))+(wide()?" "+ps.length:""))));
 if(sel!=null)return focusLabels(L);
 const fit=view==="venue"?i=>{const c=cells.find(c=>c[0][1].includes(N[i]));return c[5]}:0;
 if(wide()){N.forEach((p,i)=>{if(!matches(p))return;const t=under(i);if(view!=="map"){const room=view==="time"?(W-2*Math.min(56,W*.07))/(years.length-1):fit(i);t.textContent=fitName(p.short,room-4)}L.append(t)});return}
 const boxes=N.map((p,i)=>[cur[i][0]-R(p),cur[i][1]-R(p),cur[i][0]+R(p),cur[i][1]+R(p),i]),put=view==="venue"?cells.map(([,x,y,w])=>[x,y,x+w,y+20]):[];
 const hit=(a,b)=>a[0]<b[2]&&a[2]>b[0]&&a[1]<b[3]&&a[3]>b[1];
 N.map(p=>p.i).sort(byDeg).forEach(i=>{const p=N[i];if(!p.short||q&&!matches(p))return;const w=lw(p),[x,y]=cur[i],r=R(p);
  for(const[bx,by]of[[x-w/2,y+r+3],[x-w/2,y-r-15],[x+r+4,y-6],[x-r-4-w,y-6]]){const b=[bx,by,bx+w,by+12];
   if(bx<2||bx+w>W-2||by<28&&view==="time"||by<0||by>H-52||put.some(o=>hit(b,o))||boxes.some(o=>o[4]!==i&&hit(b,o)))continue;
   put.push(b);L.append(sv("text",{x:bx,y:by+10},p.short));break}})}
const under=i=>sv("text",{class:"nm",x:cur[i][0],y:cur[i][1]+R(N[i])+11,"text-anchor":"middle"},N[i].short);
function focusLabels(L){const p=N[sel],[cx,cy]=cur[sel];
 if(wide()){const cw=colW(),both=new Set(p.out);
  [[p.out,-1],[p.in.filter(j=>!both.has(j)),1]].forEach(([ids,side])=>{if(!column(ids)){L.append(sv("text",{class:"sub",x:side<0?20:W-20,y:18,"text-anchor":side<0?"start":"end"},(side<0?"Cites ":"Cited by ")+ids.length),...ids.map(under));return}
   const pick=[...ids].sort((a,b)=>cur[a][1]-cur[b][1]),n=pick.length,edge=side<0?20+cw:W-20-cw,ch=Math.floor(cw/CH),y0=cy-(n-1)*33/2;
   pick.forEach((j,k)=>{const y=y0+k*33,a=side<0?"end":"start",[nx,ny]=cur[j];
    L.append(sv("line",{x1:edge-side*6,y1:y,x2:nx+side*R(N[j]),y2:ny}),sv("text",{class:"sub",x:edge,y:y-5,"text-anchor":a},`${ven(N[j])} · ${cited(N[j])}`));
    const t=sv("text",{class:"name",x:edge,y:y+8,"text-anchor":a},cut(N[j].title,ch));t.onclick=()=>select(j);t.onpointerenter=()=>hover(j);t.onpointerleave=()=>hover(null);L.append(t)});
   if(ids.length)L.append(sv("text",{class:"sub",x:edge,y:y0-26,"text-anchor":side<0?"end":"start"},(side<0?"Cites ":"Cited by ")+ids.length))})}
 L.append(sv("text",{x:cx,y:cy+R(p)+14,"text-anchor":"middle"},p.short))}
function hover(i){gs.forEach((g,k)=>g.classList.toggle("hover",k===i));const t=$("#adf-tip");if(i==null){t.hidden=true;return}
 const p=N[i];t.replaceChildren(p.title,el("div",{},meta(p)));t.hidden=false;const[x,y]=cur[i],r=R(p),w=t.offsetWidth,h=t.offsetHeight;
 t.style.left=Math.max(6,Math.min(W-w-6,x-w/2))+"px";t.style.top=(y-r-h-8>4?y-r-h-8:y+r+8)+"px"}

/* ---------- panel ---------- */
const item=i=>el("li",{},el("button",{onclick:()=>select(i)},el("b",{},N[i].title),el("span",{},meta(N[i]))));
function list(){const s={links:(a,b)=>byDeg(a.i,b.i),overall:(a,b)=>(b.citations??-1)-(a.citations??-1),newest:(a,b)=>b.year-a.year||b.i-a.i}[sort],r=N.filter(matches).sort(s);
 const ul=$("#adf-list");ul.replaceChildren(...r.map(p=>item(p.i)));$("#adf-count").textContent=q?(r.length?plural(r.length,"paper")+" matching":"No paper matches. Try a shorter word."):""}
function panel(){const P=$("#adf-panel");P.scrollTop=0;
 if(sel==null){const inp=el("input",{id:"adf-q",type:"search",placeholder:"Search titles, venues, abstracts","aria-label":"Search papers"});inp.value=q;
  inp.oninput=()=>{q=inp.value.trim().toLowerCase();classes();labels();list()};
  const b=(k,t)=>el("button",{"aria-pressed":sort===k,onclick:e=>{sort=k;[...e.target.parentNode.children].forEach(c=>c.setAttribute("aria-pressed",c===e.target));list()}},t);
  P.replaceChildren(el("h2",{},"How the papers cite each other"),
   el("div",{class:"mute"},`${N.length} papers from `,el("a",{href:G.source},"awesome-directed-fuzzing"),`, joined by ${E.length} citations between them. Bigger dots have more of these links. Pick one to see what it builds on and what came after. Citation counts are from Semantic Scholar, December 2026.`),
   inp,el("div",{class:"row"},b("links","Most linked"),b("overall","Most cited"),b("newest","Newest")),el("div",{id:"adf-count",class:"mute",role:"status",style:"margin-top:8px"}),el("ul",{id:"adf-list"}));list();return}
 const p=N[sel],sec=(ids,t,c)=>ids.length?[el("h3",{},el("i",{style:`background:var(--${c})`}),`${t} (${ids.length})`),el("ul",{},...ids.map(item))]:[];
 P.replaceChildren(...[el("div",{class:"mute"},ven(p)+" · "+p.year),el("h2",{tabindex:"-1"},p.title),
  el("div",{class:"mute"},(p.citations==null?"No citation count available":cited(p)+` (${p.countFrom||"Semantic Scholar"}, Dec 2026)`)+`. Within this list it cites ${p.refsKnown?p.out.length:"an unknown number of papers"} and is cited by ${p.in.length}.`),
  el("div",{class:"row links"},...p.links.map(([t,u])=>el("a",{href:u,target:"_blank",rel:"noopener"},t==="doi"?"DOI":t[0].toUpperCase()+t.slice(1))),el("a",{href:"https://scholar.google.com/scholar?q="+encodeURIComponent(`"${p.title}"`),target:"_blank",rel:"noopener"},"Google Scholar")),
  el("h3",{},"Abstract"),el("p",{class:"abs"},p.abstract),
  p.refsKnown?null:el("p",{class:"mute"},"The reference list of this paper could not be read, so its citations are missing from the map."),
  ...sec(p.out,"Papers it cites","out"),...sec(p.in,"Papers citing it","in")].filter(Boolean))}
function key(){const k=(c,t)=>el("span",{},c?el("i",{style:`background:var(--${c})`}):null,t);
 $("#adf-key").replaceChildren(...(sel==null?[el("span",{},"This list can't cover every directed fuzzing paper. Missing one? ",el("a",{href:G.source+"/pulls",target:"_blank",rel:"noopener"},"Send a pull request on GitHub"),".")]:[k("out","Papers it cites"),k("in","Papers citing it")]))}

/* ---------- state ---------- */
function render(){hover(null);classes();key();const s=sel!=null&&N[sel];
 $("#adf-bBack").hidden=!s;$("#adf-bBack").style.display=s?"":"none";$("#adf-bMap").setAttribute("aria-pressed",view==="map"&&!s);$("#adf-bTime").setAttribute("aria-pressed",view==="time"&&!s);$("#adf-bVenue").setAttribute("aria-pressed",view==="venue"&&!s);
 $("#adf-crumb").replaceChildren(...(s?["/ "+(s.short||s.title)]:[]));
 const to=s?focusPos(sel):view==="time"?timePos():view==="venue"?venuePos():mapPos();radii();go(to)}
function url(push){const u=new URL(location);u.search="";if(view!=="map")u.searchParams.set("view",view==="time"?"timeline":"venues");if(sel!=null)u.searchParams.set("paper",N[sel].id);
 try{history[push?"pushState":"replaceState"](null,"",u)}catch{}}
function set(s,v,push=true){sel=s;view=v;if(s!=null)q="";if(push)url(true);panel();render()}
function select(i){if(i===sel)return;set(i,view);if(innerWidth<=800)stage.scrollIntoView({behavior:"smooth",block:"start"})}
function read(){const u=new URLSearchParams(location.search),i=N.findIndex(p=>p.id===u.get("paper"));set(i<0?null:i,({timeline:"time",venues:"venue"})[u.get("view")]||"map",false)}
$("#adf-bMap").onclick=()=>set(null,"map");$("#adf-bTime").onclick=()=>set(null,"time");$("#adf-bVenue").onclick=()=>set(null,"venue");$("#adf-bBack").onclick=()=>set(null,view);
const find=()=>{if(sel!=null)set(null,view);$("#adf-q").focus({preventScroll:innerWidth>800})};$("#adf-bFind").onclick=find;
addEventListener("keydown",e=>{if(e.key==="Escape"&&!document.querySelector("dialog[open]")){if(sel!=null)set(null,view);else if(q){q="";panel();render()}}
 else if(e.key.toLowerCase()==="f"&&!e.metaKey&&!e.ctrlKey&&!e.altKey&&!e.target.closest("input,textarea,select,dialog,[contenteditable]")&&!document.querySelector("dialog[open]")){e.preventDefault();find()}});
addEventListener("popstate",read);
function size(){W=stage.clientWidth;H=stage.clientHeight;scale=Math.max(.5,Math.min(1.15,Math.sqrt(W*H/(980*800))));}
function radii(){N.forEach(p=>{p.c.setAttribute("r",R(p));p.h.setAttribute("r",Math.max(11,R(p)))})}
size();read();document.fonts?.ready.then(()=>{cur=null;render()});
new ResizeObserver(()=>{if(stage.clientWidth===W&&stage.clientHeight===H)return;size();cur=null;render()}).observe(stage);
if(import.meta.env.DEV)Object.assign(window,{adf:{N,R,get cur(){return cur},get W(){return W},get H(){return H},get vs(){return vs},get sel(){return sel},gs,set}});
