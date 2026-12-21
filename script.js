const toggle=document.querySelector('.nav-toggle');
const nav=document.querySelector('.site-header nav');
const close=()=>{nav.classList.remove('open');toggle.setAttribute('aria-expanded','false');toggle.querySelector('span').textContent='+'};
toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));toggle.querySelector('span').textContent=open?'−':'+'});
const links=Array.from(nav.querySelectorAll('a'));
links.forEach(a=>a.addEventListener('click',close));
document.addEventListener('keydown',e=>{if(e.key==='Escape')close()});
const sections=links.map(a=>document.querySelector(a.hash));
let ticking=false;
function setActive(){let active=null;const limit=window.innerHeight*.32;for(const section of sections){if(section.getBoundingClientRect().top<=limit)active=section.id}if(window.scrollY+window.innerHeight>=document.documentElement.scrollHeight-4)active=sections[sections.length-1].id;links.forEach(a=>{const selected=a.hash==='#'+active;a.classList.toggle('active',selected);if(selected)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')});ticking=false}
window.addEventListener('scroll',()=>{if(!ticking){ticking=true;requestAnimationFrame(setActive)}},{passive:true});
window.addEventListener('resize',setActive);setActive();
