/* Page builders: vPicker (studios), vProj (project), vIntake (studio pages), vPub and vGroup (sections), vSites, vPeople. */
/* Studios page helpers: a studio's cover label (Design Studio 1 … Unit A), whether a programme's full name only restates its heading, and every studio slot of an intake (filed or still to add) in order */
/* Degree Interior Architecture calls its studios "Design 1 …" (Doris, S7); the others "Design Studio 1 …"; a programme with course names per semester (PROG slots, e.g. M.Arch) uses those (Doris, C.MA b) */
const slotLab=(id,pid)=>{const sl=(PROG.find(p=>p.id===pid)||{}).slots,k=+id.replace("sem-","");if(sl&&sl[k-1])return sl[k-1];
 return id.startsWith("unit-")?"Unit "+id.slice(5).toUpperCase():(pid==="ia"?"Design ":"Design Studio ")+id.replace("sem-","")};
const restates=p=>p.full.startsWith(p.lvl)&&p.full.endsWith(" "+p.name);
const slots=i=>{const st=i.studios,ids=st.some(s=>s.id==="unit-a")?["sem-1","sem-2","sem-3","sem-4","unit-a","unit-b"]:Array.from({length:i.p.n},(_,k)=>"sem-"+(k+1));
 return ids.map(id=>st.find(s=>s.id===id)||{todo:1,lab:slotLab(id,i.p.id)}).concat(st.filter(s=>!ids.includes(s.id)))};
/* an intake's studios as book covers, then its graduation show in black; used on the Studios page and on the intake page */
const covers=i=>`<ul class="sts">${slots(i).map(s=>s.todo?`<li class="todo"><a href="#${i.id}"><b>${esc(s.lab)}</b><span>to add</span></a></li>`:`<li data-k="${esc(i.code+"|"+s.id+"|"+s.title)}"><a href="#${s.sid}"><b>${esc(slotLab(s.id,i.p.id))}</b><span>${esc(s.title)}${s.sub?` <i>${esc(s.sub)}</i>`:""}</span></a></li>`).join("")}<li class="grad"><div><b>${esc(MON[i.m].slice(0,3))} ${i.y}</b><span>Graduation show <i>to come</i></span></div></li></ul>`;
/* a studio shared by two programmes (same intake, semester and title, e.g. 2603 Body and Ritual) becomes one tall cover across both rows on desktop; the lower copy keeps its place but is hidden */
const joinShared=root=>{root.querySelectorAll(".sts>li[data-k]").forEach(li=>{li.classList.remove("shtop","shbot","grow");li.style.removeProperty("--sh")});
 if(innerWidth<=900)return;const seen={};
 root.querySelectorAll(".sts>li[data-k]").forEach(li=>{const top=seen[li.dataset.k];if(!top){seen[li.dataset.k]=li;return}
  top.classList.add("shtop");li.classList.add("shbot");top.style.setProperty("--sh",(li.getBoundingClientRect().bottom-top.getBoundingClientRect().top)+"px");
  top.onmouseenter=()=>li.classList.add("grow");top.onmouseleave=()=>li.classList.remove("grow")})};
addEventListener("resize",()=>{const m=document.getElementById("sem");if(m)joinShared(m)});
function vPicker(code,yr){
 view.innerHTML=$("#t-home").innerHTML;
 const all=Object.values(INT);
 const latest=all.filter(i=>i.studios.length).sort((a,b)=>b.code.localeCompare(a.code))[0]||all[0];
 let y=yr||(code?2000+ +code.slice(0,2):latest.y), sel=code||latest.code;
 const render=()=>{
  const PAST=COMM.filter(e=>e.cat==="past-studios"),PY=[...new Set([...YEARS,...PAST.map(e=>+e.y)])].sort((a,b)=>a-b),ps=PAST.filter(e=>+e.y===y).sort((a,b)=>a.ym.localeCompare(b.ym));
  $("#years").innerHTML=PY.map(Y=>`<button class="yb" data-y="${Y}" aria-pressed="${Y===y}">${Y}</button>`).join("");
  const codes=[...new Set(all.filter(i=>i.y===y).map(i=>i.code))];
  if(!codes.includes(sel))sel=codes[0];
  const pastHTML=ps.length?`<div class="prog"><h3>Studio projects<small>Briefs, sites and student work from ${y}</small></h3><ul class="sts">${ps.map(e=>`<li><a href="#${esc(e.id)}"><b>${esc(fmtYM(e.ym))}</b><span>${esc(e.t)} <i>— ${esc(e.place||e.date)}</i></span></a></li>`).join("")}</ul></div>`:"";
  if(!codes.length){const pm=new Set(ps.map(e=>+e.ym.slice(5)));
   $("#months").innerHTML=MON.slice(1).map((m,k)=>pm.has(k+1)?`<div class="mo on"><b>${m.slice(0,3)}</b></div>`:`<div class="mo"><i>${m.slice(0,3)}</i></div>`).join("");
   $("#sem").innerHTML=`<div class="semh"><h2>${y}</h2><span class="lab">${ps.length} studio${ps.length>1?"s":""}</span></div>`+pastHTML;return}
  $("#months").innerHTML=MON.slice(1).map((m,k)=>{const c=String(y%100)+String(k+1).padStart(2,"0");return codes.includes(c)?`<button class="mo" data-c="${c}" aria-pressed="${c===sel}" aria-label="${m} ${y}"><b>${m.slice(0,3)}</b><span>${c}</span></button>`:`<div class="mo"><i>${m.slice(0,3)}</i></div>`}).join("");
  const ii=all.filter(i=>i.code===sel);
  const n=ii.reduce((a,i)=>a+i.p.n,0),f=ii.reduce((a,i)=>a+i.studios.length,0);
  $("#sem").innerHTML=`<div class="semh"><h2>${MON[+sel.slice(2)]} ${y}</h2><span class="lab">${ii.length} programme${ii.length>1?"s":""} · ${n} studios</span></div>`+ii.map(i=>`<div class="prog"><h3><a href="#${i.id}">${esc(i.p.lvl)} · ${esc(i.p.name)}</a>${restates(i.p)?"":`<small>${esc(i.p.full)}</small>`}</h3>${i.studios.length?covers(i):`<p class="none lab">Studios to come</p>`}</div>`).join("")+pastHTML;
 joinShared($("#sem"));document.fonts&&document.fonts.ready.then(()=>{const m=document.getElementById("sem");if(m)joinShared(m)});
 };
 render();
 $("#years").addEventListener("click",e=>{const b=e.target.closest("[data-y]");if(!b)return;y=+b.dataset.y;sel=null;render()});
 $("#months").addEventListener("click",e=>{const b=e.target.closest("[data-c]");if(!b)return;sel=b.dataset.c;history.replaceState(null,"","#"+sel);render()});
}
function head(crumbs,title,lede){return `<div class="wrap"><div class="g vh"><nav class="crumb lab">${crumbs.map((c,i)=>i?`<span><a href="${c[1]}">${esc(c[0])}</a></span>`:`<a href="${c[1]}">${esc(c[0])}</a>`).join("")}</nav><h1>${title}</h1>${lede?`<p class="lede">${lede}</p>`:""}</div></div>`}
function vProj(e){
 const P=e.page,c=CATS[e.cat];
 view.innerHTML=head(c.g==="studios"?[["Home","#home"],["Studios","#studios"],[String(e.y),"#studios-"+e.y]]:[["Home","#home"],[GROUPS[c.g]?.t||"Community","#"+c.g],[c.t,"#"+e.cat]],esc(e.t),esc(P.lede))+
 `<div class="wrap"><section class="s g pj"><div class="sl"><p class="no">${esc(e.date&&!/^\d{4}-\d\d$/.test(e.date)?e.date:fmtYM(e.ym))}</p><p class="tsub">${esc(e.place||"")}</p>
  <dl>${P.facts.map(f=>`<dt>${esc(f[0])}</dt><dd>${f[2]?`<span class="tbc" title="To confirm">${esc(f[1])}</span>`:f[1].includes("<span class=")?f[1]:esc(f[1])}</dd>`).join("")}</dl></div>
  <div class="c">${P.gal[0]?`<figure class="pjh"><img src="${esc(P.gal[0])}" alt="${esc(e.t)}"></figure>`:""}
  ${P.proc?`<ol class="pjp" aria-label="Process">${P.proc.map((t,k)=>`<li><a href="#${esc(e.id)}" data-st="${k}"><i>${String(k+1).padStart(2,"0")}</i>${esc(t)}</a></li>`).join("")}</ol>`:""}
  ${P.sec.map(x=>`<h3 class="exh lab"${P.proc&&P.proc.findIndex(t=>x[0].includes(t))>=0?` id="st-${P.proc.findIndex(t=>x[0].includes(t))}"`:""}>${esc(x[0])}</h3>${x[1].map(t=>`<p class="ex">${esc(t)}</p>`).join("")}`).join("")}
  ${P.quote?`<blockquote class="pjq"><p>“${esc(P.quote[0])}”</p>${P.quote[1]?`<cite class="lab">${esc(P.quote[1])}</cite>`:""}</blockquote>`:""}</div></section>
  ${P.draw?`<h3 class="exh lab pjdh">${esc(P.drawT||"Drawings")} · ${P.draw.length}</h3><div class="pjg pjd">${P.draw.map((g,k)=>`<a href="${esc(g)}" target="_blank" rel="noopener"><img src="${esc(g)}" alt="${esc(e.t)}, drawing ${k+1}" loading="lazy"></a>`).join("")}</div>`:""}
  <div class="pjg">${P.gal.slice(1).map((g,k)=>`<a href="${esc(g)}" target="_blank" rel="noopener"><img src="${esc(g)}" alt="${esc(e.t)}, image ${k+2}" loading="lazy"></a>`).join("")}</div><p class="pjb"><a class="lab" href="${c.g==="studios"?"#studios-"+e.y:"#"+esc(e.cat)}">← Back to ${esc(c.g==="studios"?"Design studios, "+e.y:c.t)}</a></p></div>`;
}
document.addEventListener("click",ev=>{const a=ev.target.closest(".pjp a");if(!a)return;ev.preventDefault();document.getElementById("st-"+a.dataset.st)?.scrollIntoView({block:"start"})});
function vStudios(){
 view.innerHTML=head([["Home","#home"],["Studios","#studios"]],"Design studios","Every intake of every programme, by year. Degree and Master programmes take students in March and September; the diplomas in January, May and September. Each intake runs its full set of studios.")+
 `<div class="wrap">${YEARS.map(y=>`<div class="yrh"><h2>${y}</h2><span class="lab">${Object.values(INT).filter(i=>i.y===y).length} intakes · ${Object.values(INT).filter(i=>i.y===y).reduce((a,i)=>a+i.p.n,0)} studios</span></div>
 <div class="scroll"><table class="cal stack"><thead><tr><th>Programme</th>${[1,3,5,9].map(m=>`<th>${MON[m]}</th>`).join("")}</tr></thead><tbody>${PROG.map(p=>`<tr><td><b>${esc(p.lvl)} · ${esc(p.name)}</b><small>${esc(p.full)} · ${p.n} studios</small></td>${[1,3,5,9].map(m=>{const i=INT[String(y%100)+String(m).padStart(2,"0")+"-"+p.id];return `<td>${i?`<a class="cell${i.studios.length?" has":""}" href="#${i.id}"><b>${i.code}</b><span>${i.studios.length?i.studios.length+" studios filed":"to add"}</span></a>`:""}</td>`}).join("")}</tr>`).join("")}</tbody></table></div>`).join("")}</div>`;
}
function vIntake(i,focus){
 const P=i.p,st=i.studios;
 const sibs=YEARS.flatMap(y=>intakesOf(y,P.id));
 let body="";
 if(st.length){
  body=`<nav aria-label="Studios" class="icov">${covers(i)}</nav>
  <div id="studioList">${st.map(s=>`
  <section class="s g" id="${s.sid}" data-y="${s.y}">
   <div class="sl"><p class="no">${esc(slotLab(s.id,P.id))}${s.id.startsWith("unit-")?" · "+esc(s.name):""}</p><h2>${esc(s.title||s.name)}</h2>${s.sub?`<p class="tsub">${esc(s.sub)}</p>`:""}<p class="code lab">${esc(s.code)} · ${esc(s.no.replace(/ · Unit [A-Z]$/,""))}</p>
    <dl><dt>Led by</dt><dd>${!s.lead?`<span class="tbc" title="To confirm">to confirm</span>`:s.leadTbc?`<span class="tbc" title="To confirm">${esc(s.lead)}</span>`:esc(s.lead)}</dd><dt>Site</dt><dd>${esc(s.site||"")}</dd>${s.trips.length?`<dt>Field trips</dt><dd><ul class="trips">${s.trips.map(t=>`<li>${esc(t.t)}</li>`).join("")}</ul></dd>`:""}${s.partners?`<dt>Partners</dt><dd>${esc(s.partners)}</dd>`:""}</dl></div>
   <div class="c">${keyMap(s)}<p class="theme">${esc(s.theme)}</p><h3 class="exh lab">Studio exploration</h3>${s.ex.map(x=>`<p class="ex">${esc(x)}</p>`).join("")}${IGS[s.id]&&i.code==="2603"&&i.p.id==="ar"?`<div class="sg">${IGS[s.id].map(g=>slider(g.imgs,g.url,g.video)).join("")}</div>`:""}${s.work&&s.work.length?`<h3 class="exh lab">Student work</h3><div class="sw">${s.work.map(w=>`<figure>${slider(w.imgs,"",false,"4/3")}<figcaption class="lab">${w.whoTbc?`<span class="tbc" title="To confirm">${esc(w.who)}</span>`:esc(w.who)}</figcaption></figure>`).join("")}</div>`:""}
</div>
  </section>`).join("")}</div>`;
 }else{
  body=`<p class="none lab icov">Studios to come</p>`;
 }
 view.innerHTML=head([["Home","#home"],["Studios","#studios"],[label(i),"#"+i.code]],`${esc(P.full)}, ${label(i)}`,`${st.length&&st.length<P.n?`${st.length} design studio${st.length>1?"s":""} so far, from this semester's briefs.${st.some(s=>s.id==="unit-a")&&!st.some(s=>s.id==="unit-b")?" Unit B of Semesters 5 and 6 is still to be added.":""}`:`${P.n} design studios. ${st.some(s=>s.id==="unit-a")?"Semesters 5 and 6 share two vertical units.":""}`} Other intakes: ${sibs.map(x=>x.id===i.id?`<b>${label(x)}</b>`:`<a href="#${x.id}">${label(x)}</a>`).join(" · ")}`)+`<div class="wrap">${body}</div>`;
 wireSliders(view);
 view.querySelectorAll(".kmap").forEach(a=>a.addEventListener("click",()=>{window.__glWantSite=a.dataset.site}));
 kmapSnap(view);
}
// Key map: a small locator of the studio's site, drawn from the outline map (MAPD, already loaded, so no extra download).
// Clicking it goes back to the home map, flown in to that site as if its dot had been clicked. Sites beyond the
// outline (Ho Chi Minh City) get a dotted line from the school to the edge, like the Collaboration lines.
const keyMap=s=>{const ids=(s.pins||[]).filter(id=>SITES[id]);if(!ids.length)return "";
 const P=([lat,lon])=>[(lon-MAPD.L0)*MAPD.K*MAPD.S,(MAPD.A1-lat)*MAPD.S],W=+MAPD.W,H=+MAPD.H;
 const pts=ids.map(id=>P(SITES[id].ll)),inside=([x,y])=>x>=0&&x<=W&&y>=0&&y<=H;
 const home=P(SITES["ucsi-bridge"].ll);
 const marks=pts.filter(inside).map(([x,y])=>`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="15"/><circle class="kh" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="34"/>`).join("");
 const far=pts.filter(p=>!inside(p)).slice(0,1).map(([x,y])=>{const k=Math.min((W-6-home[0])/(x-home[0]),y<home[1]?(home[1]-6)/(home[1]-y):1);
  return `<line x1="${home[0].toFixed(1)}" y1="${home[1].toFixed(1)}" x2="${(home[0]+(x-home[0])*k).toFixed(1)}" y2="${(home[1]+(y-home[1])*k).toFixed(1)}"/><circle cx="${home[0].toFixed(1)}" cy="${home[1].toFixed(1)}" r="7"/>`}).join("");
 const S=SITES[ids[0]],town=S.town.replace(/ \(.*\)$/,"");
 return `<a class="kmap" href="#home" data-site="${ids[0]}" data-ll="${S.ll.join(",")}" aria-label="Key map: ${esc(S.n)}. Show it on the home map."><span class="kbox"><svg viewBox="0 0 ${W} ${H}" aria-hidden="true"><path class="kn" d="${MAPD.th}"/><path class="kn" d="${MAPD.id}"/><path class="kn" d="${MAPD.sg}"/><path class="kl" d="${MAPD.my}"/>${far}${marks}</svg><i class="kdot"></i></span><span class="lab">${esc(town)}${pts.some(p=>!inside(p))?`<span class="kfar"> ↗</span>`:""}</span></a>`};
const slider=(imgs,url,video,ratio,mp4)=>{if(!imgs||!imgs.length)return "";const many=imgs.length>1;return `<div class="sl2" style="--r:${ratio||"4/5"}"><div class="track" tabindex="0">${imgs.map((src,k)=>`<div class="sld">${!k&&mp4?`<video src="${esc(mp4)}" poster="${esc(src)}" muted loop playsinline autoplay preload="metadata" aria-label="Video"></video>`:`<img src="${esc(src)}" alt="" loading="lazy">`}</div>`).join("")}</div>${many?`<button class="sb prev" aria-label="Previous">‹</button><button class="sb next" aria-label="Next">›</button><div class="dots">${imgs.map((_,k)=>`<i class="${k?"":"on"}"></i>`).join("")}</div><span class="cnt">1 / ${imgs.length}</span>`:""}</div>`};
const wireSliders=root=>root.querySelectorAll(".sl2").forEach(w=>{const t=w.querySelector(".track"),n=t.children.length;if(n<2)return;const go=d=>{const k=Math.round(t.scrollLeft/t.clientWidth);t.scrollTo({left:Math.max(0,Math.min(n-1,k+d))*t.clientWidth,behavior:"smooth"})};
 w.querySelector(".prev").addEventListener("click",()=>go(-1));w.querySelector(".next").addEventListener("click",()=>go(1));
 t.addEventListener("keydown",e=>{if(e.key==="ArrowLeft"){e.preventDefault();go(-1)}if(e.key==="ArrowRight"){e.preventDefault();go(1)}});
 t.addEventListener("scroll",()=>{const k=Math.round(t.scrollLeft/t.clientWidth);w.querySelectorAll(".dots i").forEach((d,x)=>d.classList.toggle("on",x===k));w.querySelector(".cnt").textContent=(k+1)+" / "+n},{passive:true});
 // slides on its own every 4 s while on screen; stops for good once someone uses it, and pauses on hover
 if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;
 let seen=false,hold=!!w.querySelector("video"),done=false;const tick=()=>{if(!w.isConnected){clearInterval(iv);return}if(!seen||hold||done||document.hidden)return;
  const k=Math.round(t.scrollLeft/t.clientWidth);t.scrollTo({left:(k+1>=n?0:k+1)*t.clientWidth,behavior:"smooth"})};
 const iv=setInterval(tick,4000+Math.random()*800);
 new IntersectionObserver(es=>{seen=es[0].isIntersecting},{threshold:.5}).observe(w);
 w.addEventListener("mouseenter",()=>hold=true);w.addEventListener("mouseleave",()=>hold=false);
 ["pointerdown","keydown","touchstart","wheel"].forEach(ev=>w.addEventListener(ev,()=>done=true,{passive:true}))});
const fmtYM=ym=>{const [y,m]=ym.split("-");return MON[+m]+" "+y};
// BOOKS flip in place on their card: click the right half (or →) for the next page, the left half (or ←) to go back
function flipBook(el,B){const n=B.n,src=k=>`${B.dir}/${String(k).padStart(2,"0")}.jpg`,P=el.querySelector(".fbp"),N=el.querySelector(".fbn"),pv=el.querySelector(".prev"),nx=el.querySelector(".next");
 let k=1,busy=false;const still=matchMedia("(prefers-reduced-motion: reduce)").matches;
 const set=()=>{N.textContent=`${k} / ${n}`;pv.disabled=k===1;nx.disabled=k===n;if(k<n)new Image().src=src(k+1)};
 const turn=d=>{const t=k+d;if(busy||t<1||t>n)return;
  if(still){k=t;P.querySelector("img").src=src(k);P.querySelector("img").alt="Page "+k;set();return}
  busy=true;const lf=document.createElement("div");lf.className="fbl "+(d>0?"out":"in");
  if(d>0){lf.innerHTML=`<img src="${src(k)}" alt="">`;P.querySelector("img").src=src(t)}
  else{lf.innerHTML=`<img src="${src(t)}" alt="">`}
  P.appendChild(lf);requestAnimationFrame(()=>requestAnimationFrame(()=>lf.classList.add("go")));
  setTimeout(()=>{if(d<0)P.querySelector("img").src=src(t);lf.remove();k=t;P.querySelector("img").alt="Page "+k;set();busy=false},560)};
 pv.addEventListener("click",e=>{e.stopPropagation();turn(-1)});nx.addEventListener("click",e=>{e.stopPropagation();turn(1)});
 P.addEventListener("click",e=>{const r=P.getBoundingClientRect();turn(e.clientX>r.left+r.width/2?1:-1)});
 el.addEventListener("keydown",e=>{if(e.key==="ArrowRight"){e.preventDefault();turn(1)}else if(e.key==="ArrowLeft"){e.preventDefault();turn(-1)}});
 let x0=null;P.addEventListener("touchstart",e=>{x0=e.touches[0].clientX},{passive:true});P.addEventListener("touchend",e=>{if(x0==null)return;const dx=e.changedTouches[0].clientX-x0;x0=null;if(Math.abs(dx)>30)turn(dx<0?1:-1)});
 set()}
/* tbc: fields still to confirm, e.g. "tbc":["with","d"]; shown in blue like leadTbc on studios */
const tbcF=(e,f)=>(e.tbc||[]).includes(f)?`<span class="tbc" title="To confirm">${esc(e[f])}</span>`:esc(e[f]);
const cardHTML=(e,cat)=>`<article class="card" id="c-${esc(e.id)}">${e.book?`<div class="bk fb" data-book="${esc(e.id)}" tabindex="0" role="group" aria-roledescription="book" aria-label="${esc(e.t)}, ${e.book.n} pages. Use the arrows to turn the page."><div class="fbp"><img src="${esc(e.imgs[0])}" alt="Page 1" loading="lazy"></div><button type="button" class="fbb prev" aria-label="Previous page" disabled>←</button><button type="button" class="fbb next" aria-label="Next page">→</button><span class="lab fbn">1 / ${e.book.n}</span></div>`:e.cover?`<div class="bk cov"><div class="fbp"><img src="${esc(e.imgs[0])}" alt="Cover of ${esc(e.t)}" loading="lazy"></div></div>`:e.imgs.length?slider(e.imgs,e.url,e.video,0,e.mp4):`<div class="bk nocov"><b>${esc(e.t)}</b><span class="lab">Cover to come</span></div>`}<p class="cm">${esc(fmtYM(e.ym))}${cat?"":" · "+esc(CATS[e.cat].t)}</p><h3>${e.page?`<a href="#${esc(e.id)}">${tbcF(e,"t")}</a>`:tbcF(e,"t")}</h3>${e.place||e.with?`<p class="cp">${["place","with"].filter(f=>e[f]).map(f=>tbcF(e,f)).join(" · ")}</p>`:""}${e.d?`<p class="cd">${tbcF(e,"d")}</p>`:""}${e.page?`<a class="more lab" href="#${esc(e.id)}">Open project →</a>`:""}</article>`;
// PUBLICATION: one title, and a short menu on the right; Books and Handbooks open a list of their titles
function vPub(cat,g="publication"){
 const LAB={books:"Books",handbooks:"Handbooks",press:"Featured in"},by=(a,b)=>b.ym.localeCompare(a.ym);
 const ORD=Object.keys(CATS).filter(k=>CATS[k].g===g),all=COMM.filter(e=>CATS[e.cat]&&CATS[e.cat].g===g),list=all.filter(e=>!cat||e.cat===cat).sort(by);
 const menu=Object.keys(CATS).filter(k=>CATS[k].g===g).map(k=>{const on=k===cat,items=all.filter(e=>e.cat===k).sort(by);
  const sec=g==="community"&&CATS[k].sec,first=sec&&Object.keys(CATS).find(x=>CATS[x].g===g&&CATS[x].sec===sec)===k;
  return `${first?`<li class="psec lab">${esc(sec)}</li>`:""}<li class="${on?"on":""}"><a href="#${on?g:k}" aria-current="${on?"true":"false"}"><span>${esc(LAB[k]||CATS[k].t)}</span><small>${items.length}</small><i aria-hidden="true"${g==="publication"?"":` class="dot"`}></i></a>${on&&g==="publication"&&k!=="press"?`<ol>${items.map(e=>`<li><button type="button" data-to="c-${esc(e.id)}">${esc(e.t)}</button></li>`).join("")}</ol>`:""}</li>`}).join("");
 view.innerHTML=`<div class="wrap"><div class="g vh pubh"><nav class="crumb lab"><a href="#home">Home</a><span><a href="#${g}">${esc(GROUPS[g].t)}</a></span></nav><h1>${esc(GROUPS[g].t)}</h1><ul class="pmenu">${menu}</ul></div></div>
 <div class="wrap">${list.length?[...new Set(list.map(e=>+e.y))].sort((a,b)=>b-a).map(y=>`<section class="yr"><h2 class="yl lab">${y}</h2><div class="cards sm">${list.filter(e=>+e.y===y).sort((a,b)=>ORD.indexOf(a.cat)-ORD.indexOf(b.cat)||b.ym.localeCompare(a.ym)).map(e=>cardHTML(e,cat)).join("")}</div></section>`).join(""):`<p class="empty">Nothing filed yet.</p>`}</div>`;
 wireSliders(view);
 view.querySelectorAll(".fb[data-book]").forEach(b=>flipBook(b,COMM.find(e=>e.id===b.dataset.book).book));
 view.querySelectorAll("[data-to]").forEach(b=>b.addEventListener("click",()=>{const t=document.getElementById(b.dataset.to);if(!t)return;t.classList.remove("hit");void t.offsetWidth;t.classList.add("hit");t.scrollIntoView({block:"center",behavior:"smooth"})}))}
let GY=0; // year chosen on Community / Recognition / Publication (0 = all years), kept while switching tabs
function vGroup(g,cat){
 if(g==="publication"||g==="recognition"||g==="community"||g==="courses")return vPub(cat,g);
 const G=GROUPS[g],cats=Object.entries(CATS).filter(([,c])=>c.g===g),mine=COMM.filter(e=>CATS[e.cat]&&CATS[e.cat].g===g);
 const yrs=[...new Set(mine.map(e=>+e.y))].sort((a,b)=>b-a);if(GY&&!yrs.includes(GY))GY=0;
 const inY=e=>!GY||+e.y===GY;
 const list=mine.filter(e=>inY(e)&&(!cat||e.cat===cat)).sort((a,b)=>b.ym.localeCompare(a.ym));
 const secs=[...new Set(cats.map(([,c])=>c.sec||""))];
 const cell=([k,c])=>{const n=mine.filter(e=>e.cat===k&&inY(e)).length;return `<a class="mo ct" href="#${k===cat?g:k}" aria-pressed="${k===cat}"><b>${esc(c.t)}</b><span>${n||"–"}</span></a>`};
 view.innerHTML=head([["Home","#home"],[G.t,"#"+g]].concat(cat?[[CATS[cat].t,"#"+cat]]:[]),cat?esc(CATS[cat].t):esc(G.full),cat?esc(CATS[cat].d):esc(G.d))+
 `<div class="wrap"><div class="pick gpick">
  <div class="prow"><span class="lab">Year</span><div class="years" id="gyears"><button class="yb" data-y="0" aria-pressed="${!GY}">All</button>${yrs.map(y=>`<button class="yb" data-y="${y}" aria-pressed="${y===GY}">${y}</button>`).join("")}</div></div>
  ${secs.map(sec=>`<div class="prow"><span class="lab">${esc(sec||"Type")}</span><div class="cts">${cats.filter(([,c])=>(c.sec||"")===sec).map(cell).join("")}</div></div>`).join("")}
 </div>
 ${list.length?`<div class="cards">${list.map(e=>cardHTML(e,cat)).join("")}</div>`
 :`<p class="empty">Nothing filed yet${cat?" in "+esc(CATS[cat].t.toLowerCase()):""}${GY?" in "+GY:""}.</p>`}</div>`;
 wireSliders(view);
 view.querySelectorAll(".fb[data-book]").forEach(b=>flipBook(b,COMM.find(e=>e.id===b.dataset.book).book));
 $("#gyears").addEventListener("click",e=>{const b=e.target.closest("[data-y]");if(!b)return;GY=+b.dataset.y;vGroup(g,cat)});
}
function vSites(){
 const uses={};Object.values(INT).forEach(i=>i.studios.forEach(s=>s.p.forEach((p,k)=>p.site.forEach(id=>(uses[id]=uses[id]||[]).push(`<a href="#${s.sid}">${i.code} · ${esc(s.title||s.name)}</a>`)))));
 Object.values(INT).forEach(i=>i.studios.forEach(s=>s.sites.forEach(id=>{if(!uses[id])uses[id]=[`<a href="#${s.sid}">${i.code} ${esc(s.no)}</a>`]})));
 const by={};Object.values(INT).forEach(i=>i.studios.forEach(s=>s.sites.forEach(id=>(by[id]=by[id]||new Set()).add(s.no.replace("Semesters 5–6 · ","").replace("Semester ","S")))));
 const TOWNS=[["TPG","Taiping","Perak"],["IPH","Ipoh","Perak"],["KL","Kuala Lumpur",""],["MLK","Melaka",""]];
 view.innerHTML=head([["Home","#home"],["Sites","#sites"]],"Sites","Every place the studios work in, north to south, with an id and an approximate point so each can be placed on a map.")+
 `<div class="wrap"><div class="g" style="row-gap:40px;align-items:start"><div style="grid-column:1/span 4"><ol class="route">${TOWNS.map(([t,n,st])=>`<li class="stn"><h3>${esc(n)}<small>${t}${st?" · "+esc(st):""}</small></h3><div class="stops">${Object.entries(SITES).filter(([,v])=>v.t===t).map(([id,v])=>`<a class="stop" href="#site-${id}"><span>${esc([...(by[id]||[])].join(" · "))}</span>${esc(short(id))}</a>`).join("")}</div></li>`).join("")}</ol></div>
 <div style="grid-column:5/span 8"><table class="reg stack"><thead><tr><th>Site</th><th>Town</th><th>Studios and projects</th><th>Approx. lat, lng</th></tr></thead><tbody>${Object.entries(SITES).map(([id,v])=>`<tr id="site-${id}"><td><b>${esc(v.n)}</b><br><span class="lab">${id}</span></td><td>${esc(v.town)}</td><td>${[...new Set(uses[id]||[])].join("<br>")}</td><td class="n">${v.ll[0].toFixed(4)}, ${v.ll[1].toFixed(4)}</td></tr>`).join("")}</tbody></table>
 </div></div></div>`;
}

/* the earlier People table (studio leads only), replaced by vPeople below (S10 b); unused */
function vPeopleTable(){
 const ppl={};Object.values(INT).forEach(i=>i.studios.forEach(s=>s.lead.replace(/^.*?with /,m=>m.replace(/, with /,", ")).split(/,\s*|\s+and\s+|\s+with\s+/).map(x=>x.trim()).filter(Boolean).forEach(n=>(ppl[n]=ppl[n]||[]).push(`<a href="#${s.sid}">${i.code} ${esc(s.no.replace("Semesters 5–6 · ",""))} · ${esc(s.name)}</a>`))));
 const bare=n=>n.replace(/^(?:(?:(?:Assistant|Associate|Asst\.?|Assoc\.?) )?Prof(?:essor|\.)?\s+|(?:Ms|Mr|I?Dr|Ar\.?|AP|Ts\.?|Sr)\s+)+/,"");
 const names=Object.keys(ppl).sort((a,b)=>bare(a).localeCompare(bare(b)));
 view.innerHTML=head([["Home","#home"],["People","#people"]],"People","Everyone who has led or taught a studio, A to Z, with the studios they ran. Names are as printed on the briefs.")+
 `<div class="wrap"><table class="reg stack"><thead><tr><th>Name</th><th>Studios</th></tr></thead><tbody>${names.map(n=>`<tr><td><b>${esc(n)}</b></td><td>${ppl[n].join("<br>")}</td></tr>`).join("")}</tbody></table></div>`;
}

/* People (S10 b): one entry per SABE staff member in STAFF (data/staff.js, from the UCSI SABE staff directory) who is named
   in the data: studio leads in data/studios/*.js, the staff rows of project pages in data/projects.js (Lecturers, Tutors,
   Design team …), and any other project text (Team rows, titles). A new studio or project shows up by itself.
   #people lists them A to Z; #people-<id> shows the person's role and a grid of every studio and project they're in. */
const stBare=n=>n.replace(/\s*\(.*?\)\s*/g," ").trim().replace(/^(?:(?:(?:Assistant|Associate) )?Prof(?:essor)?\s+|(?:Ms|Mr|I?Dr|Ar\.?|Ts|Sr)\s+)+/,"");
const stId=n=>stBare(n).toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");
const stSplit=l=>l.replace(/,\s*with\s+/g,", ").split(/\s*[,·]\s*|\s+and\s+|\s+with\s+/).map(x=>x.replace(/\s*\(.*?\)\s*/g," ").trim()).filter(Boolean);
const STROLE=[[/^Lecturers?\b/,"Project lecturer"],[/^Tutors?\b/,"Project tutor"],[/^Design team\b/,"Design team"]];
function staffIndex(){
 const P={};STAFF.forEach(s=>P[s.id]=Object.assign({works:[],did:new Set()},s));
 const put=(n,w,did)=>{const p=P[stId(n)];if(!p)return;p.did.add(did);if(!p.works.some(x=>x.key===w.key))p.works.push(w)};
 Object.values(INT).forEach(i=>i.studios.forEach(s=>stSplit(s.lead||"").forEach(n=>put(n,{key:s.sid,studio:1,href:"#"+s.sid,lab:slotLab(s.id,i.p.id),t:s.title||s.name,when:MON[i.m].slice(0,3)+" "+i.y,ym:i.y+"-"+String(i.m).padStart(2,"0"),img:(s.work&&s.work[0]&&s.work[0].imgs[0])||""},"Studio lead"))));
 const pw=e=>({key:e.id,href:e.page?"#"+e.id:"#"+e.cat,t:e.t,when:fmtYM(e.ym),ym:e.ym,img:e.imgs&&e.imgs[0]||"",lab:CATS[e.cat].t});
 COMM.forEach(e=>(e.page&&e.page.facts||[]).forEach(f=>{const r=!f[2]&&STROLE.find(([re])=>re.test(f[0]));if(r)stSplit(f[1]).forEach(n=>put(n,pw(e),r[1]))}));
 Object.values(P).forEach(p=>{const nm=stBare(p.name);COMM.forEach(e=>{if(!p.works.some(x=>x.key===e.id)&&JSON.stringify(e).includes(nm)){p.works.push(pw(e));p.did.add("Project team")}});p.works.sort((a,b)=>b.ym.localeCompare(a.ym))});
 return Object.values(P).filter(p=>p.works.length).sort((a,b)=>(a.rank||99)-(b.rank||99)||stBare(a.name).localeCompare(stBare(b.name)));
}
function vPeople(id){
 const all=staffIndex(),p=id&&all.find(x=>x.id===id);
 const count=p=>{const s=p.works.filter(w=>w.studio).length,j=p.works.length-s;return [s&&s+(s>1?" studios":" studio"),j&&j+(j>1?" projects":" project")].filter(Boolean).join(" · ")};
 if(!p){view.innerHTML=head([["Home","#home"],["People","#people"]],"People","Everyone at SABE who has led a studio or worked on a project: the Deputy Dean and Heads first, then A to Z. Names and roles as the UCSI SABE staff directory gives them.")+
  `<div class="wrap"><ul class="stf">${all.map(p=>`<li><details><summary><b>${esc(p.name.replace(/\s+\S+$/,""))} <span class="nw">${esc(p.name.split(/\s+/).pop())}<span class="lab n">[${p.works.length}]</span></span></b><span class="lab">${esc(p.role)}</span></summary><ul>${p.works.map(w=>`<li><a href="${esc(w.href)}"><span class="lab">${esc(w.when)}</span>${esc(w.studio?w.lab+" · "+w.t:w.t)}</a></li>`).join("")}<li class="all"><a class="lab" href="#people-${p.id}">All work →</a></li></ul></details></li>`).join("")}</ul></div>`;return}
 view.innerHTML=head([["Home","#home"],["People","#people"],[stBare(p.name),"#people-"+p.id]],esc(p.name),`${esc(p.role)}<br><span class="sub">${esc([...p.did].join(" · "))}</span>`)+
  `<div class="wrap"><p class="lab">${count(p)}</p><ul class="stw">${p.works.map(w=>`<li><a href="${esc(w.href)}">${w.img?`<span class="th"><img src="${esc(w.img)}" alt="" loading="lazy"></span>`:`<span class="th blk"><b>${esc(w.lab)}</b></span>`}<span class="lab">${esc(w.when)}${w.studio?"":" · "+esc(w.lab)}</span><span class="wt">${esc(w.studio?w.lab+" · "+w.t:w.t)}</span></a></li>`).join("")}</ul></div>`;
}
