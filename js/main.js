/* Shared on every page: smooth scroll, nav, page transitions */
const $=s=>document.querySelector(s),nav=$('#nav'),root=document.documentElement,B=document.body;
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;

/* smooth scroll (off for reduced-motion visitors, and for pages that set window.NATIVE_SCROLL) */
const lenis=window.Lenis&&!reduce&&!window.NATIVE_SCROLL?new Lenis({lerp:.1,smoothWheel:true}):null;
if(lenis){const raf=t=>{lenis.raf(t);requestAnimationFrame(raf)};requestAnimationFrame(raf)}

/* nav shadow + an "is-scrolling" flag that pauses hover effects while the page moves */
let moving=false,idle,tick=false;
const sync=()=>nav.classList.toggle('scrolled',scrollY>40);sync();
addEventListener('scroll',()=>{
  if(!window.NATIVE_SCROLL){   // hover-pause flag, not needed where hover effects are off
    if(!moving){moving=true;root.classList.add('is-scrolling')}
    clearTimeout(idle);idle=setTimeout(()=>{moving=false;root.classList.remove('is-scrolling')},150)}
  if(!tick){tick=true;requestAnimationFrame(()=>{tick=false;sync()})}
},{passive:true});
$('#burger').onclick=()=>nav.classList.toggle('open');

/* page transition: fade out, then open the next file (the new page animates in via CSS) */
document.addEventListener('click',e=>{
  const a=e.target.closest('a[href]');
  if(!a||e.defaultPrevented||e.button||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||a.target==='_blank'||a.hasAttribute('download'))return;
  const u=new URL(a.href,location.href);
  if(u.protocol!==location.protocol||u.origin!==location.origin||(u.pathname===location.pathname&&u.search===location.search))return;
  e.preventDefault();
  if(reduce)return void(location.href=u.href);
  B.classList.add('leave');setTimeout(()=>location.href=u.href,380)});
addEventListener('pageshow',e=>{if(e.persisted)B.classList.remove('leave')});   // back button restores the page
