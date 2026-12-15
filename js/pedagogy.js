/* Pedagogy, below the home map: plays the dean's diagrams (data/pedagogy-slides.js) as one drawing that
   transforms from slide to slide: each circle grows, moves and changes colour into the next slide's circle,
   other marks fade in and out, and each slide's click builds appear in the deck's order. The diagrams of a part
   line up on one point (data/pedagogy.js "align"); the slide words show on the left. Plays by itself, in a loop;
   the numbers jump to a slide. vPedagogy(root) is called by vMap. No libraries, no images. */
(function(){
 const RM=matchMedia("(prefers-reduced-motion: reduce)").matches;
 const e=s=>String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
 const HOLD=3400,TEXT=6500,BUILD=1700,END=4500;   // ms a slide stays, a slide with words, a build, the last slide before the loop
 const MORPH=1500,GROW=1000;                      // ms a change between slides, a build
 const LEAF="ellipse,path,line,polygon,polyline,rect,foreignObject";

 // colours: "#rrggbb" or "none" (none keeps the colour, at no opacity)
 const rgb=h=>/^#[0-9a-f]{6}$/i.test(h||"")?[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)):null;
 const mix=(a,b,t)=>a+(b-a)*t;
 const ease=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;

 function part(p){
  const S=window.PEDAGOGY_SLIDES,el=document.createElement("figure");
  el.className="pgp";el.id="pg-"+p.id;
  el.innerHTML=`<figcaption class="pgl"><p class="lab">${e(p.n)}</p><h3>${e(p.title)}</h3><div class="pgcap" aria-live="polite"><p class="pgh"></p><p class="pgt"></p></div><p class="pgs lab">${p.slides.map((_,i)=>`<button type="button" data-i="${i}" aria-label="Diagram ${i+1}">${i+1}</button>`).join("")}<button type="button" class="pgr" aria-label="Play again">↻</button></p></figcaption>`+
   `<div class="pgd"><svg viewBox="0 0 960 540" role="img" aria-label="${e(p.title)}"><g class="pgal"></g>${p.slides.map(s=>`<g class="pgsl" data-s="${s.slide}"><g>${S[s.slide].svg}</g></g>`).join("")}<g class="pgfx"></g></svg></div>`;
  const svg=el.querySelector("svg"),fx=el.querySelector(".pgfx"),gs=[...el.querySelectorAll(".pgsl")],bt=[...el.querySelectorAll(".pgs [data-i]")];
  // the slide words are on the left: take those text boxes out of the drawing
  gs.forEach((g,i)=>(p.slides[i].hide||[]).forEach(id=>g.querySelector(`:scope>g>[data-id="${id}"]`)?.remove()));
  let steps=[];p.slides.forEach((s,i)=>{const b=S[s.slide].build||[];for(let k=0;k<=b.length;k++)steps.push({i,k})});
  let atoms=[],ready=false;

  // measure once the drawing is on the page: line the slides up, then note every mark's place and colour
  function setup(){
   if(ready)return true;
   const base=fx.getScreenCTM();if(!base||!svg.getBoundingClientRect().width)return false;
   let inv=base.inverse();const M=x=>inv.multiply(x.getScreenCTM());
   const geo=x=>{const m=M(x),b=x.getBBox(),cx=b.x+b.width/2,cy=b.y+b.height/2;return {x:m.a*cx+m.c*cy+m.e,y:m.b*cx+m.d*cy+m.f,rx:Math.abs(m.a)*b.width/2,ry:Math.abs(m.d)*b.height/2}};
   let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;
   gs.forEach(g=>{
    const es=[...g.querySelectorAll("ellipse")];let a=null;
    if(p.align==="common"){const ps=[...g.querySelectorAll("path")].filter(x=>(x.getAttribute("fill")||"none")!=="none").map(geo);a=ps.sort((u,v)=>u.rx*u.ry-v.rx*v.ry)[0]}
    else if(es.length){const q=es.map(geo).sort((u,v)=>u.rx-v.rx);a=p.align==="middle"?q[q.length-1]:q[0]}
    const dx=a?480-a.x:0,dy=a?270-a.y:0;g.firstChild.setAttribute("transform",`translate(${dx.toFixed(2)} ${dy.toFixed(2)})`);
    // the extent of what is drawn: shapes by their outline, words by the words themselves (not their padded boxes)
    const ext=(X0,Y0,X1,Y1)=>{x0=Math.min(x0,X0);y0=Math.min(y0,Y0);x1=Math.max(x1,X1);y1=Math.max(y1,Y1)};
    g.querySelectorAll("ellipse,path,line,polygon,polyline").forEach(x=>{if(x.closest("defs,clipPath"))return;const q=geo(x);ext(q.x-q.rx,q.y-q.ry,q.x+q.rx,q.y+q.ry)});
    g.querySelectorAll("foreignObject span").forEach(x=>{const r=x.getBoundingClientRect();if(!r.width)return;
     const P=(px,py)=>{const pt=new DOMPoint(px,py).matrixTransform(inv);return [pt.x,pt.y]};const [a0,b0]=P(r.left,r.top),[a1,b1]=P(r.right,r.bottom);ext(a0,b0,a1,b1)});
   });
   // a view that holds every slide, centred on the point they line up on
   const hw=Math.max(480,480-x0,x1-480)+12,hh=Math.max(270,270-y0,y1-270)+12,ar=16/9;
   let w=2*hw,h=2*hh;if(w/h<ar)w=h*ar;else h=w/ar;
   svg.setAttribute("viewBox",`${(480-w/2).toFixed(1)} ${(270-h/2).toFixed(1)} ${w.toFixed(1)} ${h.toFixed(1)}`);
   inv=fx.getScreenCTM().inverse(); // the view changed: measure again in its units
   atoms=[];
   gs.forEach((g,i)=>{const builds=S[p.slides[i].slide].build||[];
    g.querySelectorAll(LEAF).forEach(x=>{if(x.closest("defs,clipPath,foreignObject")!==null&&x.tagName!=="foreignObject")return;if(x.parentElement.closest("foreignObject"))return;
     let o=x;while(o.parentElement&&o.parentElement.parentElement!==g)o=o.parentElement;
     const id=o.getAttribute("data-id"),bk=builds.findIndex(ids=>ids.includes(id));
     const A={el:x,i,bk:bk<0?0:bk+1,ell:x.tagName==="ellipse"};
     if(A.ell){Object.assign(A,geo(x));const f=x.getAttribute("fill"),s=x.getAttribute("stroke");
      A.fc=rgb(f)||rgb(s)||[0,0,0];A.fa=rgb(f)?+(x.getAttribute("fill-opacity")||1):0;
      A.sc=rgb(s)||A.fc;A.sa=rgb(s)?+(x.getAttribute("stroke-opacity")||1):0;A.sw=+(x.getAttribute("stroke-width")||1)*Math.abs(M(x).a);A.da=x.getAttribute("stroke-dasharray")||""}
     x.style.opacity=0;atoms.push(A)})});
   // a slide whose first moment shows nothing (all of it builds in) starts at its first build
   steps=steps.filter(s=>atoms.some(a=>a.i===s.i&&a.bk<=s.k));
   ready=true;return true;
  }

  const vis=n=>{const {i,k}=steps[n];return atoms.filter(a=>a.i===i&&a.bk<=k)};
  let cur=-1,raf=0,clones=[];
  const finish=()=>{cancelAnimationFrame(raf);raf=0;clones.forEach(c=>c.remove());clones=[];if(cur>=0)atoms.forEach(a=>{a.el.style.transition="none";a.el.style.opacity=0});if(cur>=0)vis(cur).forEach(a=>a.el.style.opacity=1)};

  // go to step n; the circles of the step before change into the circles of this one
  function show(n,quick){
   if(!setup())return;
   const from=cur>=0?vis(cur):[],to=vis(n);finish();
   const {i}=steps[n],c=p.slides[i];
   // the words on the left: this slide's, or the last words shown in this part
   let w=c;for(let j=i;j>=0&&!w.text&&!w.head;j--)w=p.slides[j];
   el.querySelector(".pgh").textContent=w.head||"";el.querySelector(".pgt").textContent=w.text||"";
   bt.forEach((b,j)=>b.toggleAttribute("aria-current",j===i));
   const same=cur>=0&&steps[cur].i===i;cur=n;
   if(quick||RM||!from.length){atoms.forEach(a=>{a.el.style.transition="none";a.el.style.opacity=0});to.forEach(a=>a.el.style.opacity=1);return}
   const dur=same?GROW:MORPH,keep=to.filter(a=>from.includes(a)),gone=from.filter(a=>!to.includes(a)),come=to.filter(a=>!from.includes(a));
   // marks that are not circles fade out, then in
   gone.filter(a=>!a.ell).forEach(a=>{a.el.style.transition=`opacity ${dur*.4}ms ease`;a.el.style.opacity=0});
   come.filter(a=>!a.ell).forEach(a=>{a.el.style.transition=`opacity ${dur*.5}ms ease ${dur*.45}ms`;a.el.style.opacity=1});
   // circles: pair each new circle with the nearest old one of about its size
   const og=gone.filter(a=>a.ell),nw=come.filter(a=>a.ell),pairs=[],used=new Set(),got=new Set();
   const cost=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y)+Math.abs(a.rx-b.rx)*1.5;
   og.flatMap(a=>nw.map(b=>[cost(a,b),a,b])).sort((u,v)=>u[0]-v[0]).forEach(([,a,b])=>{if(used.has(a)||got.has(b))return;used.add(a);got.add(b);pairs.push([a,b])});
   // a new circle with no partner grows out of the nearest circle already there (or from its own centre)
   const anchors=keep.filter(a=>a.ell).concat(pairs.map(q=>q[1]));
   nw.filter(b=>!got.has(b)).forEach(b=>{const n0=anchors.slice().sort((u,v)=>cost(u,b)-cost(v,b))[0];
    pairs.push([n0&&!same?{...n0}:{...b,rx:n0&&Math.hypot(n0.x-b.x,n0.y-b.y)<b.rx?Math.min(n0.rx,b.rx):0,ry:n0&&Math.hypot(n0.x-b.x,n0.y-b.y)<b.rx?Math.min(n0.ry,b.ry):0,fa:0,sa:0},b])});
   // an old circle with no partner shrinks away
   og.filter(a=>!used.has(a)).forEach(a=>pairs.push([a,{...a,rx:a.rx*.6,ry:a.ry*.6,fa:0,sa:0}]));
   og.forEach(a=>{a.el.style.transition="none";a.el.style.opacity=0});keep.forEach(a=>a.el.style.opacity=1);
   const NS="http://www.w3.org/2000/svg";
   clones=pairs.map(([a,b])=>{const c=document.createElementNS(NS,"ellipse");c.setAttribute("stroke-dasharray",b.da||a.da||"");fx.appendChild(c);return {c,a,b}}).map(o=>Object.assign(o.c,{_o:o}));
   const t0=performance.now();
   const draw=now=>{const t=Math.min(1,(now-t0)/dur),k=ease(t);
    clones.forEach(c=>{const {a,b}=c._o,v=(p,q)=>mix(p,q,k).toFixed(2),col=(p,q)=>`rgb(${p.map((x,j)=>Math.round(mix(x,q[j],k))).join(",")})`;
     c.setAttribute("cx",v(a.x,b.x));c.setAttribute("cy",v(a.y,b.y));c.setAttribute("rx",v(a.rx,b.rx));c.setAttribute("ry",v(a.ry,b.ry));
     c.setAttribute("fill",col(a.fc,b.fc));c.setAttribute("fill-opacity",v(a.fa,b.fa));
     c.setAttribute("stroke",col(a.sc,b.sc));c.setAttribute("stroke-opacity",v(a.sa,b.sa));c.setAttribute("stroke-width",v(a.sw,b.sw))});
    if(t<1)raf=requestAnimationFrame(draw);else{raf=0;finish()}};
   raf=requestAnimationFrame(draw);
  }

  // plays by itself, in a loop, while it is on screen
  let timer=0,on=false;
  const stop=()=>{clearTimeout(timer);timer=0};
  function next(){stop();if(!on)return;
   const s=steps[cur],c=p.slides[s.i],last=s.k===(S[c.slide].build||[]).length;
   const wait=cur===steps.length-1?END:!last?BUILD:(c.text?TEXT:HOLD);
   timer=setTimeout(()=>{show((cur+1)%steps.length);next()},wait);
  }
  bt.forEach((b,j)=>b.onclick=()=>{show(steps.map(s=>s.i).lastIndexOf(j),RM);next()});
  el.querySelector(".pgr").onclick=()=>{show(0,true);next()};
  const start=()=>{if(RM||!("IntersectionObserver" in window)){show(steps.length-1,true);return}
   show(cur<0?0:cur,cur<0);
   new IntersectionObserver(es=>es.forEach(x=>{on=x.isIntersecting;if(on){if(!timer)next()}else stop()}),{threshold:.35}).observe(el)};
  el._start=start;
  return el;
 }

 window.vPedagogy=function(root){
  const P=window.PEDAGOGY;if(!root||!P||!window.PEDAGOGY_SLIDES)return;
  root.innerHTML=`<div class="pghd"><h2>${e(P.title)}</h2><p class="lab">${e(P.credit)}</p></div>`;
  const els=P.parts.map(p=>root.appendChild(part(p)));
  // measuring needs the drawings laid out: start once the fonts and layout have settled
  const go=()=>els.forEach(x=>x._start());
  (document.fonts&&document.fonts.ready?document.fonts.ready:Promise.resolve()).then(()=>requestAnimationFrame(go));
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
