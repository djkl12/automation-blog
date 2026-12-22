
const th=localStorage.getItem('theme')||(matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light');document.documentElement.dataset.theme=th;
function toggleTheme(){const d=document.documentElement;d.dataset.theme=d.dataset.theme==='dark'?'light':'dark';localStorage.setItem('theme',d.dataset.theme)}
function savePage(){const b=new Blob(['<!DOCTYPE html>\n'+document.documentElement.outerHTML],{type:'text/html'});const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=(location.pathname.split('/').pop()||'page.html');a.click()}
function toPDF(){alert('In the print dialog, choose "Save as PDF" as the destination.');window.print()}
function dl(name,text){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([text],{type:'text/plain'}));a.download=name;a.click()}
function copyEl(id){navigator.clipboard.writeText(document.getElementById(id).textContent)}
function tab(g,id,btn){document.querySelectorAll('[data-g='+g+']').forEach(e=>e.classList.remove('on'));document.getElementById(id).classList.add('on');btn.parentNode.querySelectorAll('button').forEach(b=>b.classList.remove('on'));btn.classList.add('on')}
(function(){
const R=(typeof ROOT==='string')?ROOT:'',NAME='Automation Engineering Hub',P=location.pathname;
const sec=/\/tools\/|tools\.html$/.test(P)?'tools':/\/articles\/|articles\.html$/.test(P)?'articles':/about\.html$/.test(P)?'about':'home';
const title=document.title.split('|')[0].trim();
const oldH=document.querySelector('header.top'),oldF=document.querySelector('footer');
const meta=oldF?oldF.innerHTML:NAME;
if(oldH)oldH.remove();if(oldF)oldF.remove();
const on=s=>sec===s?' class="on"':'';
const header=document.createElement('header');header.className='top';
header.innerHTML=`<div class="hbar"><a class="logo" href="${R}index.html" aria-label="${NAME} home"><span>⚙</span> ${NAME}</a>
<button class="btn burger" id="burger" aria-label="Menu" aria-expanded="false">☰</button>
<nav class="main" id="nav" aria-label="Main navigation">
<div class="item"><a href="${R}index.html"${on('home')}>Home</a></div>
<div class="item"><button${on('articles')} aria-haspopup="true">Articles ▾</button><div class="mega" id="mArt"><a href="${R}articles.html">All articles →</a></div></div>
<div class="item"><button${on('tools')} aria-haspopup="true">Tools ▾</button><div class="mega" id="mTool"><a href="${R}tools.html">All tools →</a></div></div>
<div class="item"><a href="${R}about.html"${on('about')}>About</a></div></nav>
<div class="tools"><button class="btn" id="openG" aria-label="Search">🔍 <span class="hide-m">Search</span> <kbd class="hide-m">Ctrl K</kbd></button><button class="btn" onclick="toggleTheme()" aria-label="Toggle dark mode">🌓</button></div></div>`;
const skip=document.createElement('a');skip.className='skip';skip.href='#content';skip.textContent='Skip to content';
document.body.prepend(header);document.body.prepend(skip);
const m=document.querySelector('main');if(m)m.id='content';
const secName={tools:'Tools',articles:'Articles',about:'About'}[sec];
let crumbs=`<span><a href="${R}index.html">Home</a></span>`;
if(sec!=='home'){const idx=sec==='about'?'about.html':sec+'.html';crumbs+=(/\/(tools|articles)\//.test(P))?`<span><a href="${R}${idx}">${secName}</a></span><span>${title}</span>`:`<span>${secName}</span>`}
header.insertAdjacentHTML('afterend',`<div class="docbar"><nav class="crumbs" aria-label="Breadcrumb">${crumbs}</nav><div class="bar"><button class="btn p" onclick="savePage()">💾 Save</button><button class="btn" onclick="toPDF()">📄 Save PDF</button><button class="btn" onclick="window.print()">🖨 Print</button></div></div>`);
const footer=document.createElement('footer');
footer.innerHTML=`<div class="fgrid"><div><h4>Learn</h4><a href="${R}articles.html">Articles</a><a href="${R}index.html">Latest tutorials</a></div><div><h4>Tools</h4><a href="${R}tools.html">All tools</a></div><div><h4>Site</h4><a href="${R}about.html">About &amp; contribute</a><a href="${R}sitemap.xml">Sitemap</a></div></div><div class="fmeta">${meta}</div>`;
document.body.appendChild(footer);
document.getElementById('burger').onclick=e=>{const s=document.getElementById('nav').classList.toggle('show');e.currentTarget.setAttribute('aria-expanded',s)};
document.querySelectorAll('.item>button').forEach(b=>b.onclick=()=>b.parentElement.classList.toggle('open'));
const g=document.createElement('div');g.id='gsearch';g.setAttribute('role','dialog');g.setAttribute('aria-modal','true');g.setAttribute('aria-label','Search');
g.innerHTML='<div class="sbox"><input id="gq" placeholder="Search tools and articles… (Esc to close)" autocomplete="off"><div id="gres"></div></div>';document.body.appendChild(g);
let DATA=[],sel=0;const Q=document.getElementById('gq'),RS=document.getElementById('gres');
const PAGES=[{title:'Home',url:'index.html',category:'Page'},{title:'Articles',url:'articles.html',category:'Page'},{title:'Tools',url:'tools.html',category:'Page'},{title:'About',url:'about.html',category:'Page'}];
function rend(){const t=Q.value.toLowerCase();const l=PAGES.concat(DATA).filter(a=>(a.title+' '+a.category+' '+(a.description||'')+' '+((a.keywords||[]).join(' '))).toLowerCase().includes(t)).slice(0,12);
RS.innerHTML=l.map((a,i)=>`<a href="${R}${a.url}" class="${i===sel?'sel':''}">${a.title} <small>${a.category}</small></a>`).join('')||'<p class="empty">No results</p>'}
function openG(){g.classList.add('show');Q.value='';sel=0;rend();Q.focus()}function closeG(){g.classList.remove('show')}
document.getElementById('openG').onclick=openG;g.onclick=e=>{if(e.target===g)closeG()};Q.oninput=()=>{sel=0;rend()};
document.addEventListener('keydown',e=>{
if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();openG()}
else if(e.key==='Escape')closeG();
else if(g.classList.contains('show')){const n=RS.querySelectorAll('a').length;
if(e.key==='ArrowDown'){sel=(sel+1)%n;rend()}else if(e.key==='ArrowUp'){sel=(sel-1+n)%n;rend()}
else if(e.key==='Enter'){const a=RS.querySelectorAll('a')[sel];if(a)location.href=a.href}}});
fetch(R+'data/articles.json').then(r=>r.ok?r.json():Promise.reject()).catch(()=>window.ARTICLES||[]).then(d=>{DATA=d;
const mk=(l,all)=>l.slice(0,8).map(a=>`<a href="${R}${a.url}">${a.title}<small>${a.category}</small></a>`).join('')+all;
document.getElementById('mTool').innerHTML=mk(d.filter(a=>a.type==='tool'),`<a href="${R}tools.html">All tools →</a>`);
document.getElementById('mArt').innerHTML=mk(d.filter(a=>a.type!=='tool'),`<a href="${R}articles.html">All articles →</a>`)}).catch(()=>{});
})();
