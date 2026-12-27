(() => {
'use strict';
const track=document.querySelector('#projects');
if(track){
 const cards=[...track.querySelectorAll('.project-card')],dots=document.querySelector('.carousel-dots'),prev=document.querySelector('[data-carousel="prev"]'),next=document.querySelector('[data-carousel="next"]'),toggle=document.querySelector('#toggle-grid');
 const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 let buttons=[],stops=[];
 function getStops(){const max=Math.max(0,track.scrollWidth-track.clientWidth),left=cards[0].offsetLeft;return [...new Set(cards.map(c=>Math.round(Math.max(0,Math.min(max,c.offsetLeft-left)))))]}
 function syncDots(){const nextStops=getStops();if(nextStops.join(',')===stops.join(',')&&buttons.length)return;stops=nextStops;dots.replaceChildren();buttons=stops.map((left,i)=>{const b=document.createElement('button');b.type='button';b.setAttribute('aria-label','Show project group '+(i+1));b.addEventListener('click',()=>track.scrollTo({left,behavior:reduced?'auto':'smooth'}));dots.append(b);return b})}
 function update(){syncDots();const max=track.scrollWidth-track.clientWidth,active=stops.reduce((m,x,i)=>Math.abs(x-track.scrollLeft)<Math.abs(stops[m]-track.scrollLeft)?i:m,0);buttons.forEach((b,i)=>{b.classList.toggle('active',i===active);b.setAttribute('aria-current',i===active?'true':'false')});prev.disabled=track.scrollLeft<2;next.disabled=track.scrollLeft>=max-3}
 prev.addEventListener('click',()=>track.scrollBy({left:-track.clientWidth*.9,behavior:reduced?'auto':'smooth'}));next.addEventListener('click',()=>track.scrollBy({left:track.clientWidth*.9,behavior:reduced?'auto':'smooth'}));track.addEventListener('scroll',update,{passive:true});window.addEventListener('resize',update);
 toggle.addEventListener('click',()=>{const grid=track.classList.toggle('grid-mode');toggle.textContent=grid?'Switch to carousel':'Show all projects';toggle.setAttribute('aria-pressed',String(grid));dots.hidden=grid;prev.hidden=grid;next.hidden=grid;if(!grid)update()});update();
}
const links=[...document.querySelectorAll('a.zoom-link')];
if(links.length&&typeof HTMLDialogElement!=='undefined'){
 const dlg=document.createElement('dialog');dlg.className='figure-dialog';dlg.setAttribute('aria-label','Research figure viewer');dlg.innerHTML='<div class="dialog-header"><strong class="figure-caption">Research figure</strong><button type="button" class="close-figure" aria-label="Close enlarged image">×</button></div><div class="dialog-picture"><img alt=""></div><div class="figure-nav"><button type="button" class="figure-prev" aria-label="Previous figure">←</button><a target="_blank" rel="noopener" class="figure-open">Open original image ↗</a><button type="button" class="figure-next" aria-label="Next figure">→</button></div>';document.body.append(dlg);
 let current=0,previousFocus=null;
 function show(i){current=Math.max(0,Math.min(links.length-1,i));const a=links[current],img=a.querySelector('img'),viewer=dlg.querySelector('img');viewer.src=a.href;viewer.alt=img?.alt||'Project figure';dlg.querySelector('.figure-caption').textContent=(img?.alt||'Project figure')+' ('+(current+1)+' / '+links.length+')';dlg.querySelector('.figure-open').href=a.href;dlg.querySelector('.figure-prev').disabled=current===0;dlg.querySelector('.figure-next').disabled=current===links.length-1}
 links.forEach((a,i)=>a.addEventListener('click',e=>{if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;e.preventDefault();previousFocus=a;show(i);dlg.showModal();dlg.querySelector('.close-figure').focus()}));
 dlg.querySelector('.close-figure').addEventListener('click',()=>dlg.close());dlg.querySelector('.figure-prev').addEventListener('click',()=>show(current-1));dlg.querySelector('.figure-next').addEventListener('click',()=>show(current+1));dlg.addEventListener('click',e=>{if(e.target===dlg)dlg.close()});dlg.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'){e.preventDefault();show(current-1)}else if(e.key==='ArrowRight'){e.preventDefault();show(current+1)}});dlg.addEventListener('close',()=>previousFocus?.focus());
}
const outline=[...document.querySelectorAll('.outline-links a')];
const outlineToggle=document.querySelector('.outline-toggle');if(outlineToggle){outlineToggle.addEventListener('click',()=>{const opened=outlineToggle.closest('.page-outline').classList.toggle('expanded');outlineToggle.setAttribute('aria-expanded',String(opened))});outline.forEach(a=>a.addEventListener('click',()=>{outlineToggle.closest('.page-outline').classList.remove('expanded');outlineToggle.setAttribute('aria-expanded','false')}))}
if(outline.length){
 const progress=document.createElement('div');progress.className='progress-bar';progress.setAttribute('aria-hidden','true');document.body.append(progress);
 const targets=outline.map(a=>document.getElementById(a.hash.slice(1)));
 function updateReading(){const y=window.scrollY,denom=document.documentElement.scrollHeight-window.innerHeight;progress.style.width=(denom>0?Math.min(100,y/denom*100):100)+'%';let active=0;targets.forEach((t,i)=>{if(t&&t.getBoundingClientRect().top<170)active=i});outline.forEach((a,i)=>a.classList.toggle('is-active',i===active))}
 window.addEventListener('scroll',updateReading,{passive:true});updateReading();
}
document.querySelectorAll('details.research-dropdown').forEach(d=>{document.addEventListener('click',e=>{if(!d.contains(e.target))d.open=false});d.addEventListener('keydown',e=>{if(e.key==='Escape')d.open=false})});
})();
