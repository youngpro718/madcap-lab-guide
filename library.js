(()=>{
const $=s=>document.querySelector(s), library=$('#library'), dialog=$('#finder'), input=$('#finder input')
const external=(href,title,keywords='')=>({href,title,keywords})
const stories=external('crew/index.html','Scientists & stories','bios biographies characters')
const notebook=external('mechanics/index.html','Gun Lab mechanics notebook','battery heat overheating power crystals rules adjustments')
const catalog=external('catalog/index.html','The catalog: everything in the game','falling prizes icons buttons items list everything pictures')
const things=typeof CATS==='undefined'?[]:CATS.flatMap(c=>c.items.map(i=>external('catalog/index.html#'+i.id,i.name+' · Catalog',i.is+' '+c.name)))
const books=[
 ['p-rules','How to play','First catch, feeding, chains & scoring','img/Mote.webp',[
 external('trio/index.html#experiment','Try your first catch','tutorial interactive feeding'), 'getready','school','chains','tube','points','clock','timer','lastchance','losing','xp']],
 ['p-us','Scientists & stories','Otto, Felix, Quirk & Dr. Brewster','look/felix_joy.webp',[
 stories,...['Otto Oddball','Felix Fiasco','Quirk','Brewster'].map((name,i)=>external('crew/index.html#'+['otto','felix','quirk','brewster'][i],name+' · Biography',['Otto Audbahl','Felix Fiaschetti','Qh’vyrkk Zha’thruun superhero comic'][i])),
 ...['The Cold Cup','The Inside Pocket','Do Not Open','A Place at the Table'].map((name,i)=>external('crew/index.html#'+['cup','pocket','warning','credit'][i],name+' · Short story',['otto','felix','quirk','brewster'][i])),
 'arrival','madcap','scientists','otto','felix','quirk','brewster','brewster-art','emotes']],
 ['p-cast','Creatures & atlas','Food chain, anatomy & behavior','img/Nib.webp',['atlas','creatures',...CAST.map(x=>x.id),'cycle','hungry','asleep','jealous','charged','roots','things']],
 ['energy','Battery & crystals','Power, heat, pickups & effects','img/p21.png',['power','overload','crystal',...SLOTS.find(x=>x.id==='crystal').items.map(x=>x.id),'effects','slots','drops',notebook]],
 ['p-gun','Guns & attachments','Suction, upgrades & comparisons','img/p01.png',['arms','compare',...SLOTS.filter(x=>x.id!=='crystal').flatMap(s=>[s.id,...s.items.map(x=>x.id)]),notebook]],
 ['skills','Abilities & gear','Specials, wrist gadgets & backup','look/quirk_joy.webp',['abilities','specials','extras','wrist','radio',ARMS.id,...ARMS.items.map(x=>x.id)]],
 ['p-places','Stages & challenges','Training, routes & endless play','img/cover8.webp',['map',...PLACES.map(x=>x.id)]],
 ['p-rooms','Lab puzzles','Scientist rooms, clues & secrets','look/otto_think.webp',ROOMS.map(x=>x.id)],
 ['p-rest','Comics & films','Field comics, animations & artwork','img/cover1.webp',['book',external('field-guide/index.html#issues','Comic shelf'),external('field-guide/index.html#crew','Character sheets'),'moves','ammo','home',external('trio/index.html','Three perspectives')]]
]
const data=[...CAST,...CREW,...RULES,...US,...PLACES,...REST,...ROOMS,...[...SLOTS,ARMS].flatMap(x=>[x,...x.items])]
const labels={otto:'Otto · In action',felix:'Felix · In action',quirk:'Quirk · In action',map:'Stage map',atlas:'Illustrated field atlas',creatures:'Who eats whom',scientists:'Scientists in action',compare:'Compare two attachments',power:'Power and the battery',overload:'Overload',book:'The comic books'}
const aliases={otto:'Audbahl Oddball',overload:'heat overheating jam',power:'cost energy consumption',twin:'double scoop stacked',split:'splitter decoy',bolt:'lightning',brewster:'bean ottoman chad percolius coffee'}
const entries=books.map(([id,title,desc,img,items])=>({id,title,desc,img,items:items.map(x=>{
 if(typeof x!=='string')return x
 const obj=data.find(y=>y.id===x)
 return {id:x,title:labels[x]||obj.title||obj.name,href:'#'+x,keywords:[aliases[x],obj?.tag,obj?.say,obj?.now,obj?.good].flat().join(' ')}
})}))
const row=x=>`<a class="item" href="${x.href}"><span>${x.title}</span><b aria-hidden="true">${x.href.startsWith('#')?'→':'↗'}</b></a>`
const heading=()=>`<div class="splash"><div><span class="kicker">Madcap Lab</span><h1>Study guide</h1><a class="start" href="trio/index.html#experiment">Try your first catch →</a></div><div class="faces" aria-hidden="true">${['otto_calm','felix_joy','quirk_sly'].map(x=>`<img alt="" src="look/${x}.webp">`).join('')}</div></div>
<button id="lookup">Search creatures, gear, stories… <span>Search</span></button>
<a class="everything" href="catalog/index.html"><span aria-hidden="true">${['CheerSpark','CrystalLime','stopwatch','ToolClaw','Remote0','gold'].map(x=>`<img alt="" src="catalog/img/${x==='stopwatch'?'watch':x}.webp">`).join('')}</span><div><strong>Everything in the game</strong><small>Tap any prize, button, creature or gun part to see what it does</small></div><b aria-hidden="true">›</b></a><h2 class="browse">Browse by topic</h2><div class="directory">${entries.map(x=>`<a href="#${x.id}"><img alt="" src="${x.img}"><div><strong>${x.title}</strong><small>${x.desc}</small></div><b aria-hidden="true">›</b></a>`).join('')}</div>`
const sections=[...document.querySelectorAll('#main > section')]
function route(){
 const id=location.hash.slice(1)||'cover'
 if(id==='first')return location.replace('trio/index.html#experiment')
 const book=entries.find(x=>x.id===id)
 const owner=entries.find(x=>x.items.some(y=>y.id===id))
 const target=document.getElementById(id)
 if(!book&&!owner&&id!=='cover'&&!target&&/^[\w-]+$/.test(id))return location.replace('field-guide/#'+id)
 const active=owner?target?.closest('#main > section'):null
 sections.forEach(s=>s.hidden=s!==active)
 $('#main').hidden=!active
 $('#bar').hidden=!active||(!active.querySelector('.film')&&!active.querySelector('.w'))
 $('#bar [role=group]').hidden=!active?.querySelector('.film')
 $('#paging').innerHTML=''
 const back='<a class="back" href="#cover">← All topics</a>'
 if(active){
 const card=target.closest('.card')
 active.querySelectorAll('.card').forEach(x=>x.hidden=!!card&&x!==card)
 active.classList.toggle('single',!!card)
 const i=owner.items.findIndex(x=>x.id===id), next=owner.items[i+1]
 library.innerHTML=`<div class="trail"><a href="#${owner.id}">← ${owner.title}</a><span>${owner.items[i].title}</span></div>`
 $('#paging').innerHTML=`<a href="#${owner.id}">← ${owner.title}</a>${next?row(next):back}`
 }else if(book){
 library.innerHTML=back+`<h1>${book.title}</h1><div class="listing">${book.items.map(row).join('')}</div>`
 }else{
 library.innerHTML=heading()
 $('#lookup').onclick=openSearch
 }
 document.title=(book?.title||owner?.items.find(x=>x.id===id)?.title||'Study guide')+' · Madcap Lab'
 window.scrollTo(0,0)
 library.focus({preventScroll:true})
}
const all=[...things,...entries.map(x=>({title:x.title,href:'#'+x.id,keywords:x.desc})),...entries.flatMap(x=>x.items)]
function search(){
 const q=input.value.trim().toLowerCase()
 const normalize=s=>s.toLowerCase().replace(/[’']/g,'')
 const words=normalize(q).split(/\s+/)
 const matches=q?all.filter(x=>words.every(w=>normalize(x.title+' '+x.keywords).includes(w))).sort((a,b)=>Number(b.title.toLowerCase().includes(q))-Number(a.title.toLowerCase().includes(q))):all.slice(0,entries.length)
 $('#results').innerHTML=[...new Map(matches.map(x=>[x.href,x])).values()].map(row).join('')||'<p>No matches. Try “Mote”, “battery” or “Brewster”.</p>'
}
function openSearch(){dialog.showModal();search();input.focus();input.select()}
$('#find').onclick=openSearch
input.oninput=search
input.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();$('#results a')?.click()}}
$('#results').onclick=e=>{if(e.target.closest('a'))dialog.close()}
addEventListener('keydown',e=>{if(e.key==='/'&&!dialog.open){e.preventDefault();openSearch()}})
addEventListener('hashchange',route)
route()
})()
