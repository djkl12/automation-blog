
const th=localStorage.getItem('theme');if(th)document.documentElement.dataset.theme=th;
function toggleTheme(){const d=document.documentElement;d.dataset.theme=d.dataset.theme==='dark'?'light':'dark';localStorage.setItem('theme',d.dataset.theme)}
function savePage(){const b=new Blob(['<!DOCTYPE html>\n'+document.documentElement.outerHTML],{type:'text/html'});const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=(location.pathname.split('/').pop()||'page.html');a.click()}
function toPDF(){alert('In the print dialog, choose "Save as PDF" as the destination.');window.print()}
function dl(name,text){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([text],{type:'text/plain'}));a.download=name;a.click()}
function copyEl(id){navigator.clipboard.writeText(document.getElementById(id).textContent);}
function tab(g,id,btn){document.querySelectorAll('[data-g='+g+']').forEach(e=>e.classList.remove('on'));document.getElementById(id).classList.add('on');btn.parentNode.querySelectorAll('button').forEach(b=>b.classList.remove('on'));btn.classList.add('on')}
document.addEventListener('keydown',e=>{if(e.ctrlKey&&e.key==='k'){e.preventDefault();const s=document.getElementById('q');if(s)s.focus()}})
