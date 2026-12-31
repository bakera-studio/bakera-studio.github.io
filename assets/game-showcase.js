(function(){
 'use strict';
 const dialog=document.querySelector('.showcase-dialog');
 const shots=Array.from(document.querySelectorAll('.showcase-shot'));
 if(!dialog||typeof dialog.showModal!=='function'||!shots.length)return;
 const large=dialog.querySelector('.showcase-large'),caption=dialog.querySelector('.showcase-caption');
 let index=0,trigger=null;
 function show(i){index=(i+shots.length)%shots.length;const img=shots[index].querySelector('img');large.src=img.currentSrc||img.src;large.alt=img.alt;caption.textContent=img.alt+'　'+(index+1)+' / '+shots.length;}
 shots.forEach((a,i)=>a.addEventListener('click',e=>{e.preventDefault();trigger=a;show(i);dialog.showModal();}));
 dialog.querySelector('.showcase-close').addEventListener('click',()=>dialog.close());
 dialog.querySelector('.showcase-prev').addEventListener('click',()=>show(index-1));
 dialog.querySelector('.showcase-next').addEventListener('click',()=>show(index+1));
 dialog.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'){e.preventDefault();show(index-1);}if(e.key==='ArrowRight'){e.preventDefault();show(index+1);}});
 dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();}});
 dialog.addEventListener('close',()=>{if(trigger)trigger.focus();});
})();
