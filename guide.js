{
// Draws the pages from pages.js: who writes decides the paper, the hand and the room.
const $=(s,r=document)=>r.querySelector(s),esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const FULL={q:'Quirk',f:'Felix',o:'Otto'},DIR={q:'quirk',f:'felix',o:'otto'};
const MOODS={q:['calm','joy','sly','worry','shock'],f:['joy','talk','shock','think','calm'],o:['calm','blink','talk','think','grumpy']};
let turn={q:0,f:0,o:0};const face=(by,mood)=>`look/${DIR[by]}_${mood||MOODS[by][turn[by]++%MOODS[by].length]}.webp`;
const TAIL='<svg viewBox="0 0 44 26" aria-hidden="true"><path d="M1 6c5 5 7-5 11 1s4 9 9 8 6-1 9 4 5 5 12 5"/></svg>';
// ~~crossed out~~, **bold**, and a word that nods off~
const ink=s=>esc(s).replace(/~~(.+?)~~/g,'<s>$1</s>').replace(/(\S+)~(?=\s|$)/g,`<span class="slur">$1${TAIL}</span>`).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>');
const whose=(s,by)=>/^[qfo]:/.test(s)?[s[0],s.slice(2)]:[by,s];
const butt=b=>b?`<aside class="butt ${b[0]}" aria-label="${FULL[b[0]]} butts in"><img alt="" src="${face(b[0])}" loading="lazy"><p class="bit w">${ink(b[1])}</p></aside>`:'';
// Lines by the same hand share a paper.
function papers(list,by){
  const runs=[];list.forEach(s=>{const [w,t]=whose(s,by),l=runs[runs.length-1];l&&l.w===w?l.t.push(t):runs.push({w,t:[t]})});
  return runs.map((r,i)=>r.w==='f'?`<ul class="paper f slips"${runs.length>1?' aria-label="Felix"':''}>${r.t.map(t=>`<li class="slip w">${ink(t)}</li>`).join('')}</ul>`:`<ul class="paper ${r.w}${r.w==='o'&&i%2==0?' ring':''}"${runs.length>1?` aria-label="${FULL[r.w]}"`:''}>${r.t.map(t=>`<li class="w">${ink(t)}</li>`).join('')}</ul>`).join('');
}

// ---- Films: one or two clips on a shared clock.
let speed=.5,stopped=matchMedia('(prefers-reduced-motion:reduce)').matches;const players=[];
// A film is only fetched when it comes near: together they are far too much for a phone.
const size=c=>SIZES[c]||[480,616],film=(clip,label)=>`<figure><video muted playsinline preload="none" data-src="clips/${clip}.mp4" style="--r:${(size(clip)[0]/size(clip)[1]).toFixed(4)}"></video>${label?`<figcaption>${esc(label)}</figcaption>`:''}</figure>`;
const controls=n=>`<div class="play"><button class="go" aria-label="Play or pause ${esc(n)}">Pause</button><button class="back" aria-label="Back a moment">◀</button><button class="fwd" aria-label="Forward a moment">▶</button><input type="range" min="0" max="1000" value="0" aria-label="Position in ${esc(n)}"></div>`;
const artwork={Arrival:'981/1602',Cycle:'981/1602',Brewster:'660/825',BrewsterSheet:'1122/1402',BrewsterMoves:'1'};
const shot=([src,label])=>Object.hasOwn(artwork,src)?`<figure class="shot"><a href="img/${src}.webp" aria-label="View full size: ${esc(label)}"><img loading="lazy" style="display:block;width:100%;height:auto;aspect-ratio:${artwork[src]}" src="img/${src}.webp" alt="${esc(label)}"></a><figcaption>${esc(label)} · <a href="img/${src}.webp" style="color:inherit">Full size</a></figcaption></figure>`:/^(cover|s_|r_)/.test(src)?`<figure class="shot"><img alt="${esc(label)}" src="img/${src}.webp" loading="lazy"><figcaption>${esc(label)}</figcaption></figure>`:`<div class="shot film">${film(src,label)}${controls(label)}</div>`;
function player(box){
  const v=[...box.querySelectorAll('video')],bar=$('input',box),go=$('.go',box),p={v,on:true,seen:false,box};
  const long=()=>v.reduce((a,b)=>(b.duration||0)>(a.duration||0)?b:a),len=()=>long().duration||1;
  const seek=t=>{t=Math.max(0,Math.min(len()-.05,t));v.forEach(x=>x.currentTime=Math.min(t,(x.duration||t)-.05));bar.value=t/len()*1000};
  p.sync=()=>{const run=p.on&&p.seen&&!stopped;go.textContent=p.on&&!stopped?'Pause':'Play';v.forEach(x=>{x.playbackRate=speed;if(run&&!x.ended)x.play().catch(()=>{});else x.pause()})};
  p.tick=()=>{if(p.on&&p.seen&&!stopped){bar.value=long().currentTime/len()*1000;if(v.every(x=>x.ended||x.duration-x.currentTime<.04)){v.forEach(x=>x.currentTime=0);p.sync()}}};
  go.onclick=()=>{if(stopped){stopped=false;players.forEach(q=>q.on=q===p);paintBar();players.forEach(q=>q.sync())}else{p.on=!p.on;p.sync()}};
  const step=d=>{p.on=false;p.sync();seek(long().currentTime+d)};
  $('.back',box).onclick=()=>step(-.1);$('.fwd',box).onclick=()=>step(.1);
  bar.oninput=()=>{p.on=false;p.sync();seek(bar.value/1000*len())};
  players.push(p);near.observe(box);eye.observe(box);return p;
}
const fetchFilms=box=>box.querySelectorAll('video[data-src]').forEach(v=>{v.preload='auto';v.src=v.dataset.src;v.removeAttribute('data-src')});
const near=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){fetchFilms(e.target);near.unobserve(e.target)}}),{rootMargin:'700px'});
const eye=new IntersectionObserver(es=>es.forEach(e=>{const p=players.find(p=>p.box===e.target);if(p){p.seen=e.isIntersecting;p.sync()}}),{threshold:.15});
setInterval(()=>players.forEach(p=>p.tick()),60);

const names={};

const biography=id=>['otto','felix','quirk','brewster'].includes(id)
  ? `<p><a style="color:inherit;font:bold 18px system-ui" href="crew/index.html#${id}">Read the biography &amp; short story →</a></p>` : '';
const card=x=>{names[x.id]=x.name;
  const img=/\./.test(x.img)?x.img:x.img+'.webp',media=x.clip?`<div class="shot film">${x.plain?`<div class="duo">${film(x.plain,'Regular gun')}${film(x.clip,x.name)}</div>`:film(x.clip)}${controls(x.name)}</div>`:'';
  const own=x.say.filter(s=>whose(s,x.by)[0]===x.by),rest=x.say.filter(s=>whose(s,x.by)[0]!==x.by),mine=own.map(s=>whose(s,x.by)[1]);
  return `<article class="card ${x.by}" id="${x.id}"><div class="paper one ${x.by}${x.clip&&!x.plain&&size(x.clip)[0]/size(x.clip)[1]<.8?' beside':''}">${media}<div><div class="top"><img alt="" src="img/${img}" loading="lazy"><div><h3>${x.name}</h3><p class="w">${ink(x.tag)}</p></div></div><ul>${mine.map(t=>`<li class="w">${ink(t)}</li>`).join('')}</ul>${x.good?`<div class="verdict"><p class="w"><b>Good for:</b> ${ink(x.good)}</p><p class="w"><b>But:</b> ${ink(x.snag)}</p></div>`:''}</div></div>${rest.length?`<div class="stackpaper" style="margin-top:18px">${papers(rest,x.by)}</div>`:''}${butt(x.butt)}${biography(x.id)}${fieldAtlas.related(x.id)}</article>`};
const head=(by,title,say)=>`<header class="head"><img alt="${FULL[by]}" src="${face(by)}"><div><h2>${title}</h2>${say?`<p class="w">${ink(say)}</p>`:''}</div></header>`;
const chapter=c=>{names[c.id]=c.title;
  const media=c.media.length?`<div class="media${c.media.length>1?' many':''}">${c.media.map(shot).join('')}</div>`:`<p class="wait w">${ink(c.wait||'')}</p>`;
  return `<section class="room ${c.by}" id="${c.id}"><div class="in">${head(c.by,c.title)}<div class="grid">${media}<div><div class="stackpaper">${papers(c.now,c.by)}</div>${butt(c.butt)}${biography(c.id)}${fieldAtlas.related(c.id)}</div></div></div></section>`};
const slot=s=>`<section class="room ${s.by}" id="${s.id}"><div class="in">${head(s.by,s.title,s.say)}${s.plain?`<div class="paper one ${s.by} regular"><img alt="" src="img/${s.plain[0]}.png"><p class="w"><b>${s.plain[1]}.</b> ${ink(s.plain[2])}</p></div>`:''}<div class="cards">${s.items.map(x=>card(x)).join('')}</div></div></section>`;
const part=id=>{const p=PARTS.find(p=>p.id===id);return `<section class="part ${p.by}" id="${id}"><img alt="${FULL[p.by]}" src="${face(p.by,'joy')}"><h2>${p.title}</h2><p class="w">${ink(p.say)}</p></section>`};

$('#desks').innerHTML=[['q','I wrote the clever parts. ~~All of it.~~ The parts about light, eyes and things that copy me.'],['f','I wrote the LOUD parts! Rules, chains, everything that explodes! Look for the POST-ITS!'],['o','I wrote mine on napkins. There is coffee on them. That is how you know they are mi~']].map(([by,t])=>`<div class="deskpic ${by}"><img alt="${FULL[by]}" src="${face(by,by==='o'?'calm':'joy')}"><p class="w">${ink(t)}</p></div>`).join('');
const STOPS=[['school','Training','cover1'],['hollow','The Hollow','cover2'],['bog','The Bog','cover3'],['crash','The Crash','cover4'],['caves','Whispering Caves','cover5'],['shore','Fuse Beach','cover6'],['rust','Rust Beach','cover7'],['stars','The Observatory','cover8']];
const bench=`<section class="room q" id="compare"><div class="in">${head('q','Put two side by side','Pick any two and watch them together. ~~Mine wins.~~')}<div class="shot film" id="bench" style="max-width:760px"></div></div></section>`;
const map=`<section class="room f" id="map"><div class="in">${head('f','The way through','One new trick at each stop! Tap one to read about it!')}<div class="stops">${STOPS.map(([id,name,pic],i)=>`<a href="#${id}"><img alt="" src="img/${pic}.webp" loading="lazy"><b>${i?i+'. ':''}${name}</b></a>`).join('')}</div></div></section>`;
const creatures=`<section class="room o" id="creatures"><div class="in">${head('o','Who eats whom')}<div class="paper o one eats"><div class="w"><img alt="" src="img/Mote.webp">Mote. Eats nothing</div><div class="w"><img alt="" src="img/NibFull.webp">Nib. Eats Motes</div><div class="w"><img alt="" src="img/GulpOpen.webp">Gulp. Eats Nibs</div></div><div class="cards">${CAST.map(x=>card(x)).join('')}</div></div></section>`;
const crew=`<section class="room q" id="scientists"><div class="in">${head('q','Who we are','We each wrote about somebody else. ~~I regret that.~~')}<div class="cards">${CREW.map(x=>card(x)).join('')}</div></div></section>`;
$('#main').innerHTML=part('p-cast')+fieldAtlas.shelf()+creatures+part('p-rules')+RULES.map(chapter).join('')+part('p-gun')+SLOTS.map(slot).join('')+slot(ARMS)+bench+part('p-us')+crew+US.map(chapter).join('')+part('p-rooms')+ROOMS.map(chapter).join('')+part('p-places')+map+PLACES.map(chapter).join('')+part('p-rest')+REST.map(chapter).join('');

// ---- Two films side by side.
const opts=k=>`<option value="r1414">Regular gun</option>`+SLOTS.filter(s=>s.items.some(x=>x.plain)).map(s=>`<optgroup label="${s.title}">${s.items.filter(x=>x.plain).map(x=>`<option value="${x.clip}"${x.id===k?' selected':''}>${x.name}</option>`).join('')}</optgroup>`).join('');
$('#bench').innerHTML=`<div class="pick"><label>Watch <select id="left">${opts('twin')}</select></label><label>beside <select id="right">${opts('split')}</select></label></div><div class="duo">${film('p01','Twin Scoop')}${film('p02','Splitter')}</div>${controls('the comparison')}`;
document.querySelectorAll('main .film').forEach(b=>{if(b.id!=='bench')player(b)});
const two=player($('#bench'));
['left','right'].forEach((id,i)=>$('#'+id).onchange=e=>{const f=$('#bench').querySelectorAll('figure')[i],v=$('video',f);v.removeAttribute('data-src');v.src=`clips/${e.target.value}.mp4`;v.style.setProperty('--r',size(e.target.value)[0]/size(e.target.value)[1]);$('figcaption',f).textContent=e.target.selectedOptions[0].textContent;v.onloadedmetadata=()=>{two.v.forEach(x=>x.currentTime=0);two.on=true;two.sync()}});

function paintBar(){document.querySelectorAll('[data-s]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.s===speed));$('#all').setAttribute('aria-pressed',stopped);$('#all').innerHTML=(stopped?'Play':'Pause')+'<span class="long"> all</span>'}
document.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>{speed=+b.dataset.s;paintBar();players.forEach(p=>p.sync())});
$('#all').onclick=()=>{stopped=!stopped;if(!stopped)players.forEach(p=>p.on=true);paintBar();players.forEach(p=>p.sync())};
const plain=on=>{document.documentElement.classList.toggle('easy',on);$('#easy').setAttribute('aria-pressed',on);try{localStorage.setItem('quirk-plain',on?1:'')}catch{}};
$('#easy').onclick=()=>plain(!document.documentElement.classList.contains('easy'));try{if(localStorage.getItem('quirk-plain'))plain(true)}catch{}
const row=x=>`<a href="#${x.id}"><i class="dot ${x.by}"></i>${x.title||x.name}</a>`,group=(p,list)=>`<section><b>${PARTS.find(q=>q.id===p).title}</b>${list.map(row).join('')}</section>`;
$('#links').innerHTML=group('p-cast',[{id:'atlas',title:'Field atlas',by:'o'},...CAST])+group('p-rules',RULES)+group('p-gun',[...SLOTS,ARMS,{id:'compare',by:'q',title:'Two side by side'}])+group('p-us',[{id:'scientists',by:'q',title:'Who we are'},...US])+group('p-rooms',ROOMS)+group('p-places',[{id:'map',by:'f',title:'The way through'},...PLACES])+group('p-rest',[...REST]);
$('#links').insertAdjacentHTML('afterbegin','<section><b>Gun Lab</b><a href="mechanics/index.html">Mechanics notebook →</a></section>');
$('#p-gun').insertAdjacentHTML('beforeend','<a href="mechanics/index.html" style="display:inline-block;background:#112632;color:white;padding:12px 18px;font:bold 17px system-ui">Compare current and approved rules →</a>');
for(const id of Object.values(notebookSections).flat()){
  const topic=document.getElementById(id);
  if(topic) (topic.querySelector('.head > div') || topic).insertAdjacentHTML('beforeend',notebookLink(id));
}
$('#links').addEventListener('click',e=>{if(e.target.closest('a'))$('#toc').open=false});
document.addEventListener('keydown',e=>{if(e.key==='Escape')$('#toc').open=false});document.addEventListener('click',e=>{if(!e.target.closest('#toc'))$('#toc').open=false});
paintBar();
// Links to the older pages (comics, character sheets, every piece) still work.
const go=()=>{const id=location.hash.slice(1);if(!id)return;const e=document.getElementById(id);if(e)e.scrollIntoView();else if(/^[\w-]+$/.test(id))location.replace('field-guide/#'+id)};
addEventListener('hashchange',()=>{const id=location.hash.slice(1);if(id&&!document.getElementById(id))go()});go();
}
