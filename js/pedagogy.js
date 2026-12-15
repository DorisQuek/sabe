/* Pedagogy, below the home map: plays the dean's diagrams (data/pedagogy-slides.js) slide by slide,
   with each slide's own fade and click builds, and the captions from data/pedagogy.js.
   vPedagogy(root) is called by vMap. No libraries, no images. */
(function(){
 const RM=matchMedia("(prefers-reduced-motion: reduce)").matches;
 const e=s=>String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
 const HOLD=3200,BUILD=1500,TEXT=5200; // ms a slide stays, a build stays, a slide with a caption text stays

 function part(p){
  const S=window.PEDAGOGY_SLIDES,el=document.createElement("figure");
  el.className="pgp";el.id="pg-"+p.id;
  el.innerHTML=`<figcaption class="pgl"><p class="lab">${e(p.n)}</p><h3>${e(p.title)}</h3><div class="pgcap" aria-live="polite"><p class="pgh"></p><p class="pgt"></p></div><p class="pgs lab">${p.slides.map((_,i)=>`<button type="button" data-i="${i}" aria-label="Diagram ${i+1}">${i+1}</button>`).join("")}<button type="button" class="pgr" aria-label="Play again">↻</button></p></figcaption>`+
   `<div class="pgd"><svg viewBox="0 0 960 540" role="img" aria-label="${e(p.title)}">${p.slides.map(s=>`<g class="pgsl" data-s="${s.slide}">${S[s.slide].svg}</g>`).join("")}</svg></div>`;
  const gs=[...el.querySelectorAll(".pgsl")],bt=[...el.querySelectorAll(".pgs [data-i]")];
  // the timeline: each slide, then each of its click builds
  const steps=[];p.slides.forEach((s,i)=>{const b=S[s.slide].build||[];for(let k=0;k<=b.length;k++)steps.push({i,k})});
  const parts=gs.map((g,i)=>(S[p.slides[i].slide].build||[]).map(ids=>ids.map(id=>g.querySelector(`:scope>[data-id="${id}"]`)).filter(Boolean)));
  parts.forEach(b=>b.forEach(ids=>ids.forEach(x=>x.classList.add("pgb"))));
  let at=-1,cur=-1,timer=0,done=false;
  function show(n,quick){
   const {i,k}=steps[n];
   if(i!==cur){
    const f=quick||RM?0:(window.PEDAGOGY_SLIDES[p.slides[i].slide].fade||0);
    gs.forEach((g,j)=>{g.style.transitionDuration=f+"ms";g.classList.toggle("on",j===i)});
    cur=i;const c=p.slides[i];
    el.querySelector(".pgh").textContent=c.head||"";el.querySelector(".pgt").textContent=c.text||"";
    bt.forEach((b,j)=>b.toggleAttribute("aria-current",j===i));
   }
   parts[i].forEach((ids,j)=>ids.forEach(x=>{x.style.transitionDuration=quick||RM?"0ms":"";x.classList.toggle("on",j<k)}));
   at=n;
  }
  const stop=()=>{clearTimeout(timer);timer=0};
  function next(){
   if(at>=steps.length-1){done=true;timer=0;return}
   const s=steps[at],c=p.slides[s.i],last=s.k===parts[s.i].length;
   timer=setTimeout(()=>{show(at+1);next()},!last?BUILD:(c.text?TEXT:HOLD)+(window.PEDAGOGY_SLIDES[c.slide].fade||0));
  }
  const play=n=>{stop();done=false;show(n);next()};
  // a slide number shows that diagram complete
  bt.forEach((b,j)=>b.onclick=()=>{stop();done=true;show(steps.map(s=>s.i).lastIndexOf(j),true)});
  el.querySelector(".pgr").onclick=()=>play(0);
  if(RM||!("IntersectionObserver" in window)){show(steps.length-1,true);return el}
  show(0,true);
  new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){if(!timer&&!done)play(Math.max(at,0))}else stop()}),{threshold:.45}).observe(el);
  return el;
 }

 window.vPedagogy=function(root){
  const P=window.PEDAGOGY;if(!root||!P||!window.PEDAGOGY_SLIDES)return;
  root.innerHTML=`<div class="pghd"><h2>${e(P.title)}</h2><p class="lab">${e(P.credit)}</p></div>`;
  P.parts.forEach(p=>root.appendChild(part(p)));
  // the map fills the screen and takes the wheel, so a quiet link leads down
  const mv=document.getElementById("mv");
  if(mv&&!mv.querySelector(".pgdown")){
   const a=document.createElement("button");a.type="button";a.className="pgdown";a.innerHTML=e(P.title)+'<span class="chev" aria-hidden="true">&gt;</span>';a.setAttribute("aria-label","Scroll down to "+P.title);
   ["mousedown","click","dblclick","wheel"].forEach(ev=>a.addEventListener(ev,x=>x.stopPropagation()));
   a.addEventListener("click",()=>root.scrollIntoView({behavior:RM?"auto":"smooth"}));
   mv.appendChild(a);
  }
 };
})();
