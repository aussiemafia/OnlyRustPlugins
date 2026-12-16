(()=>{
 const shots=window.onlyRustCatalog.filter(p=>p.image);
 let index=1;
 const byId=id=>document.getElementById(id);
 function change(delta){
   index=(index+delta+shots.length)%shots.length;
   const p=shots[index], img=byId('scene');
   img.src='assets/'+p.image;
   img.alt=p.alt;
   byId('sceneName').textContent=p.name;
   byId('sceneLink').href=byId('sceneName').href=p.id+'.html';
   byId('sceneIndex').textContent=p.num+' / '+String(shots.length).padStart(2,'0')+' · '+(p.id==='hover-sled'?'MODEL REFERENCE':p.status.toUpperCase());
   if(!document.documentElement.classList.contains('paused'))img.animate([{opacity:.4},{opacity:1}],{duration:420});
 }
 byId('nextShot').onclick=()=>change(1);
 byId('prevShot').onclick=()=>change(-1);
 const entrance=byId('entrance');
 document.querySelector('a[href="#intro"]').onclick=e=>{e.preventDefault();entrance.hidden=false;document.documentElement.classList.add('has-entrance');byId('storefront').inert=true;byId('enterWorld').focus()};
 byId('enterWorld').onclick=()=>{entrance.hidden=true;document.documentElement.classList.remove('has-entrance');byId('storefront').inert=false;document.querySelector('.brand').focus()};
})();
