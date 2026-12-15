/* Home map: vMap (outline SVG map) and glMap (zoomable MapLibre map). */
function vMap(){
 view.innerHTML=$("#t-map").innerHTML;
 window.vPedagogy&&vPedagogy($("#pedagogy"));
 const mv=$("#mv"),tip=$("#tip");
 const P=(lat,lon)=>[(lon-MAPD.L0)*MAPD.K*MAPD.S,(MAPD.A1-lat)*MAPD.S];
 const uses={};Object.values(INT).forEach(i=>i.studios.forEach(s=>(s.pins||[]).forEach(id=>{if(id&&SITES[id])(uses[id]=uses[id]||[]).push({i,s})})));
 const ids=Object.keys(SITES).filter(id=>uses[id]);
 const pts=ids.map(id=>P(...SITES[id].ll));
 const x0=Math.min(...pts.map(p=>p[0])),x1=Math.max(...pts.map(p=>p[0])),y0=Math.min(...pts.map(p=>p[1])),y1=Math.max(...pts.map(p=>p[1]));
 const svgNS="http://www.w3.org/2000/svg";
 mv.insertAdjacentHTML("afterbegin",`<svg aria-label="Map of the places the studios have worked" role="img"><path class="nb" d="${MAPD.th}"/><path class="nb" d="${MAPD.id}"/><path class="nb" d="${MAPD.sg}"/><path class="land" d="${MAPD.my}"/>${ids.map((id,k)=>`<g class="site-d" data-id="${id}" tabindex="0" role="link" aria-label="${esc(SITES[id].n)}"><circle class="hit" cx="${pts[k][0]}" cy="${pts[k][1]}" r="5"/><circle class="halo" cx="${pts[k][0]}" cy="${pts[k][1]}" r="4.2"/><circle class="dot" cx="${pts[k][0]}" cy="${pts[k][1]}" r="1.9"/></g>`).join("")}</svg>`);
 const svg=mv.querySelector("svg");
 const fit=()=>{const W=mv.clientWidth,H=mv.clientHeight;if(!W||!H)return;
  const pad=W<700?32:58;let w=(x1-x0)+pad*2,h=(y1-y0)+pad*2,cx=(x0+x1)/2,cy=(y0+y1)/2;
  if(w/h<W/H)w=h*W/H;else h=w*H/W;
  svg.setAttribute("viewBox",`${cx-w/2} ${cy-h/2} ${w} ${h}`)};
 fit();if(window.__mro)window.__mro.disconnect();window.__mro=new ResizeObserver(fit);window.__mro.observe(mv);
 const when=id=>[...new Map(uses[id].map(u=>[u.i.code,u.i])).values()].sort((a,b)=>a.code.localeCompare(b.code));
 const gs=[...mv.querySelectorAll(".site-d")];
 const show=g=>{const id=g.dataset.id,r=g.querySelector(".dot").getBoundingClientRect(),m=mv.getBoundingClientRect();
  const cx=r.left+r.width/2,cy=r.top+r.height/2;
  const grp=[g,...gs.filter(x=>{if(x===g)return false;const q=x.querySelector(".dot").getBoundingClientRect();return Math.hypot(q.left+q.width/2-cx,q.top+q.height/2-cy)<8})];
  tip.innerHTML=grp.map(x=>{const id=x.dataset.id;
   const rows=[...new Map(uses[id].map(u=>[u.s.sid,u])).values()].sort((a,b)=>a.s.sid.localeCompare(b.s.sid));
   return `<div><b>${esc(PINLOC[id]||SITES[id].n)}</b>`+rows.map(u=>`<i>${esc(u.s.title||"")}</i><span>${esc(slab(u))}</span>`).join("")+`</div>`}).join("");
  tip.style.left=(r.left+r.width/2-m.left)+"px";tip.style.top=(r.top+r.height/2-m.top)+"px";
  const flip=r.left-m.left>m.width-220;tip.style.transform=flip?"translate(calc(-100% - 14px),-50%)":"translate(14px,-50%)";
  mv.querySelectorAll(".site-d.on").forEach(x=>x!==g&&x.classList.remove("on"));g.classList.add("on");tip.classList.add("on");mv.classList.add("hov")};
 const hide=()=>{cur=null;tip.classList.remove("on");mv.classList.remove("hov");mv.querySelectorAll(".site-d.on").forEach(x=>x.classList.remove("on"))};
 let cur=null;
 const near=e=>{let best=null,bd=14;gs.forEach(g=>{const r=g.querySelector(".dot").getBoundingClientRect(),d=Math.hypot(r.left+r.width/2-e.clientX,r.top+r.height/2-e.clientY);if(d<bd){bd=d;best=g}});return best};
 svg.addEventListener("mousemove",e=>{const g=near(e);if(g===cur)return;cur=g;g?show(g):hide()});
 svg.addEventListener("mouseleave",hide);
 svg.addEventListener("click",e=>{const g=near(e);if(g)go(g)});
 const go=g=>{const u=uses[g.dataset.id];const codes=new Set(u.map(x=>x.i.code));location.hash=u.length===1||codes.size===1&&new Set(u.map(x=>x.s.sid)).size===1?u[0].s.sid:[...codes].sort()[0]};
 mv.querySelectorAll(".site-d").forEach(g=>{g.addEventListener("focus",()=>show(g));g.addEventListener("blur",hide);
  g.addEventListener("keydown",e=>{if(e.key==="Enter"){e.preventDefault();go(g)}})});
 glMap(mv,ids,uses);
}
/* ---------- zoomable map ----------
   The SVG map above shows at once. If map-key.js gives a MapTiler key, MapLibre loads and a zoomable map of the
   same sites fades in over it: hover a dot for its studios, click to open them, double-click to zoom in close,
   double-click again to zoom back out. Without the key (or offline) the SVG map simply stays. */
const ML="https://unpkg.com/maplibre-gl@4.7.1/dist/maplibre-gl";
let mlP=null,keyP=null;
const loadKey=()=>keyP||(keyP=new Promise(res=>{if(window.MAPTILER_KEY!==undefined)return res(window.MAPTILER_KEY);
 const sc=document.createElement("script");sc.src="map-key.js?v="+window.BUILD;sc.onload=()=>res(window.MAPTILER_KEY||"");sc.onerror=()=>res("");document.head.appendChild(sc)}));
const loadML=()=>mlP||(mlP=new Promise((res,rej)=>{if(window.maplibregl)return res();
 const l=document.createElement("link");l.rel="stylesheet";l.href=ML+".css";document.head.insertBefore(l,document.querySelector('link[href^="css/style.css"]')) /* before the site styles, so ours win */;
 const sc=document.createElement("script");sc.src=ML+".js";sc.onload=res;sc.onerror=rej;document.head.appendChild(sc)}));
/* ---------- key maps on studio pages ----------
   Each studio's key map starts as the outline drawing (instant, no download). If the map key and MapLibre load, one
   small hidden map draws a real snippet of each site's area (roads, rivers, coast; about 20 km across) in the page's
   light or dark colours and swaps it in as a picture. Pictures are kept for the visit, so each site is drawn once. */
const KM={cache:{},busy:null};
const kmStyle=(KEY,dark)=>{const T=id=>`https://api.maptiler.com/tiles/${id}/tiles.json?key=${encodeURIComponent(KEY)}`;
 const c=dark?{land:"#1d1d1b",sea:"#111110",water:"#111110",road:"#363633",major:"#4e4e4a",green:"#1f201d"}:{land:"#efeee9",sea:"#ffffff",water:"#ffffff",road:"#d9d8d1",major:"#b9b8b0",green:"#e9eae2"};
 return {version:8,sources:{o:{type:"vector",url:T("v3")},c:{type:"vector",url:T("countries")}},layers:[
  {id:"sea",type:"background",paint:{"background-color":c.sea}},
  {id:"land",type:"fill",source:"c","source-layer":"administrative",filter:["==",["get","level"],0],paint:{"fill-color":c.land}},
  {id:"green",type:"fill",source:"o","source-layer":"landcover",filter:["in",["get","class"],["literal",["wood","forest"]]],paint:{"fill-color":c.green}},
  {id:"water",type:"fill",source:"o","source-layer":"water",paint:{"fill-color":c.water}},
  {id:"river",type:"line",source:"o","source-layer":"waterway",paint:{"line-color":c.water,"line-width":1.2}},
  {id:"roads",type:"line",source:"o","source-layer":"transportation",filter:["in",["get","class"],["literal",["primary","secondary"]]],paint:{"line-color":c.road,"line-width":.6}},
  {id:"major",type:"line",source:"o","source-layer":"transportation",filter:["in",["get","class"],["literal",["motorway","trunk"]]],paint:{"line-color":c.major,"line-width":1.1}}]}};
async function kmapSnap(root){
 const links=[...root.querySelectorAll(".kmap[data-ll]")];if(!links.length)return;
 const dark=matchMedia("(prefers-color-scheme: dark)").matches&&document.documentElement.dataset.theme!=="light"||document.documentElement.dataset.theme==="dark";
 const put=(a,url)=>{const b=a.querySelector(".kbox");if(!b||b.querySelector("img"))return;const im=new Image();im.alt="";im.src=url;im.onload=()=>b.classList.add("real");b.appendChild(im)};
 const todo=links.filter(a=>{const u=KM.cache[a.dataset.ll+(dark?"d":"l")];if(u)put(a,u);return !u});if(!todo.length)return;
 const KEY=(await loadKey()||"").trim();if(!KEY)return;
 try{await loadML()}catch(e){return}
 if(KM.busy)await KM.busy;let done;KM.busy=new Promise(r=>done=r);
 const box=document.createElement("div");box.style.cssText="position:fixed;left:-9999px;top:0;width:224px;height:250px";document.body.appendChild(box);
 const map=new maplibregl.Map({container:box,style:kmStyle(KEY,dark),center:[0,0],zoom:9,interactive:false,attributionControl:false,preserveDrawingBuffer:true,pixelRatio:1,fadeDuration:0});
 try{await new Promise((res,rej)=>{map.once("load",res);map.once("error",rej);setTimeout(()=>rej("slow"),12000)});
  for(const a of todo){if(!a.isConnected)continue;const k=a.dataset.ll+(dark?"d":"l");
   if(!KM.cache[k]){const [lat,lng]=a.dataset.ll.split(",").map(Number);map.jumpTo({center:[lng,lat],zoom:+(a.dataset.z||9.6)});
    await new Promise(r=>{map.once("idle",r);setTimeout(r,8000)});KM.cache[k]=map.getCanvas().toDataURL("image/png")}
   put(a,KM.cache[k])}
 }catch(e){}finally{map.remove();box.remove();done();KM.busy=null}}
async function glMap(mv,ids,uses){
 // Coming back to the home page: put the same map back at once (before any waiting, so the drawn map and its
 // labels never flash). From the SABE logo it returns to the opening view; otherwise to the site you left from.
 if(window.__gl){mv.querySelector("svg")?.remove();mv.prepend(window.__glBox);window.__gl.resize();window.__glRO.disconnect();window.__glRO.observe(mv);
  const home=window.__glWantHome,site=window.__glWantSite;window.__glWantHome=false;window.__glWantSite=null;window.__glHome?.(home&&!site?1400:0);window.__glMode?.();
  if(site&&SITES[site])window.__glFocus?.(site); // from a studio page's key map: fly in to its site
  return}
 const KEY=(await loadKey()||"").trim();if(!KEY||!ids.length)return;
 try{await loadML()}catch(e){return}
 if(!document.body.contains(mv))return;
 // First visit: fade the drawn map out while the zoomable map loads, so the two never show on top of each other.
 const svg=mv.querySelector("svg");if(svg){svg.style.transition="opacity .3s";svg.style.opacity="0"}
 const MV=()=>document.getElementById("mv")||mv;
 const T=id=>`https://api.maptiler.com/tiles/${id}/tiles.json?key=${encodeURIComponent(KEY)}`;
 const lvl0=["==",["get","level"],0],my=["==",["get","iso_a2"],"MY"];
 const style={version:8,sources:{c:{type:"vector",url:T("countries"),promoteId:{administrative:"code"}},o:{type:"vector",url:T("v3")}},layers:[
  {id:"sea",type:"background",paint:{"background-color":"#121212"}},
  {id:"land",type:"fill",source:"c","source-layer":"administrative",filter:lvl0,paint:{"fill-color":["case",my,"#1b1b1a","#151514"]}},
  {id:"inland",type:"fill",source:"o","source-layer":"water",minzoom:9,paint:{"fill-color":"#121212"}},
  {id:"roads",type:"line",source:"o","source-layer":"transportation",minzoom:9,filter:["!=",["get","class"],"ferry"],
   paint:{"line-color":"#e9e8e3","line-opacity":["interpolate",["linear"],["zoom"],9,.04,13,.09,17,.14],"line-width":["interpolate",["linear"],["zoom"],9,.3,14,.7,18,2]}},
  {id:"buildings",type:"fill",source:"o","source-layer":"building",minzoom:14,paint:{"fill-color":"#e9e8e3","fill-opacity":.05,"fill-outline-color":"rgba(233,232,227,.14)"}},
  {id:"coast-nb",type:"line",source:"c","source-layer":"administrative",filter:["all",lvl0,["!",my]],paint:{"line-color":"#262624","line-width":.6}},
  {id:"coast",type:"line",source:"c","source-layer":"administrative",filter:["all",lvl0,my],paint:{"line-color":"#4a4a46","line-width":["interpolate",["linear"],["zoom"],5,.7,12,1.1,16,1.5]}}]};
 const ll=id=>[SITES[id].ll[1],SITES[id].ll[0]];
 // Opening view: the whole of Malaysia, Peninsula and Borneo, framed under the logo and links.
 // (on a phone, too narrow for both, it opens on the Peninsula, where the sites are)
 const b=MV().clientWidth<700?new maplibregl.LngLatBounds([99.7,1.3],[104.4,6.7]):new maplibregl.LngLatBounds([99.6,0.85],[119.3,7.4]);
 const pad=()=>MV().clientWidth<700?{top:120,bottom:150,left:16,right:16}:{top:150,bottom:70,left:110,right:110};
 const box=document.createElement("div");box.className="glmap";mv.prepend(box);window.__glBox=box;
 const map=new maplibregl.Map({container:box,style,bounds:b,fitBoundsOptions:{padding:pad(),maxZoom:9},maxBounds:[[92,-6],[127,14]],
  attributionControl:false,dragRotate:false,pitchWithRotate:false,doubleClickZoom:false});
 window.__gl=map;map.touchZoomRotate.disableRotation();
 map.addControl(new maplibregl.NavigationControl({showCompass:false}),"bottom-right");
 map.addControl(new maplibregl.AttributionControl({compact:true}),"bottom-right");
 // Tabs: Studios (design studio sites, ·) and Projects (community and commissioned projects, ×; listed in PROJECTS)
 const tabs=document.createElement("div");tabs.className="gtabs";tabs.setAttribute("aria-label","Show on the map");
 tabs.innerHTML=`<button type="button" data-l="studio" aria-pressed="true"><em>·</em>Studios</button><button type="button" data-l="project" aria-pressed="true"><em>×</em>Projects</button><button type="button" data-l="collab" aria-pressed="true"><em>⇢</em>Collaboration</button>`;
 box.appendChild(tabs);
 const coOn=()=>tabs.querySelector("[data-l=collab]").getAttribute("aria-pressed")==="true";
 const setLayers=()=>{const on=k=>tabs.querySelector(`[data-l=${k}]`).getAttribute("aria-pressed")==="true";const st=on("studio"),pr=on("project"),co=on("collab");
  box.classList.toggle("ls",!pr);box.classList.toggle("lp",!st);box.classList.toggle("lc",!co);window.__glLines?.(co?null:0);window.__glCollab?.(co);$("#tip")?.classList.remove("on")};
 tabs.addEventListener("click",e=>{const t=e.target.closest("button");if(!t)return;
  t.setAttribute("aria-pressed",String(t.getAttribute("aria-pressed")!=="true"));
  if(![...tabs.querySelectorAll("button")].some(b=>b.getAttribute("aria-pressed")==="true"))t.setAttribute("aria-pressed","true"); // never all off
  setLayers()});
 ["mousedown","click","dblclick","wheel"].forEach(ev=>tabs.addEventListener(ev,e=>e.stopPropagation()));
 // never zoom out further than this view
 const fitAll=()=>{map.resize();map.setMinZoom(null);map.fitBounds(b,{padding:pad(),maxZoom:9,duration:0});map.setMinZoom(map.getZoom()-.3)};
 let loaded=false;
 map.once("load",()=>{loaded=true;fitAll();box.classList.add("on");svg?.remove()});
 // if the map cannot load (offline, key refused), bring the drawn map back
 // Slow start (busy or background tab): after 8 s show the drawn map again, but keep the zoomable map loading;
 // it takes over the moment it is ready. Only if the map reports an error before loading is it removed.
 let failed=false;map.on("error",()=>{if(!loaded)failed=true});
 setTimeout(()=>{if(loaded||!svg)return;svg.style.opacity="1";
  if(failed&&document.body.contains(box)){box.remove();window.__gl=null;window.__glBox=null;map.remove()}},8000);
 const go=id=>{const u=uses[id];const codes=new Set(u.map(x=>x.i.code));location.hash=u.length===1||codes.size===1&&new Set(u.map(x=>x.s.sid)).size===1?u[0].s.sid:[...codes].sort()[0]};
 const els={};
 const show=id=>{const tip=$("#tip"),mv=MV(),el=els[id],r=el.getBoundingClientRect(),m=mv.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2;
  const one=uses[id].length&&uses[id].every(u=>u.s.one)&&new Set(uses[id].map(u=>u.s.sid)).size===1?uses[id][0].s:null;
  const sibs=one?Object.keys(els).filter(x=>uses[x]?.some(u=>u.s.sid===one.sid)):[id];
  const grp=[id];
  if(one){const u=uses[id][0];tip.innerHTML=`<div><b>${esc(one.site||PINLOC[id])}</b><i>${esc(one.title||"")}</i><span>${esc(slab(u))}</span></div>`;
   Object.entries(els).forEach(([x,e])=>e.classList.toggle("on",sibs.includes(x)));tip.classList.add("on");mv.classList.add("hov");placeTip(el,sibs.map(x=>els[x]));return}
  tip.innerHTML=grp.map(x=>{const rows=[...new Map(uses[x].map(u=>[u.s.sid,u])).values()].sort((a,c)=>a.s.sid.localeCompare(c.s.sid));
   return `<div><b>${esc(PINLOC[x]||SITES[x].n)}</b>`+rows.map(u=>`<i>${esc(u.s.title||"")}</i><span>${esc(slab(u))}</span>`).join("")+`</div>`}).join("");
  Object.values(els).forEach(e=>e.classList.toggle("on",e===el));tip.classList.add("on");mv.classList.add("hov");placeTip(el)};
 // put the hover label where it covers the fewest dots and ×: right, left, above, below or a corner, inside the map
 const placeTip=(el,skip=[])=>{const tip=$("#tip"),m=MV().getBoundingClientRect(),r=el.getBoundingClientRect(),cx=r.left+r.width/2-m.left,cy=r.top+r.height/2-m.top;
  tip.style.transform="none";tip.style.left="0px";tip.style.top="0px";const w=tip.offsetWidth,h=tip.offsetHeight,g=12;
  const marks=[...MV().querySelectorAll(".gd,.gx")].filter(x=>x!==el&&!skip.includes(x)&&getComputedStyle(x).visibility!=="hidden").map(x=>{const q=x.getBoundingClientRect();return [q.left-m.left+6,q.top-m.top+6,q.right-m.left-6,q.bottom-m.top-6]}).filter(q=>q[2]>q[0]);
  const C=[];[g,g+24,g+56].forEach(d=>C.push([cx+d,cy-h/2],[cx-d-w,cy-h/2],[cx-w/2,cy-d-h],[cx-w/2,cy+d],[cx+d,cy-h-d/2],[cx+d,cy+d/2],[cx-d-w,cy-h-d/2],[cx-d-w,cy+d/2]));
  let best=C[0],bs=1e9;C.forEach(([x,y],k)=>{let sc=k*.01;marks.forEach(q=>{if(q[0]<x+w&&q[2]>x&&q[1]<y+h&&q[3]>y)sc+=1});
   if(x<8||y<70||x+w>m.width-8||y+h>m.height-8)sc+=5;if(sc<bs){bs=sc;best=[x,y]}});
  tip.style.left=best[0]+"px";tip.style.top=best[1]+"px"};
 const hide=()=>{$("#tip")?.classList.remove("on");MV().classList.remove("hov");Object.values(els).forEach(e=>e.classList.remove("on"))};
 // One click on a dot: zoom in close (about 1:100 on screen) and show a short caption: the studio, its programme and
 // its one-line idea. A boundary line is drawn around the site; clicking inside it opens the studio page.
 // Double-click, "Back to all sites", Esc or zooming out returns to the view from before.
 const R=120; // boundary radius in metres
 const ring=id=>{const [lng,lat]=Array.isArray(id)?id:ll(id),c=[];for(let k=0;k<=64;k++){const a=k/64*2*Math.PI;c.push([lng+R/(111320*Math.cos(lat*Math.PI/180))*Math.cos(a),lat+R/111320*Math.sin(a)])}
  return {type:"FeatureCollection",features:[{type:"Feature",properties:{id},geometry:{type:"Polygon",coordinates:[c]}}]}};
 const EMPTY={type:"FeatureCollection",features:[]};
 const addBnd=()=>{if(map.getSource("bnd"))return;map.addSource("bnd",{type:"geojson",data:EMPTY});
  map.addLayer({id:"bnd-fill",type:"fill",source:"bnd",paint:{"fill-color":"#e9e8e3","fill-opacity":.03}});
  map.addLayer({id:"bnd-line",type:"line",source:"bnd",paint:{"line-color":"#e9e8e3","line-opacity":.55,"line-width":1,"line-dasharray":[3,3]}});
  map.on("mouseenter","bnd-fill",()=>{map.getCanvas().style.cursor="pointer";map.setPaintProperty("bnd-line","line-opacity",1);map.setPaintProperty("bnd-fill","fill-opacity",.07)});
  map.on("mouseleave","bnd-fill",()=>{map.getCanvas().style.cursor="";map.setPaintProperty("bnd-line","line-opacity",.55);map.setPaintProperty("bnd-fill","fill-opacity",.03)});
  map.on("click","bnd-fill",e=>{if(focus)enter(focus,e.lngLat,focusTo)})};
 // into the studio: the map dives in towards the click, fades to the page colour, then the page opens
 let entering=false;
 const enter=(id,at,to)=>{if(entering)return;entering=true;cap?.remove();cap=null;hide();
  const mv=MV();mv.classList.add("diving");
  map.flyTo({center:at||ll(id),zoom:Math.min(map.getZoom()+2.6,20),duration:900,essential:true,easing:t=>t*t});
  setTimeout(()=>{entering=false;if(to)location.hash=to;else go(id);requestAnimationFrame(()=>document.getElementById("mv")?.classList.remove("diving"))},850)};
 if(map.loaded())addBnd();else map.once("load",addBnd);
 // building outlines for sites shared by several studios and projects (from OpenStreetMap)
 const OUTL={type:"FeatureCollection",features:[{type:"Feature",properties:{n:"Pasar Batu 4½, Old Klang Road"},geometry:{type:"Polygon",coordinates:[[[101.6749879,3.0918525],[101.6750549,3.0917427],[101.6753162,3.0919786],[101.6753775,3.0920843],[101.6754045,3.0922401],[101.6754728,3.0922241],[101.6755358,3.0925662],[101.6754614,3.0925798],[101.6755177,3.0928851],[101.6752173,3.0929403],[101.6749879,3.0918525]]]}}]};
 const addOutl=()=>{if(map.getSource("outl"))return;map.addSource("outl",{type:"geojson",data:OUTL});
  map.addLayer({id:"outl-fill",type:"fill",source:"outl",minzoom:14,paint:{"fill-color":"#e9e8e3","fill-opacity":.06}});
  map.addLayer({id:"outl-line",type:"line",source:"outl",minzoom:14,paint:{"line-color":"#e9e8e3","line-opacity":.85,"line-width":1.2}})};
 if(map.loaded())addOutl();else map.once("load",addOutl);
 // in a close-up, a click anywhere outside the boundary goes back to the view from before
 // in a state view (no close-up), a click on the empty map goes back to the grouped opening view
 map.on("click",e=>{if(entering)return;if(!focus){if(sel)window.__glHome();return}
  if(!map.getLayer("bnd-fill"))return;
  if(!map.queryRenderedFeatures(e.point,{layers:["bnd-fill"]}).length)unfocus()});
 let back=null,focus=null,focusTo=null,cap=null,moved=false;
 const capHTML=id=>{const rows=[...new Map(uses[id].map(u=>[u.s.sid,u])).values()].sort((a,c)=>a.s.sid.localeCompare(c.s.sid));
  return rows.map(u=>`<div class="st" role="link" tabindex="0" data-sid="${esc(u.s.sid)}"><i>${esc(u.s.title||u.s.name)}</i><p>${esc(u.i.p.lvl+" in "+u.i.p.name)} · ${esc(u.s.label||(u.s.y<3?u.s.name:"Design Studio 5–6 · "+u.s.no.split("· ").pop()))} · ${MON[u.i.m]} ${u.i.y}</p><span>${u.s.tbc?"":"Led by "+(u.s.leadTbc?`<span class="tbc">${esc(u.s.lead)}</span>`:esc(u.s.lead))}</span></div>`).join("")
   +`<button type="button" class="gback">← Back</button>`};
 const clearFocus=()=>{focus=null;focusTo=null;cap?.remove();cap=null;map.getSource("bnd")?.setData(EMPTY)};
 const unfocus=()=>{if(!back)return clearFocus();const v=back.view;back=null;clearFocus();if(v.fit)return window.__glHome();map.flyTo({...v,duration:1400,essential:true})};
 const focusSite=id=>{hide();clearFocus();
  const view=back?back.view:{center:map.getCenter(),zoom:map.getZoom(),fit:!moved};back={id,view};focus=id;
  map.getSource("bnd")?.setData(ring(id));
  const small=MV().clientWidth<700;
  map.flyTo({center:ll(id),zoom:small?16.4:17,offset:small?[0,-150]:[-200,0],duration:1800,essential:true});
  map.once("moveend",()=>{if(focus===id)addCap(id)})};
 const addCap=id=>{cap?.remove();const small=MV().clientWidth<700;const el=document.createElement("div");el.className="gcap";el.innerHTML=capHTML(id);
   el.querySelector(".gback").addEventListener("click",e=>{e.stopPropagation();unfocus()});
   el.querySelectorAll(".st[data-sid]").forEach(r=>{const op=e=>{e.stopPropagation();enter(id,null,r.dataset.sid)};r.addEventListener("click",op);r.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();op(e)}})});
   ["mousedown","click","dblclick","wheel"].forEach(ev=>el.addEventListener(ev,e=>e.stopPropagation()));
   const rpx=R/(40075016.7*Math.cos(ll(id)[1]*Math.PI/180)/(512*2**map.getZoom()))+28;
   cap=new maplibregl.Marker({element:el,anchor:small?"top":"left",offset:small?[0,rpx]:[rpx,0]}).setLngLat(ll(id)).addTo(map)};
 // a project: the same close-up as a studio, its boundary and caption opening the project page
 const focusProj=(key,P,at)=>{hide();clearFocus();
  const view=back?back.view:{center:map.getCenter(),zoom:map.getZoom(),fit:!moved};back={id:null,view};focus=key;focusTo=P.url;
  map.getSource("bnd")?.setData(ring(at));
  const small=MV().clientWidth<700;
  map.flyTo({center:at,zoom:small?16.4:17,offset:small?[0,-150]:[-200,0],duration:1800,essential:true});
  map.once("moveend",()=>{if(focus!==key)return;cap?.remove();const el=document.createElement("div");el.className="gcap";
   el.innerHTML=`<div class="st" role="link" tabindex="0"><i>${esc(P.t)}</i><p>${esc(P.place)} · ${P.y}</p><span>${esc(CATS[P.cat]?.t||"")}${P.to?" · with "+esc(P.to.s||P.to.n):""}</span></div><button type="button" class="gback">← Back</button>`;
   el.querySelector(".gback").addEventListener("click",e=>{e.stopPropagation();unfocus()});
   const st=el.querySelector(".st"),op=e=>{e.stopPropagation();enter(null,at,P.url)};st.addEventListener("click",op);st.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();op(e)}});
   ["mousedown","click","dblclick","wheel"].forEach(ev=>el.addEventListener(ev,e=>e.stopPropagation()));
   const rpx=R/(40075016.7*Math.cos(at[1]*Math.PI/180)/(512*2**map.getZoom()))+28;
   cap=new maplibregl.Marker({element:el,anchor:small?"top":"left",offset:small?[0,rpx]:[rpx,0]}).setLngLat(at).addTo(map)})};
 // back from a studio page: rise out of the dive to the site close-up and show its caption again
 window.__glBack=()=>{hide();if(!focus)return;const small=MV().clientWidth<700,id=focus;
  map.flyTo({center:ll(id),zoom:small?16.4:17,offset:small?[0,-150]:[-200,0],duration:1100,essential:true});map.once("moveend",()=>{if(focus===id)addCap(id)})};
 // SABE logo: the opening view of the whole map
 window.__glHome=(d=1400)=>{hide();unhover?.();back=null;clearFocus();xFocus=null;if(sel){fs(sel,{sel:false});sel=null;selZ=0}
  moved=false;if(!d)return fitAll(); // at once: no waiting "moveend" left behind to undo a fly-in that follows
  map.setMinZoom(null);map.fitBounds(b,{padding:pad(),maxZoom:9,duration:d,essential:true});map.once("moveend",()=>{if(!moved)fitAll()})};
 // ---- States: hover outlines a state and lists its sites; click zooms to the state so its dots spread apart ----
 const stSites={},siteState={};let hov=null,sel=null;
 const fs=(code,st)=>code&&map.setFeatureState({source:"c",sourceLayer:"administrative",id:code},st);
 const addStates=()=>{if(map.getLayer("st-fill"))return;
  const lv1=["all",["==",["get","level"],1],my];
  map.addLayer({id:"st-fill",type:"fill",source:"c","source-layer":"administrative",filter:lv1,
   paint:{"fill-color":"#e9e8e3","fill-opacity":["case",["boolean",["feature-state","hover"],false],.05,0]}},"coast-nb");
  map.addLayer({id:"st-line",type:"line",source:"c","source-layer":"administrative",filter:lv1,
   paint:{"line-color":"#e9e8e3","line-width":1,"line-opacity":["case",["boolean",["feature-state","hover"],false],.85,["boolean",["feature-state","sel"],false],.35,0]}},"coast");
  map.once("idle",()=>ids.forEach(id=>{const p=map.project(ll(id));let f=map.queryRenderedFeatures(p,{layers:["st-fill"]})[0];
   for(let r=4;!f&&r<=24;r+=4)f=map.queryRenderedFeatures([[p.x-r,p.y-r],[p.x+r,p.y+r]],{layers:["st-fill"]})[0]; // sites on the coast
   if(f){const c=f.properties.code;siteState[id]=c;(stSites[c]=stSites[c]||{name:f.properties.name||f.properties["name:en"],ids:[]}).ids.push(id)}}))};
 if(map.loaded())addStates();else map.once("load",addStates);
 let selZ=0;
 const overview=()=>!focus&&!sel&&map.getZoom()<8.5;
 const unhover=()=>{if(hov){fs(hov,{hover:false});hov=null;map.getCanvas().style.cursor="";hide()}};
 const stTip=(code,pt)=>{const S=stSites[code],tip=$("#tip"),mv=MV();
  tip.innerHTML=`<div><b>${esc(S.name)}</b></div>`+S.ids.map(x=>{const rows=[...new Map(uses[x].map(u=>[u.s.sid,u])).values()];
   return `<div><i>${esc((PINLOC[x]||SITES[x].n).split(" / ").pop())}</i>`+rows.map(u=>`<span data-sid="${u.s.sid}">${esc(u.s.title||u.s.name)} · ${u.i.code} · ${PSHORT[u.i.p.id]}</span>`).join("")+`</div>`}).join("");
  tip.style.left=pt.x+"px";tip.style.top=pt.y+"px";
  tip.style.transform=pt.x>mv.clientWidth-260?"translate(calc(-100% - 18px),-50%)":"translate(18px,-50%)";
  tip.classList.add("on")};
 const STATES_ON=false; // state outlines on hover and click-to-state: off for now
 map.on("mousemove","st-fill",e=>{if(!STATES_ON||!overview())return unhover();const c=e.features[0]?.properties.code;
  if(!stSites[c]){unhover();return}
  if(c!==hov){unhover();hov=c;fs(c,{hover:true});map.getCanvas().style.cursor="pointer"}
  stTip(c,e.point)});
 map.on("mouseleave","st-fill",unhover);
 const stateBox=code=>{const bb=new maplibregl.LngLatBounds();
  map.querySourceFeatures("c",{sourceLayer:"administrative",filter:["==",["get","code"],code]}).forEach(f=>{
   const g=f.geometry,polys=g.type==="Polygon"?[g.coordinates]:g.coordinates;polys.forEach(p=>p[0].forEach(pt=>bb.extend(pt)))});
  stSites[code].ids.forEach(id=>bb.extend(ll(id)));return bb};
 const goState=code=>{unhover();if(sel)fs(sel,{sel:false});sel=code;fs(code,{sel:true});moved=true;
  const one=stSites[code].ids.length===1;
  map.fitBounds(stateBox(code),{padding:pad(),maxZoom:one?10:13,duration:1600,essential:true});map.once("moveend",()=>selZ=map.getZoom())};
 map.on("click","st-fill",e=>{if(!STATES_ON||!overview())return;const c=e.features[0]?.properties.code;if(stSites[c])goState(c)});
 // zooming back out of a state (or to the widest zoom) ends the state view, so the marks group again
 map.on("zoomend",()=>{if(sel&&selZ&&(map.getZoom()<selZ-1.2||map.getZoom()<=map.getMinZoom()+.35)){fs(sel,{sel:false});sel=null;selZ=0;window.__glMode?.()}});
 addEventListener("keydown",e=>{if(e.key!=="Escape"||!window.__gl)return;if(focus)unfocus();else if(sel)window.__glHome()});
 map.on("zoomend",()=>{if(focus&&map.getZoom()<13){back=null;clearFocus()}});
 const IA=p=>p==="ia"||p==="dia"; // Interior Architecture studios: a ring; Architecture: a solid dot
 const sms=[];
 ids.forEach(id=>{const el=document.createElement("button");el.type="button";el.className="gd"+(uses[id].every(u=>IA(u.i.p.id))?" gi":"");els[id]=el;let t=0;
  el.addEventListener("mouseenter",()=>{if(!focus)show(id)});
  el.addEventListener("mouseleave",()=>{unhover();hide()});
  el.addEventListener("focus",()=>show(id));el.addEventListener("blur",hide);
  el.addEventListener("click",e=>{e.stopPropagation();clearTimeout(t);t=setTimeout(()=>focus===id?enter(id):focusSite(id),250)});
  el.addEventListener("dblclick",e=>{e.stopPropagation();e.preventDefault();clearTimeout(t);focus?unfocus():focusSite(id)});
  sms.push({mk:new maplibregl.Marker({element:el}).setLngLat(ll(id)).addTo(map),at:ll(id)});
  el.setAttribute("aria-label",SITES[id].n+". Click to zoom in to the site.")});
 // ---- Overview: one dot per project, spread apart where projects share a town; zoomed in: one dot per real site ----
 const proj={};ids.forEach(id=>uses[id].forEach(u=>{(proj[u.s.sid]=proj[u.s.sid]||{u,pins:[]}).pins.push(id)}));
 // a studio with sites in two places shows a mark at each place, never one in the middle (Doris, 2026-12-15)
 const pms=Object.entries(proj).flatMap(([sid,P])=>P.pins.map(id0=>[sid,P,id0])).map(([sid,P,id0])=>{const el=document.createElement("button");el.type="button";el.className="gd pd"+(IA(P.u.i.p.id)?" gi":"");
  const at=ll(id0);
  let t=0;
  el.addEventListener("mouseenter",()=>{if(focus)return;const u=P.u,tip=$("#tip");
   tip.innerHTML=`<div><b>${esc(u.s.title||u.s.name)}</b><i>${esc(slab(u))}</i><span>${P.pins.map(x=>esc(PINLOC[x]||SITES[x].n)).join(" · ")}</span></div>`;
   tip.classList.add("on");placeTip(el)});
  el.addEventListener("mouseleave",hide);
  el.addEventListener("click",e=>{e.stopPropagation();clearTimeout(t);t=setTimeout(()=>focusSite(id0),250)});
  el.addEventListener("dblclick",e=>{e.stopPropagation();e.preventDefault();clearTimeout(t);focusSite(id0)});
  const mk=new maplibregl.Marker({element:el}).setLngLat(at).addTo(map);
  el.setAttribute("aria-label",`${P.u.s.title||P.u.s.name}, ${label(P.u.i)}. Click to zoom in to the state.`);
  return {mk,at,k:"studio",sid,ia:IA(P.u.i.p.id),pins:[id0]}});
 // keep marks (dots and ×) at least SP px apart on screen: marks on the same spot start on a small ring, then
 // overlapping ones are pushed apart a few times. Each mark's offset is applied to its marker (and its city label).
 const SP=14;
 const spreadSet=list=>{const o=list.map(p=>map.project(p.at)),q=o.map(p=>({x:p.x,y:p.y}));
  const same={};q.forEach((p,k)=>{const key=Math.round(p.x)+","+Math.round(p.y);(same[key]=same[key]||[]).push(k)});
  Object.values(same).forEach(m=>{if(m.length<2)return;m.forEach((k,n)=>{const a=-Math.PI/2+n*2*Math.PI/m.length;q[k].x+=SP*.6*Math.cos(a);q[k].y+=SP*.6*Math.sin(a)})});
  for(let it=0;it<40;it++){let moved=false;
   for(let a=0;a<q.length;a++)for(let b=a+1;b<q.length;b++){const dx=q[b].x-q[a].x,dy=q[b].y-q[a].y,d=Math.hypot(dx,dy)||.01,sp=SP*((list[a].gr?1.6:.5)+(list[b].gr?1.6:.5)); // group marks need room for their count
    if(d<sp){const f=(sp-d)/2/d;q[a].x-=dx*f;q[a].y-=dy*f;q[b].x+=dx*f;q[b].y+=dy*f;moved=true}}
   if(!moved)break}
  list.forEach((p,k)=>{const off=[q[k].x-o[k].x,q[k].y-o[k].y];p.mk.setOffset(off);p.arr?.setOffset(off)})};
 let spreadAll=()=>spreadSet(pms);
 const mode=()=>{const ov=overview();MV().classList.toggle("ov",ov);spreadAll()};
 map.on("zoom",mode);map.on("moveend",mode);mode();window.__glMode=mode;
 // a studio page's key map asks for its site: fly in once the map has loaded (first visit) or at once (window.__glFocus)
 window.__glFocus=id=>{if(!els[id])return;const f=()=>focusSite(id);loaded?f():map.once("load",()=>setTimeout(f,50))};
 {const site=window.__glWantSite;window.__glWantSite=null;window.__glWantHome=false;if(site&&SITES[site])window.__glFocus(site)}
 // Projects tab: an × for each community project; a dashed line points towards a partner city abroad
 const merc=ll=>maplibregl.MercatorCoordinate.fromLngLat([ll[1],ll[0]]);
 let xFocus=null;map.on("dragstart",()=>{xFocus=null});
  const xms=PROJECTS.filter(P=>P.cat!=="books"&&P.cat!=="press").map(P=>{const el=document.createElement("button");el.type="button";el.className="gx"+(P.cat==="books"||P.cat==="press"?" go":"");
  el.addEventListener("mouseenter",()=>{if(focus)return;const tip=$("#tip"),r=el.getBoundingClientRect(),m=MV().getBoundingClientRect(),x=r.left+r.width/2-m.left;
   tip.innerHTML=`<div><b>${esc(P.t)}</b><i>${esc(P.place)}</i><span>${P.y}${P.to?" · with "+esc(P.to.n):""}</span></div>`;
   tip.classList.add("on");placeTip(el);arr?.getElement().classList.add("on")});
  el.addEventListener("mouseleave",()=>{$("#tip")?.classList.remove("on");arr?.getElement().classList.remove("on")});
  // first click: the close-up with its boundary and caption; a second click on the × opens the project
  el.addEventListener("click",e=>{e.stopPropagation();$("#tip")?.classList.remove("on");if(focus===key)enter(null,at,P.url);else focusProj(key,P,at)});
  const key="x:"+P.id+":"+P.ll.join(","),at=[P.ll[1],P.ll[0]],mk=new maplibregl.Marker({element:el}).setLngLat(at).addTo(map);el.setAttribute("aria-label",`${P.t}, ${P.place}`);
  let arr=null;
  if(P.to){const a=merc(P.ll),b=merc(P.to.ll),dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy),ux=dx/d,uy=dy/d,L=MV().clientWidth<700?56:110,g=10;let deg=Math.atan2(uy,ux)*180/Math.PI;if(deg>90)deg-=180;if(deg<-90)deg+=180;
   const w=document.createElement("div");w.className="garr";
   const sp=document.createElement("span");sp.textContent=P.to.s||P.to.n;w.appendChild(sp);
   w.place=()=>{const p1=map.project(at),p2=map.project([P.to.ll[1],P.to.ll[0]]),D=Math.min(L*.62,Math.hypot(p2.x-p1.x,p2.y-p1.y)*.5);
    sp.style.left=ux*D+"px";sp.style.top=uy*D+"px";sp.style.transform=`translate(-50%,-50%) rotate(${deg}deg) translateY(-8px)`};
   arr=new maplibregl.Marker({element:w}).setLngLat(at).addTo(map)}
  return {mk,arr,at,P}});
 const LINES={type:"FeatureCollection",features:xms.filter(x=>x.P.to).map((x,k)=>({type:"Feature",id:k,properties:{c:x.P.to.c||x.P.to.n},geometry:{type:"LineString",coordinates:[x.at,[x.P.to.ll[1],x.P.to.ll[0]]]}}))};
 xms.filter(x=>x.P.to).forEach((x,k)=>{x.k=k;const el=x.mk.getElement();
  el.addEventListener("mouseenter",()=>map.getSource("plines")&&map.setFeatureState({source:"plines",id:k},{hover:true}));
  el.addEventListener("mouseleave",()=>map.getSource("plines")&&map.setFeatureState({source:"plines",id:k},{hover:false}))});
 const addLines=()=>{if(map.getSource("plines"))return;map.addSource("plines",{type:"geojson",data:LINES});
  map.addLayer({id:"plines",type:"line",source:"plines",layout:{"line-cap":"round"},paint:{"line-color":"#e9e8e3","line-width":.7,"line-dasharray":[2,4],
   "line-opacity":["case",["boolean",["feature-state","hover"],false],.95,.4]}});if(!coOn())map.setPaintProperty("plines","line-opacity",0)};
 if(map.loaded())addLines();else map.once("load",addLines);
 window.__glLines=o=>map.getLayer("plines")&&map.setPaintProperty("plines","line-opacity",o==null?["case",["boolean",["feature-state","hover"],false],.95,.4]:o);
 const PARTNERS=[{c:"Suzhou",k:"China",u:"XJTLU",ll:[31.274,120.738],m:/XJTLU/,th:"A two-way exchange: a summer workshop and student exhibition in Suzhou, and a lecture series in Kuala Lumpur"},{c:"Ningbo",k:"China",u:"University of Nottingham Ningbo China",ll:[29.80,121.561],m:/Nottingham Ningbo/},
  {c:"Taoyuan",k:"Taiwan",u:"CYCU",ll:[24.957,121.241],m:/CYCU/,th:"USR international workshop on living with water in Taiping, ending in a live build"},{c:"Malang",k:"Indonesia",u:"Universitas Brawijaya",ll:[-7.952,112.614],m:/Brawijaya/},
  {c:"Warsaw",k:"Poland",u:"University of Warsaw",ll:[52.24,21.018],m:/Warsaw/},{c:"London",k:"United Kingdom",u:"University of East London",ll:[51.507,0.065],m:/East London/},{c:"Owerri",k:"Nigeria",u:"FUTO",ll:[5.385,6.996],m:/FUTO/}]
  .map(P=>({...P,ev:COMM.filter(e=>P.m.test(e.with||"")).sort((a,b)=>b.ym.localeCompare(a.ym))}))
  .filter(P=>P.ev.some(e=>/workshop|joint studio|live build/i.test(e.t))); // a line only where students worked together (a workshop or joint studio), not for talks
 // design studios abroad (a joint studio or workshop with a university there): a line from the school to the studio's site.
 // A studio town outside Malaysia needs its country here.
 const ABROAD={HCM:"Vietnam"},seenS=new Set();
 Object.values(INT).forEach(i=>i.studios.forEach(st=>{const id=(st.pins||[]).find(x=>SITES[x]&&ABROAD[SITES[x].t]);if(!id||seenS.has(st.sid))return;seenS.add(st.sid);
  PARTNERS.push({c:TOWNS[SITES[id].t]||SITES[id].n,k:ABROAD[SITES[id].t],ll:SITES[id].ll,go:st.sid})}));
 const O=[SITES["ucsi-bridge"].ll[1],SITES["ucsi-bridge"].ll[0]];
 const CL={type:"FeatureCollection",features:PARTNERS.map((P,k)=>({type:"Feature",id:k,properties:{c:P.c},geometry:{type:"LineString",coordinates:[O,[P.ll[1],P.ll[0]]]}}))};
 const clw=document.createElement("div");clw.className="gcl";box.appendChild(clw);
 // one name per partner country on its line (China, Taiwan, UK, Singapore, Thailand): the workshop lines from the school
 // (clines) and the project lines (plines). Hover the name or its line: the line brightens and the name turns to the city.
 const SHORT={"United Kingdom":"UK"},labs={},LBL=[];
 const addLab=(src,id,from,to,country,city,go)=>{const k=SHORT[country]||country;if(LBL.some(x=>x.k===k))return;
  const b=document.createElement("button");b.type="button";b.className="gclab";b.textContent=k;b.setAttribute("aria-label",`${city}, ${country}`);
  const L={src,id,from,to,k,city,b};
  b.hov=on=>{map.getSource(src)&&map.setFeatureState({source:src,id},{hover:on});b.classList.toggle("on",on);b.textContent=on?city:k;placeCL()};
  b.addEventListener("mouseenter",()=>b.hov(true));b.addEventListener("mouseleave",()=>b.hov(false));b.addEventListener("focus",()=>b.hov(true));b.addEventListener("blur",()=>b.hov(false));
  b.addEventListener("click",e=>{e.stopPropagation();location.hash=go});clw.appendChild(b);labs[src+":"+id]=b;LBL.push(L)};
 PARTNERS.forEach((P,k)=>addLab("clines",k,O,[P.ll[1],P.ll[0]],P.k||P.c,P.c,P.go||P.ev[0].cat));
 xms.filter(x=>x.P.to).forEach(x=>addLab("plines",x.k,x.at,[x.P.to.ll[1],x.P.to.ll[0]],x.P.to.c||x.P.to.n,x.P.to.n,x.P.url.slice(1)));
 // the names sit just above their line, turned to its angle: where the line leaves the screen, or halfway along a line that ends on screen
 const placeCL=()=>{const W=box.clientWidth,H=box.clientHeight,small=W<700,L=small?14:40,T=small?120:110,R=W-(small?14:40),Bt=H-(small?150:80),used=[];
  LBL.forEach(Q=>{const p1=map.project(Q.from),p2=map.project(Q.to),dx=p2.x-p1.x,dy=p2.y-p1.y,d=Math.hypot(dx,dy)||1;let t=1;
   if(dx>0)t=Math.min(t,(R-p1.x)/dx);if(dx<0)t=Math.min(t,(L-p1.x)/dx);if(dy>0)t=Math.min(t,(Bt-p1.y)/dy);if(dy<0)t=Math.min(t,(T-p1.y)/dy);t=Math.max(t,Math.min(1,60/d));
   const b=Q.b,w=b.offsetWidth||60,ends=t>=1;if(ends)t=.5; // a line that ends on screen: its name halfway along
   const back=ends?0:Math.min(w*.6+10,d*t*.5);
   let x=p1.x+dx*t-dx/d*back,y=p1.y+dy*t-dy/d*back;
   // a name is checked along its whole length, so two names on nearly parallel lines never cross
   const ux=dx/d,uy=dy/d,pts=(cx,cy)=>[-.5,-.25,0,.25,.5].map(f=>[cx+ux*w*f-uy*9,cy+uy*w*f+ux*9]);
   const hit=P=>used.some(Q=>Q.some(a=>P.some(b=>Math.hypot(a[0]-b[0],a[1]-b[1])<14)));
   for(let n=0;n<12&&hit(pts(x,y));n++){x-=ux*24;y-=uy*24}used.push(pts(x,y));
   let deg=Math.atan2(dy,dx)*180/Math.PI;if(deg>90)deg-=180;if(deg<-90)deg+=180;
   b.style.left=x+"px";b.style.top=y+"px";b.style.transform=`translate(-50%,-50%) rotate(${deg}deg) translateY(-9px)`})};
 const addCL=()=>{if(map.getSource("clines"))return;map.addSource("clines",{type:"geojson",data:CL});
  map.addLayer({id:"clines",type:"line",source:"clines",layout:{"line-cap":"round"},paint:{"line-color":"#e9e8e3","line-width":["case",["boolean",["feature-state","hover"],false],1.1,.7],"line-dasharray":[1,3],
   "line-opacity":["case",["boolean",["feature-state","hover"],false],.95,.35]}});if(!coOn())map.setLayoutProperty("clines","visibility","none");placeCL()};
 if(map.loaded())addCL();else map.once("load",addCL);
 window.__glCollab=on=>{map.getLayer("clines")&&map.setLayoutProperty("clines","visibility",on?"visible":"none")};
 // hover a collaboration line: show the partner's country at the pointer
 const glh=document.createElement("div");glh.className="glh";box.appendChild(glh);let lh=null;
 const addHit=()=>{[["plines","plines-hit"],["clines","clines-hit"]].forEach(([src,id])=>{if(!map.getSource(src)||map.getLayer(id))return;
   map.addLayer({id,type:"line",source:src,layout:{"line-cap":"round"},paint:{"line-color":"#000","line-width":16,"line-opacity":0}});
   map.on("mousemove",id,e=>{const f=e.features&&e.features[0];if(!f)return;if(lh&&(lh.s!==src||lh.id!==f.id)){map.setFeatureState({source:lh.s,id:lh.id},{hover:false});labs[lh.s+":"+lh.id]?.hov(false)}
    if(labs[src+":"+f.id]){lh={s:src,id:f.id};labs[src+":"+f.id].hov(true);map.getCanvas().style.cursor="default";glh.classList.remove("on");return}
    lh={s:src,id:f.id};map.setFeatureState({source:src,id:f.id},{hover:true});map.getCanvas().style.cursor="default";
    glh.textContent=f.properties.c;glh.style.left=e.point.x+"px";glh.style.top=e.point.y+"px";glh.classList.add("on")});
   map.on("mouseleave",id,()=>{if(lh){map.setFeatureState({source:lh.s,id:lh.id},{hover:false});labs[lh.s+":"+lh.id]?.hov(false)}lh=null;glh.classList.remove("on");map.getCanvas().style.cursor=""})})};
 if(map.loaded())addHit();else map.once("load",()=>setTimeout(addHit,0));
 map.on("move",placeCL);map.on("resize",placeCL);
 const zin=()=>box.classList.toggle("zin",map.getZoom()>=9);map.on("zoom",zin);zin();
 // ---- State groups (S9): on the opening map, the marks in one Malaysian state (or one country abroad) become one
 // mark with a small count beside it. Clicking it zooms to the state, where every dot and × shows on its own. ----
 xms.forEach(m=>m.k="project");
 // the state under a mark, read from the map's own boundaries (only for marks on screen; the rest are read when panned to)
 // Kuala Lumpur is too small for the map's own boundaries at the opening zoom (a triangle there), so it is checked
 // first against this simplified outline (OpenStreetMap relation 2939672, simplified to ~400 m).
 const KLPOLY=[[101.6151,3.153],[101.6295,3.1307],[101.6465,3.1283],[101.6433,3.1185],[101.6526,3.1098],[101.6591,3.1129],[101.6637,3.0862],[101.646,3.0713],[101.6517,3.0672],[101.6481,3.0571],[101.6594,3.0587],[101.6593,3.0495],[101.6513,3.0461],[101.6786,3.0415],[101.7081,3.046],[101.7134,3.0539],[101.7235,3.0334],[101.7307,3.0352],[101.7305,3.0549],[101.7496,3.055],[101.7448,3.0846],[101.7535,3.1044],[101.7381,3.1136],[101.7409,3.1241],[101.735,3.1356],[101.7509,3.1604],[101.7351,3.1644],[101.7311,3.1736],[101.734,3.1782],[101.7502,3.1758],[101.7585,3.1874],[101.7386,3.216],[101.7439,3.2282],[101.74,3.2333],[101.7239,3.2291],[101.7148,3.2129],[101.7025,3.2167],[101.6968,3.2283],[101.6722,3.2281],[101.6642,3.2446],[101.6404,3.2318],[101.6364,3.2161],[101.6187,3.1967],[101.6151,3.153]];
 const inPoly=([x,y],P)=>{let c=false;for(let i=0,j=P.length-1;i<P.length;j=i++){const [xi,yi]=P[i],[xj,yj]=P[j];if(yi>y!==yj>y&&x<(xj-xi)*(y-yi)/(yj-yi)+xi)c=!c}return c};
 const regionAt=at=>{if(inPoly(at,KLPOLY))return {code:"MY-14",name:"Kuala Lumpur",my:true};
  const p=map.project(at),W=MV().clientWidth,H=MV().clientHeight;if(p.x<0||p.y<0||p.x>W||p.y>H)return null;
  const q=(L,R)=>{let f=map.queryRenderedFeatures(p,{layers:[L]})[0];for(let r=4;!f&&r<=R;r+=4)f=map.queryRenderedFeatures([[p.x-r,p.y-r],[p.x+r,p.y+r]],{layers:[L]})[0];return f};
  const nm=f=>f.properties["name:en"]||f.properties.name||"";
  let f=q("st-fill",24);if(f&&String(f.properties.code)==="MY-14")return {code:"MY-10",name:"Selangor",my:true}; // round KL, outside its outline
  if(f)return {code:String(f.properties.code||f.id),name:nm(f).replace(/^(Wilayah Persekutuan|Federal Territory of)\s+/i,""),my:true};
  f=q("land",16);if(f&&f.properties.iso_a2!=="MY")return {code:String(f.properties.code||f.id),name:nm(f),my:false};return null};
 const G={};let gms=[];
 const kOn=k=>tabs.querySelector(`[data-l=${k}]`).getAttribute("aria-pressed")==="true";
 const nOf=(n,w)=>n+" "+w+(n===1?"":"s");
 const regroup=()=>{gms.forEach(g=>g.mk.remove());gms=[];Object.keys(G).forEach(k=>delete G[k]);
  [...pms,...xms].forEach(m=>{m.gin=false;m.mk.getElement().classList.remove("gin");if(m.st)(G[m.st.code]=G[m.st.code]||{...m.st,ms:[]}).ms.push(m)});
  Object.entries(G).forEach(([code,g])=>{if(g.ms.length<2||code!=="MY-14")return; // only Kuala Lumpur becomes one bigger mark with a count; every other state shows each mark (Doris, 2026-12-15)
   const on=g.ms.filter(m=>kOn(m.k)),ss=on.filter(m=>m.k==="studio"),ns=new Set(ss.map(m=>m.sid)).size,nx=on.filter(m=>m.k!=="studio").length,n=ns+nx||g.ms.length;
   const dot=ns>0||!on.length&&g.ms.some(m=>m.k==="studio");
   const el=document.createElement("button");el.type="button";
   el.className=(dot?"gd pd":"gx")+" gg gk"+(dot&&ns&&ss.every(m=>m.ia)?" gi":"")+(on.length?"":" off");
   el.innerHTML=`<span class="gn" aria-hidden="true">${n}</span>`;
   // the group sits on the real mark nearest the middle of its marks
   const cx=g.ms.reduce((a,m)=>a+m.at[0],0)/g.ms.length,cy=g.ms.reduce((a,m)=>a+m.at[1],0)/g.ms.length;
   const at=g.ms.map(m=>m.at).sort((a,c)=>Math.hypot(a[0]-cx,a[1]-cy)-Math.hypot(c[0]-cx,c[1]-cy))[0];
   const what=[ns||!on.length?nOf(ns||new Set(g.ms.filter(m=>m.k==="studio").map(m=>m.sid)).size,"studio"):"",nx?nOf(nx,"project"):""].filter(x=>x&&!/^0 /.test(x)).join(" · ");
   el.addEventListener("mouseenter",()=>{if(focus)return;const tip=$("#tip");tip.innerHTML=`<div><b>${esc(g.name)}</b><i>${esc(what)}</i><span>Click to see them all</span></div>`;tip.classList.add("on");placeTip(el)});
   el.addEventListener("mouseleave",hide);el.addEventListener("focus",()=>el.dispatchEvent(new Event("mouseenter")));el.addEventListener("blur",hide);
   el.addEventListener("click",e=>{e.stopPropagation();goGroup(code)});el.addEventListener("dblclick",e=>{e.stopPropagation();e.preventDefault()});
   const mk=new maplibregl.Marker({element:el}).setLngLat(at).addTo(map);el.setAttribute("aria-label",`${g.name}: ${what}. Click to zoom in to the state.`);
   g.ms.forEach(m=>{m.gin=true;m.mk.getElement().classList.add("gin")});gms.push({mk,at,code,gr:1})})};
 // a state group: zoom to fit the state (its outline shows faintly) with all its marks
 const goGroup=code=>{const g=G[code];if(!g)return;hide();clearFocus();back=null;if(sel)fs(sel,{sel:false});sel=code;selZ=0;if(g.my)fs(code,{sel:true});moved=true;
  const bb=new maplibregl.LngLatBounds();
  if(code==="MY-14")KLPOLY.forEach(pt=>bb.extend(pt));else if(g.my)map.querySourceFeatures("c",{sourceLayer:"administrative",filter:["==",["get","code"],code]}).forEach(f=>{
   const gm=f.geometry,polys=gm.type==="Polygon"?[gm.coordinates]:gm.coordinates;polys.forEach(p=>p[0].forEach(pt=>bb.extend(pt)))});
  g.ms.forEach(m=>bb.extend(m.at));
  mode();map.fitBounds(bb,{padding:pad(),maxZoom:13,duration:1600,essential:true});map.once("moveend",()=>{if(sel===code)selZ=map.getZoom()})};
 const tagAll=()=>{if(!map.getLayer("st-fill")||!overview())return;let n=0;
  [...pms,...xms].forEach(m=>{if(m.st)return;const r=regionAt(m.at);if(r){m.st=r;n++}});if(n){regroup();spreadAll()}};
 map.on("idle",tagAll);
 tabs.addEventListener("click",()=>{regroup();spreadAll()});
 spreadAll=()=>{const ov=overview();spreadSet(ov?[...pms,...xms].filter(m=>!m.gin).concat(gms):[...sms,...xms]);xms.forEach(x=>x.arr?.getElement().place())};
 map.on("zoom",spreadAll);map.on("moveend",spreadAll);spreadAll();
 map.on("movestart",hide);
 map.on("dragstart",()=>moved=true);map.on("zoomstart",e=>{if(e.originalEvent)moved=true});
 window.__glRO=new ResizeObserver(()=>{if(!moved&&!back)fitAll()});window.__glRO.observe(mv);
}
