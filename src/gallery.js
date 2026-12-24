export default function initGallery() {
const q=s=>[...document.querySelectorAll(s)],$=s=>document.querySelector(s),dl=$('dialog'),big=dl.querySelector('img'),ph=q('#beyond img.ph'),t=$('.track'),bar=$('.bar span');let n=0;
const show=i=>{n=(i+ph.length)%ph.length;big.src=ph[n].src;big.alt=ph[n].alt};
const open=i=>{show(i);dl.showModal()};
ph.forEach((p,i)=>p.parentElement.onclick=()=>open(i));
$('#all').onclick=()=>open(0);
q('dialog button').forEach(b=>b.onclick=()=>+b.dataset.s?show(n+ +b.dataset.s):dl.close());
dl.onkeydown=e=>{if(e.key==='ArrowLeft')show(n-1);if(e.key==='ArrowRight')show(n+1)};
const move=d=>t.scrollBy({left:d*(t.querySelector('.pc').offsetWidth+32),behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});
const progress=()=>bar.style.width=Math.min(100,(t.scrollLeft+t.clientWidth)/t.scrollWidth*100)+'%';
$('#prev').onclick=()=>move(-1);$('#next').onclick=()=>move(1);
t.onkeydown=e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();move(e.key==='ArrowLeft'?-1:1)}};
t.onscroll=progress;onresize=progress;progress();
}
