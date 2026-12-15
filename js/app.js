/* Router (#names), menus, the opening animation. Loads last. */
/* ---------- router: plain #names only ---------- */
const foot=$("#foot");
function route(){

 const h=decodeURIComponent(location.hash.slice(1))||"home";
 let focus=null,where="home";
 if(h==="home"){vMap()}
 else if(/^\d{4}$/.test(h)&&Object.values(INT).some(i=>i.code===h)){vPicker(h);where="studios"}
 else if(h==="studios"){vPicker();where="studios"}
 else if(INT[h]){vIntake(INT[h]);where="studios"}
 else if(Object.keys(INT).some(k=>h.startsWith(k+"-"))){const k=Object.keys(INT).find(k=>h.startsWith(k+"-"));vIntake(INT[k]);focus=h;where="studios"}
 else if(GROUPS[h]){vGroup(h);where=h}
 else if(CATS[h]&&CATS[h].g==="studios"){vPicker();where="studios"}
 else if(/^studios-\d{4}$/.test(h)){vPicker(null,+h.slice(8));where="studios"}
 else if(CATS[h]){vGroup(CATS[h].g,h);where=CATS[h].g}
 else if(h==="sites"||h.startsWith("site-")){vSites();where="sites";if(h!=="sites")focus=h}
 else if(h==="people"||h.startsWith("people-")){vPeople(h==="people"?null:h.slice(7));where="people"}
 else if(COMM.some(e=>e.id===h&&e.page)){const e=COMM.find(e=>e.id===h);vProj(e);where=CATS[e.cat].g}
 else if(h.startsWith("cl-")&&COMM.some(e=>e.id===h)){const e=COMM.find(e=>e.id===h);vGroup(CATS[e.cat].g,e.cat);where=CATS[e.cat].g;focus="c-"+h}
 else{vMap()}
 document.body.classList.toggle("home",where==="home");if(where!=="home"&&window.__glBox)window.__glBox.remove();if(where!=="home"&&window.__mro){window.__mro.disconnect();window.__mro=null}const sub=(location.hash.slice(1)==="consultancy")?"consultancy":where;document.querySelectorAll(".tnav a").forEach(a=>a.classList.toggle("cur",a.parentElement.classList.contains("tsub")?a.dataset.w===sub:(a.dataset.w===where||(where==="courses"&&a.dataset.w==="studios"))));document.querySelectorAll(".tdd.open").forEach(d=>d.classList.remove("open"));
 document.title=where==="home"?"SABE Studios and Community":({studios:"Studios",community:"Community",recognition:"Recognition",publication:"Publication",sites:"Sites",people:"People",courses:"Experimental courses"}[where])+" · SABE";
 if(focus){const t=document.getElementById(focus);if(t){t.classList.add("hit");requestAnimationFrame(()=>t.scrollIntoView({block:"start"}));setTimeout(()=>t.classList.add("done"),1600)}}
 else scrollTo(0,0);
}
addEventListener("hashchange",route);
document.querySelectorAll(".tdd>a").forEach(a=>a.addEventListener("click",e=>{if(!matchMedia("(hover:none)").matches)return;const d=a.parentElement;if(!d.classList.contains("open")){e.preventDefault();document.querySelectorAll(".tdd.open").forEach(x=>x.classList.remove("open"));d.classList.add("open")}}));
document.addEventListener("click",e=>{if(!e.target.closest(".tdd"))document.querySelectorAll(".tdd.open").forEach(x=>x.classList.remove("open"))});
// the SABE logo (and the footer's Map link) always lead back to the opening view of the map
document.addEventListener("click",e=>{const a=e.target.closest('a[href="#home"]');if(!a)return;
 if(document.body.classList.contains("home")){e.preventDefault();window.__glHome?.()}else window.__glWantHome=true});
route();

/* ---------- opening, only when landing on the home panel ---------- */
const intro=$("#intro");
const reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
if(!reduce&&(!location.hash||location.hash==="#home")){
 intro.hidden=false;const big=intro.querySelector("svg");big.innerHTML=paths;draw(big,1400,380);
 setTimeout(()=>intro.querySelector(".words").classList.add("on"),1700);
 let ended=false;const end=()=>{if(ended)return;ended=true;intro.classList.add("go");setTimeout(()=>intro.remove(),1200)};
 const T=setTimeout(end,3600);
 intro.addEventListener("click",()=>{clearTimeout(T);end()});
 addEventListener("keydown",()=>{clearTimeout(T);end()},{once:true});
}else intro.remove();
window.SABE={PROG,INT,SITES,COMM,CATS};
