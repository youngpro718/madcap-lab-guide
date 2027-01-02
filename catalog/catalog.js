// Draws the catalog out of data.js. #id opens one thing, #category-id opens one group.
const main=document.getElementById('main'),all=CATS.flatMap(c=>c.items.map(i=>({...i,cat:c}))),find=id=>all.find(i=>i.id===id)
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]))
const src=p=>p.includes('/')?p:`img/${p}.webp`
const art=i=>`<div class="art ${['small','hue','ring','wide'].filter(k=>i[k]).join(' ')}" style="--t:${i.cat.tone}"><img src="${src(i.pic)}" alt="" loading="lazy">${i.sign?`<span class="sign">${i.sign}</span>`:''}${i.who||i.rare?`<span class="tag">${i.who||'Rare'}</span>`:''}</div>`
const tile=i=>`<li><a class="tile" href="#${i.id}">${art(i)}<b>${esc(i.name)}</b><small>${esc(i.is)}</small></a></li>`
const words=i=>[i.name,i.is,...i.does,i.tip,i.who,i.cat.name,...Object.entries(i.facts).flat()].join(' ').toLowerCase()
let group='',query='',place=0
function list(){
  const q=query.trim().toLowerCase().split(/\s+/).filter(Boolean),rank=i=>q.every(w=>i.name.toLowerCase().includes(w))?0:1
  const html=CATS.filter(c=>q.length||!group||c.id===group).map(c=>{
    const hits=all.filter(i=>i.cat===c&&q.every(w=>words(i).includes(w))).sort((a,b)=>q.length?rank(a)-rank(b):0)
    return {best:q.length&&hits.length?rank(hits[0]):0,html:hits.length?`<section style="--t:${c.tone}"><h2>${esc(c.name)}</h2><p>${esc(c.say)}</p><ul class="grid">${hits.map(tile).join('')}</ul></section>`:''}
  }).sort((a,b)=>a.best-b.best).map(x=>x.html).join('')
  document.getElementById('list').innerHTML=html||'<p class="none">Nothing by that name. Try a shorter word.</p>'
  document.querySelectorAll('.chips button').forEach(b=>b.setAttribute('aria-pressed',String(!q.length&&b.dataset.id===group)))
}
function home(){
  document.title='The Catalog · Madcap Lab'
  main.innerHTML=`<div class="intro"><h1>Everything in the game</h1><p>${all.length} things. Tap any one to see what it does, what it costs and how you get it.</p></div>
<div class="tools"><input id="q" type="search" placeholder="Find anything" aria-label="Find anything" autocomplete="off"><div class="chips"><button data-id="">All</button>${CATS.map(c=>`<button data-id="${c.id}" style="--t:${c.tone}">${esc(c.name)}</button>`).join('')}</div></div><div id="list"></div>
<p class="foot">Shows the game as it was on ${CHECKED}. Where two or three numbers are listed, they are for Easy, Medium and Hard.</p>`
  const q=document.getElementById('q');q.value=query;q.oninput=()=>{query=q.value;list()}
  main.querySelector('.chips').onclick=e=>{const b=e.target.closest('button');if(!b)return;query=q.value='';group=b.dataset.id;history.replaceState(null,'',group?'#'+group:'#');list()}
  list();main.querySelector('.chips [aria-pressed=true]')?.scrollIntoView({block:'nearest',inline:'center'})
}
function card(i){
  const k=i.cat.items.findIndex(x=>x.id===i.id),n=i.cat.items,prev=n[(k+n.length-1)%n.length],next=n[(k+1)%n.length],facts=Object.entries(i.facts)
  const rel=(i.rel||[]).map(find).filter(Boolean)
  document.title=`${i.name} · Madcap Lab`
  main.innerHTML=`<a class="back" href="#${group}">‹ ${group?esc(CATS.find(c=>c.id===group).name):'Everything'}</a>
<article class="card" style="--t:${i.cat.tone}">${art(i)}<div><p class="kind">${esc(i.cat.name)}</p><h1>${esc(i.name)}</h1><p class="is">${esc(i.is)}</p><h2>What it does</h2><ul class="does">${i.does.map(d=>`<li>${esc(d)}</li>`).join('')}</ul>
${facts.length?`<dl>${facts.map(([a,b])=>`<div><dt>${esc(a)}</dt><dd>${esc(b)}</dd></div>`).join('')}</dl>`:''}${i.tip?`<p class="tip">${esc(i.tip)}</p>`:''}${i.more?`<a class="more" href="${i.more[0]}">${esc(i.more[1])}</a>`:''}</div></article>
${rel.length?`<div class="rel"><h2>Goes with</h2><ul class="grid">${rel.map(tile).join('')}</ul></div>`:''}<div class="turn"><a href="#${prev.id}">‹ ${esc(prev.name)}</a><a href="#${next.id}">${esc(next.name)} ›</a></div>`
}
function route(){
  const id=decodeURIComponent(location.hash.slice(1)),i=find(id)
  if(i){if(document.getElementById('list'))place=scrollY;card(i);scrollTo(0,0)}
  else{const was=!document.getElementById('list');group=CATS.some(c=>c.id===id)?id:'';home();if(was)scrollTo(0,place)}
}
addEventListener('hashchange',route);route()
