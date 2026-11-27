/* LC WEB CODE / REV 08 — service chooser; one detail panel at a time. */
(() => {
 'use strict';
 const root=document.getElementById('servicesInteractive');
 if(!root) return;
 const choices=Array.from(root.querySelectorAll('[data-service-choice]'));
 const panels=new Map(Array.from(root.querySelectorAll('.service-reveal[id]')).map(panel=>[panel.id.replace('service-panel-',''),panel]));
 function setService(key){
   for(const choice of choices){
     const selected=key===choice.dataset.serviceChoice;
     choice.setAttribute('aria-expanded',String(selected));
     const panel=panels.get(choice.dataset.serviceChoice);
     if(panel) panel.hidden=!selected;
   }
 }
 choices.forEach(choice=>choice.addEventListener('click',()=>{
   const key=choice.dataset.serviceChoice;
   setService(choice.getAttribute('aria-expanded')==='true'?null:key);
 }));
 root.querySelectorAll('[data-service-close]').forEach(button=>button.addEventListener('click',()=>{
   const panel=button.closest('.service-reveal');
   setService(null);
   const choice=panel&&root.querySelector('#service-choice-'+panel.id.replace('service-panel-',''));
   if(choice) choice.focus({preventScroll:true});
 }));
 root.addEventListener('keydown',event=>{
   if(event.key==='Escape'){
     const active=choices.find(choice=>choice.getAttribute('aria-expanded')==='true');
     if(active){setService(null);active.focus({preventScroll:true});}
   }
 });
 setService(null);
})();
