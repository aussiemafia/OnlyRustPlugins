const search=document.querySelector('input'),cards=[...document.querySelectorAll('article[data-q]')];
if(search){
 const clean=s=>s.toLowerCase().replace(/[^a-z0-9]/g,'');
 function filter(){let n=0;for(const a of cards){a.hidden=!clean(a.dataset.q+' '+a.textContent).includes(clean(search.value));if(!a.hidden)n++}
 document.querySelector('#count').textContent=n?n+' of '+cards.length:'No match. Try a shorter name.'}
 search.addEventListener('input',filter);filter()
}
let timer;const note=document.createElement('div');note.id='notice';note.setAttribute('role','status');note.hidden=true;document.body.append(note);
document.querySelectorAll('button').forEach(b=>b.onclick=async()=>{
 const code=b.querySelector('code');
 try{await navigator.clipboard.writeText(code.textContent);note.textContent='Copied '+code.textContent}
 catch{const r=document.createRange();r.selectNodeContents(code);getSelection().removeAllRanges();getSelection().addRange(r);note.textContent='Selected. Use Copy.'}
 note.hidden=false;clearTimeout(timer);timer=setTimeout(()=>note.hidden=true,2300)
})
