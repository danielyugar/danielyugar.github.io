{
const R=document.documentElement,tg=document.getElementById("tg");
tg.onclick=()=>{const d=R.dataset.theme==="dark"||(!R.dataset.theme&&matchMedia("(prefers-color-scheme:dark)").matches);R.dataset.theme=d?"light":"dark";try{localStorage.setItem("tema",R.dataset.theme)}catch(e){}};
document.querySelectorAll(".card,.row,.edu li,.lab,.wk,.pj,.cat,.kv div").forEach(e=>e.classList.add("rv"));document.querySelectorAll(".mt").forEach(e=>e.classList.add("rv"));
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll(".rv").forEach(e=>io.observe(e));
const red=matchMedia("(prefers-reduced-motion:reduce)").matches;
document.querySelectorAll(".count").forEach(el=>{const n=+el.textContent;if(red)return;el.textContent="0";const ob=new IntersectionObserver(([e])=>{if(!e.isIntersecting)return;ob.disconnect();const t0=performance.now();const f=t=>{const k=Math.min(1,(t-t0)/1100);el.textContent=Math.round(n*(1-(1-k)**3));if(k<1)requestAnimationFrame(f)};requestAnimationFrame(f)});ob.observe(el)});
}