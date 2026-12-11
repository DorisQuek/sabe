/* Shared: intakes built from the data, map points for projects, small helpers and the logo. Loads after data/. */
/* Community and commissioned projects for the map's Projects tab: {t:title, place, y:year, ll:[lat,lng], url:"#..."} */
const PROJECTS=[]; // filled from COMM entries that carry map points (pts), below COMM
// map points for the Projects tab, from COMM entries that carry pts (and optionally "to": a partner city abroad)
COMM.forEach(e=>(e.pts||[]).forEach((pt,k)=>PROJECTS.push({id:e.id,cat:e.cat,t:e.t,place:pt.n||e.place,y:e.y,ll:pt.ll,tbc:pt.tbc,url:"#"+(e.id.startsWith("cl-")||e.page?e.id:e.cat),to:k===0?e.to:null})));

/* label for a studio in map tips: intake, programme, studio */
const slab=u=>`${u.i.code} · ${PSHORT[u.i.p.id]} / ${u.s.label||(u.s.y<3?u.s.name:"Design Studio 5–6 · "+u.s.no.split("· ").pop())}`;

const INT={};
// FIRST: the earliest intake on the March/September and January/May/September calendar; semesters before it ran in January and July (S2)
const FIRST="2509";
YEARS.forEach(y=>PROG.forEach(p=>p.months.forEach(m=>{const code=String(y%100)+String(m).padStart(2,"0");const id=code+"-"+p.id;if(code<FIRST)return;
 INT[id]={id,code,y,m,p,studios:(CONTENT[id]||[]).map(s=>Object.assign({},s,{sid:id+"-"+s.id}))}})));
const intakesOf=(y,pid)=>Object.values(INT).filter(i=>i.y===y&&i.p.id===pid).sort((a,b)=>a.m-b.m);
const label=i=>`${MON[i.m]} ${i.y}`;


const esc=x=>String(x).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const short=id=>SITES[id].n.replace(/^(Site [ABC]|Zone \d) · /,"");
const $=s=>document.querySelector(s);
const view=$("#view");

/* ---------- logo ---------- */
const MARK=["M39.4 8.1A22.5 22.5 0 0 0 12 43.7L44.5 13A22.5 22.5 0 0 1 17.7 47.2","M88.4 42.4A22.5 22.5 0 1 1 95 26.5V50","M4 50V72.5A22.5 22.5 0 1 0 11.2 56","M72.5 72.5L88.4 88.4A22.5 22.5 0 1 0 83.8 92"];
const paths=MARK.map(d=>`<path d="${d}"/>`).join("");
const draw=(svg,dur,gap)=>[...svg.querySelectorAll("path")].forEach((p,i)=>{const L=p.getTotalLength();
 p.style.transition="none";p.style.strokeDasharray=L;p.style.strokeDashoffset=L;p.getBoundingClientRect();
 setTimeout(()=>{p.style.transition=`stroke-dashoffset ${dur}ms cubic-bezier(.45,0,.25,1)`;p.style.strokeDashoffset=0},i*gap)});
const bsvg=$(".logo svg");bsvg.innerHTML=paths;
$(".logo").addEventListener("mouseenter",()=>draw(bsvg,900,200));
