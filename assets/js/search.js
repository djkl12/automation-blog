
async function loadArticles(){try{const r=await fetch(ROOT+'data/articles.json');if(!r.ok)throw 0;return await r.json()}catch(e){return window.ARTICLES||[]}}
let ALL=[],CAT='';
function render(el,list){el.innerHTML=list.length?list.map(a=>`<a class="card" href="${ROOT}${a.url}"><span class="tag">${a.category}</span><h3>${a.title}</h3><p class="mut">${a.description}</p></a>`).join(''):'<p class="empty">No articles found.</p>'}
function apply(){const s=(document.getElementById('q')||{value:''}).value.toLowerCase();const l=ALL.filter(a=>(!CAT||a.category===CAT)&&(a.title+a.description+a.keywords.join(' ')+a.category).toLowerCase().includes(s));render(document.getElementById('list'),HOME?l.slice(0,3):l)}
function setCat(c,b){CAT=c;b.parentNode.querySelectorAll('button').forEach(x=>x.classList.remove('on'));b.classList.add('on');apply()}
loadArticles().then(d=>{ALL=d.filter(a=>!window.TYPE||a.type===window.TYPE);if(document.getElementById('list'))apply();const cf=document.getElementById('cats');if(cf){cf.innerHTML='<button class="btn on" onclick="setCat(\'\',this)">All</button>'+[...new Set(d.map(a=>a.category))].map(c=>`<button class="btn" onclick="setCat(\'${c.replace(/'/g,"\\'")}\',this)">${c}</button>`).join('')}});
