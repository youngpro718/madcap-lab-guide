'use strict';
const $=s=>document.querySelector(s), main=$('main'), all={};
const people={
 o:['Otto','Prof. Otto Oddball','Creatures & chemistry','I study what happens when you leave things alone. Sometimes I call it a nap.'],
 f:['Felix','Dr. Felix Fiasco','Guns, gears & stages','You can learn a lot by taking things apart. Like where that extra spring came from!'],
 q:['Quirk','Dr. Quirk','Power, holograms & AI','Energy, illusions and artificial intelligence. Finally, someone in this lab I can talk to.']
};
const keys=Object.keys(people);
const groups={
o:[['Life on the planet','creatures mote nib gulp swivel echo wick mine mooch'],['Chemistry & behavior','cycle hungry asleep jealous roots things bubble bait thermos room-otto'],['The expedition','arrival madcap otto abilities emotes losing']],
f:[['Your first experiment','first chains clock timer points lastchance slots getready'],['Guns & moving parts','arms bell suction beam crank own second twin corkscrew firm rude cables compare'],['Stage design','map school hollow bog crash caves shore rust stars plate endless finals tiers'],['The workshop','felix room-felix room-star wrist xp moves book']],
q:[['Power systems','power tube crystal lime violet ember charged overload drops'],['Electricity & illusions','holo split bolt lens jump rewind effects ammo specials extras'],['Computers & AI','quirk room-quirk brewster brewster-art radio file home']]};
const quick={o:['mote','gulp','cycle','arrival'],f:['first','arms','map','room-felix'],q:['power','holo','brewster','room-quirk']};
const getTitle=x=>x.title||x.name;
const titles={first:'Your first catch',creatures:'Who eats whom?',map:'Stage map',compare:'Compare gun parts',power:'Power & the battery',arms:'Gun anatomy',cycle:'The energy cycle', 'room-quirk':'Quirk’s computer','room-felix':'Felix’s puzzle box',hungry:'Poison',clock:'Falling rows',file:'Your profile'};
const title=id=>titles[id]||getTitle(all[id]);
const gun=[...SLOTS,ARMS],parts=gun.flatMap(s=>s.items);
const stops=PLACES.filter(x=>'school hollow bog crash caves shore rust stars'.split(' ').includes(x.id));
const more=[{id:'first',by:'f',title:'Your first catch',media:[['@catch','Felix’s field notes']],now:['**Tap a Mote** to catch it. It’s the fuzzy yellow one.','**Tap a Nib with a Gulp right above it.** The Nib eats the Mote. Look at those cheeks!','The Gulp eats the full Nib all by itself. POP! Crystals go into the tube.','Fill the tube and shoot one last Mote to win.']},{id:'creatures',by:'o',now:['Motes eat nothing. Nibs eat Motes. Gulps eat Nibs. Simple enough to remember before coffee.'],items:CAST},{id:'map',by:'f',now:['Pick a place to see how the board works there.'],items:stops},{id:'compare',by:'f',now:['Pick two clips. Play them together, or drag the slider to study a particular moment.']}];
for(const x of [...CAST,...RULES,...gun,...parts,...CREW,...US,...ROOMS,...PLACES,...REST,...more])all[x.id]=x;
const owner={},section={};
for(const k of keys)for(const [g,ids] of groups[k])for(const id of ids.split(' ')){if(!all[id]||owner[id])throw Error(id);owner[id]=k;section[id]=g}
for(const x of Object.values(all))if(!owner[x.id]){owner[x.id]=x.by;groups[x.by].push([getTitle(x),x.id])}
const ids=Object.keys(owner),count=k=>ids.filter(id=>owner[id]===k).length;
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const ink=s=>esc(s).replace(/~~(.+?)~~/g,'<s>$1</s>').replace(/\*\*(.+?)\*\*/g,'<strong>$1</strong>').replace(/~(?=\s|$)/g,'…');
const arrow='<svg class="arrow" aria-hidden="true" viewBox="0 0 32 24" fill="none" stroke="currentColor" stroke-width="3.6"><path d="M1 12H29M19 2L29 12 19 22"/></svg>';
const picture=k=>`<img class="portrait" alt="" src="art/${k}.webp" srcset="art/${k}-sm.webp 560w,art/${k}.webp 1000w" sizes="(max-width:700px) 65vw,40vw">`;
const chip=(k,label=people[k][0])=>`<a class="chip ${k}" href="#lab-${k}">${label}</a>`;
const link=(id,small=false)=>`<a href="#${id}" class="entry ${owner[id]}">${small?'':'<small>'+people[owner[id]][0]+'</small>'}<span>${esc(title(id))}</span>${arrow}</a>`;
const run=(ids,tiny=true)=>ids.map(id=>link(id,tiny)).join('');
const chain=()=>`<div class="chain">${['Mote','Nib','Gulp'].map(n=>`<img alt="${n}" src="art/guide-${n}.webp">`).join(arrow)}</div>`;
function home(){return `<section class="cover wrap"><div class="banner"><h1>Pick your scientist</h1><div class="rule"></div><b>One field guide. Three points of view.</b></div>
<div class="panels">${keys.map(k=>`<a class="panel ${k}" href="#lab-${k}">${picture(k)}${k==='o'?'<img class="intense portrait" src="art/focus.webp" alt="">':''}<div class="plate"><h2>${people[k][0]}</h2><div class="sub">${people[k][2]}</div></div><div class="go">${arrow}</div></a>`).join('')}</div>
<a class="entry f" href="../crew/index.html"><small>The crew</small><span>Meet the scientists · Bios &amp; short stories</span>${arrow}</a>
<a class="entry q" href="../mechanics/index.html"><small>Gun Lab</small><span>Mechanics notebook · Current and approved rules</span>${arrow}</a>
<a class="start" href="#experiment"><span class="tag">Try it</span><div><h2>Your first catch</h2><p>Feed a Nib. Watch all three explain the poof.</p></div>${chain()}${arrow}</a>
</section><section class="wrap more"><h2>From the lab</h2><div class="hot">${keys.map(k=>`<div>${balloon(k,labLines(k))}${run(quick[k],true)}</div>`).join('')}</div></section>`}
const nav=k=>`<div class="team wrap"><a class="back" aria-label="Back to field guide" href="#guide">← <span>Field guide</span></a>${keys.map(i=>chip(i)).join('')}</div>`;
function opening(k){
 if(k==='o')return `<div class="strip">
 <div class="sip"><b>Five minutes of peace.</b><i>sip…</i></div>
 <div class="intruder"><img src="../img/Mote.webp" alt="A Mote"><i>?!</i></div>
 <div class="stare"><b>That’s my coffee.</b><h1>Dr. Otto</h1></div>
 </div>`;
 if(k==='f')return `<div class="sunday"><div class="mast"><span>Madcap Lab<br>Sunday edition</span><h1>Felix’s Fiascos</h1><span>Mechanics<br>& inventions</span></div>
 <a class="tally" href="../field-guide/art/p3.webp" target="_blank" rel="noopener" aria-label="Open The Count comic. Otto asks how many particles they inhaled. Felix asks whether he means individually. A mountain of tally paper buries Felix."><div class="ask"></div><div class="answer"></div><div class="drown"></div></a></div>`;
 return `<div class="issue"><div class="charge"></div><div class="coverline"><b>Madcap Comics &nbsp; / &nbsp; № 01</b><h1>Dr.<br>Quirk</h1><p>Doctor of power!</p></div><i>ZZZAP!</i></div>`
}
function listing(k){
 const labels={o:'Chapter',f:'Episode',q:'Issue'};
 return nav(k)+`<div class="wrap world">${opening(k)}${invitation(k)}
 <div class="chapters">${groups[k].map(([g,s],i)=>`<section><h2><small>${labels[k]} 0${i+1}</small>${g}</h2>${sample(k,i)}${run(s.split(' '))}</section>`).join('')}</div></div>`
}
function directory(){return `<div class="wrap directory"><h1>All topics</h1>${invitation("f")}<div class="hot">${keys.map(k=>`<div>${chip(k)}${groups[k].map(([name,s])=>`<h2>${name}</h2>${run(s.split(' '))}`).join('')}</div>`).join('')}</div></div>`}
const parallels=[
['The food chain',['cycle','chains','tube']],
['Heavy lifting',['gulp','suction','power']],
['The gun',['bubble','arms','holo']],
['The crew',['otto','felix','quirk']],
['Coffee break',['room-otto','wrist','brewster']],
['Brewster',['abilities','own','brewster-art']],
['The puzzles',['room-otto','room-felix','room-quirk']],
['A tricky shot',['swivel','corkscrew','split']],
['The mission',['arrival','map','home']],
['First steps',['creatures','first','power']],
['Falling prizes',['bait','slots','drops']],
['Reading a lane',['jealous','clock','charged']],
['Staying alive',['asleep','lastchance','overload']],
['Crystals',['thermos','bell','crystal']],
['Strange behavior',['hungry','moves','effects']],
['In the Hollow',['roots','hollow','charged']],
['Gulp trouble',['hungry','bog','bolt']],
['Light in the caves',['echo','caves','power']],
['At the crash',['swivel','crash','jump']],
['Timed reactions',['wick','shore','overload']],
['Magnetic fields',['mine','rust','bolt']],
['In the Observatory',['mooch','stars','drops']],
['Reading the board',['nib','timer','effects']],
['Your first shot',['mote','school','tube']],
['Double trouble',['jealous','twin','lens']],
['The team',['madcap','book','radio']],
['What fits where',['things','compare','specials']],
['The star lock',['arrival','room-star','rewind']],
['Keeping score',['cycle','points','file']],
['The final stretch',['losing','finals','extras']]
];
const openings={
nib:'Watch his cheeks. One bite and he’s a fuse. Two and you’ll want to stand back.',
swivel:'A little color rubs off on him. Unfortunately, he also has a tongue.',
echo:'She can clear a room with one note. I usually need a flask.',
wick:'Very peaceful if you leave him where he is. I’ve been saying the same about myself.',
mooch:'See that flat patch on the floor? My crystals went in there.',
hungry:'A hungry Gulp beside a Nib starts swelling up. That gives you a little time to intervene.',
jealous:'Watch the next Nib when you feed his neighbor. You can almost hear him counting.',
roots:'Roots hold them still. Takes a bit of work to get lunch through.',
madcap:'They meant it as an insult. I’d already filled in the paperwork.',
otto:'Chemistry, coffee and a good chair. You’d be surprised how much I get done.',
emotes:'I try to keep a straight face. The other two have submitted evidence.',
timer:'Count the seconds. Every Gulp you burst buys you three more!',
slots:'Keep an eye on the empty slots. That’s where your next gadget goes!',
bell:'Start at the wide end! Change the bell and you change what the gun can pick up.',
crank:'I added a hook. Otto immediately found a way to hang a hat on it.',
second:'The trick is in the attachments. Same job, three very different machines!',
twin:'Two alike at the front? One scoop, one very full mouth!',
corkscrew:'A straight line would hit the first creature. Watch how the spiral gets around it!',
firm:'Weaken a Gulp first. Then try the pull again!',
school:'Watch one move, try it with a hint, then try it solo!',
hollow:'Roots pin the creatures in place. Try bouncing a shot off a Nib’s back!',
bog:'Look where the sick crystals land. The Gulps beside them start to swell.',
caves:'The lantern lights the front row. Spread the beam with two fingers to see farther.',
stars:'I drew up a perfectly good observatory. Then something moved in under the floor.',
plate:'No new rows! The puzzle is where to put the spare Motes.',
finals:'No timer this time. Work out the order before you use up your shots.',
felix:'I fixed one of Otto’s inventions. Then I got a job fixing the others!',
xp:'Wins build experience. We each put it to work a little differently.',
lime:'Twin Scoop or bubbles? Check the green charge before you commit.',
ember:'A little heat and the next shot pays double. Even in Otto’s gun.',
overload:'Chain enough bursts together and the machine goes into overdrive.',
drops:'Watch what falls after a chain. The bigger the chain, the better the charge.',
bolt:'Felix built the gun. I’m here to explain what the electricity does to a Gulp.',
jump:'Tap the creature. Tap its destination. Enjoy the part where distance becomes optional.',
quirk:'I came to observe humanity. Eleven minutes later, I had a team.',
'brewster-art':'Observe the eyebrows. A remarkably precise instrument for measuring the quality of a coffee.',
power:'POWER lifts heavy creatures. The ring tells you how long you can hold one. Two gauges. Very different emergencies.',
arms:'Three guns, three tricks. Watch the parts move when we swap them. I counted every spring twice!',
gulp:'He eats Nibs, falls asleep on an empty stomach and gets heavier as he sleeps. A fellow scientist.',
holo:'The Nib sees lunch. You see a hologram. Please keep this between us.',
mote:'See those feathers? Watch the little fellow long enough and he’ll show you how energy moves around this planet.',
brewster:'Meet the artificial intelligence behind Otto’s chair. Literally. He has published more papers than most of my department.',
map:'I drew up the route. Eight stops, eight different ways for a perfectly good shot to go sideways!',
first:'One catch. One shot. Then stand back!',
suction:'The stronger the pull, the heavier the load. Watch what that does to the battery.',
chains:'The first bite is your job. Line it up right and they’ll handle the rest!',
cycle:'I watched one disappear. Then I saw him again. It was easier to keep track when he sat in my cup.'
};
const asset=n=>'../img/'+n+(/\./.test(n)?'':'.webp');
const label=(k,s)=>balloon(k,s);
function notes(x,k){
 let list=[],a=Array.isArray(x.say)?x.say:x.now||[x.say];
 const put=(who,line)=>{if(!line)return;if(list.at(-1)?.who!==who)list.push({who,lines:[]});list.at(-1).lines.push(line)};
 for(let s of a){if(!s)continue;const m=s.match(/^([qof]):/);put(m?m[1]:x.by,m?s.slice(2):s)}
 if(x.good){put(x.by,'**Good for** · '+x.good);put(x.by,'**Watch out** · '+x.snag)}
 if(x.butt)put(...x.butt);
 return list.map(({who,lines})=>label(who,lines.map(l=>'<p>'+ink(l)+'</p>').join(''))).join('')
}
function still(path,caption){return `<figure><a href="${path}" target="_blank" rel="noopener"><img src="${path}" loading="lazy" alt="${esc(caption)}"></a><figcaption>${esc(caption)} ↗</figcaption></figure>`}
function movie(src,caption){return `<figure><video src="../clips/${src}.mp4" controls playsinline muted loop preload="metadata" aria-label="${esc(caption)}"></video><figcaption>${esc(caption)}</figcaption></figure>`}
const options=()=>[...new Map([['r1414','Regular gun'],...parts.filter(x=>x.clip).map(x=>[x.clip,x.name])])].map(([id,n])=>`<option value="${id}">${n}</option>`).join('');
function media(x){
 if(x.id==='creatures')return chain()
 if(x.id==='map')return '<div class="stages">'+stops.map((t,i)=>`<a href="#${t.id}"><img loading="lazy" alt="" src="../img/cover${i+1}.webp"><b>${title(t.id)}</b></a>`).join('')+'</div>'
 let a=(x.media||[]).map(([id,s])=>id[0]==='@'?still('art/catch.webp',s):/^(cover|s_|r_|Arrival|Cycle|Brewster)/.test(id)?still(asset(id),s):movie(id,s));
 if(x.clip){if(x.plain)a.push(movie(x.plain,'Regular gun'));a.push(movie(x.clip,x.name))}
 if(x.img)a.unshift(still(asset(x.img),x.tag||x.name))
 if(x.items&&x.plain)a.unshift(still(asset(x.plain[0]+'.png'),x.plain[1]+' · '+x.plain[2]))
 if(x.id==='compare')a=['p01','p02'].map((id,i)=>`<div><select aria-label="Gun part ${i+1}">${options()}</select>${movie(id,'Test '+(i+1))}</div>`)
 if(!a.length)return x.wait?'<div class="quote">'+ink(x.wait)+'</div>':''
 return (a.some(z=>z.includes('<video'))?`<div class="controls"><button id="sync">Play ${a.filter(z=>z.includes('<video')).length>1?'all':'clip'}</button><button id="pause">Pause</button><button id="stepBack" aria-label="Back one tenth of a second">−0.1s</button><button id="step" aria-label="Forward one tenth of a second">+0.1s</button><select id="speed" aria-label="Film speed"><option value=".25">¼×</option><option value=".5">½×</option><option value="1" selected>1×</option></select></div>`:'')+`<div class="showcase ${a.length>1?'pair':''}">${a.join('')}</div>`
}
function topic(id){
 const x=all[id],k=owner[id], parent=gun.find(y=>y.items.includes(x));
 const match=parallels.find(([s,l])=>l.includes(id));
 let across=match?.[1]||keys.map(w=>w===k?id:quick[w][0]);
 let links=(x.items||parent?.items||[]).map(v=>v.id).filter(a=>a!==id);
 if(parent)links.unshift(parent.id);
 if(id==='arms')links=gun.map(x=>x.id).concat('compare');
 if(stops.includes(x))links=['map',stops[(stops.indexOf(x)+1)%stops.length].id];
 if(id==='first')links=['mote','nib','gulp','chains'];
 if(id==='brewster')links=['brewster-art','abilities','room-otto'];
 let lead=openings[id]||'';
 return nav(k)+`<div class="wrap page"><div class="splash"><img alt="" src="${k==='f'?'../field-guide/art/p3.webp':'art/'+(k==='o'?'focus':'q-sm')+'.webp'}"><div><a href="#lab-${k}">${people[k][0]} / ${section[id]}</a><h1>${esc(title(id))}</h1>${lead?'<p>'+lead+'</p>':''}</div></div>
 <section class="lenses"><h2>${match?match[0]:'Across the lab'}</h2>${across.map(a=>`<a class="${owner[a]}" href="#${a}" ${a===id?'aria-current="page"':''}><strong>${people[owner[a]][0]}</strong><span>${title(a)}</span></a>`).join('')}</section>
 ${["first","cycle","creatures","mote","nib","gulp","chains","tube"].includes(id)?invitation(k):""}<div class="lesson"><div>${media(x)}${fieldAtlas.related(id)}</div><div>${notebookLink(id,'../')}${notes(x,k)}${links.length?'<div class="related">'+run(links,false)+'</div>':''}</div></div></div>`
}
function comics(){return `<div class="wrap directory"><h1>Comics</h1><a class="entry o" href="#atlas">Illustrated field atlas →</a>${invitation("o")}<div class="stories">${[['arrival','Arrival'],['cycle','Cycle'],['first','catch']].map(([id,p])=>`<a href="#${id}"><img alt="" src="${id==='first'?'art/catch.webp':asset(p)}">${title(id)} ${arrow}</a>`).join('')}</div>${link('book')}${link('madcap')}<a class="entry f" href="../field-guide/">Comics & character sheets ↗</a></div>`}
const alias={'p-cast':'creatures','p-us':'madcap','p-rules':'first','p-gun':'arms','p-rooms':'room-felix','p-places':'map','p-rest':'index',scientists:'madcap'};
function render(){
 const id=location.hash.slice(1)||'guide',a=Object.hasOwn(alias,id)?alias[id]:id;
 const k=Object.hasOwn(owner,a)?owner[a]:keys.find(n=>'lab-'+n===a);
 document.body.className=k||'';
 main.innerHTML=a==="atlas"?fieldAtlas.shelf(true):a==="experiment"?experiment():Object.hasOwn(all,a)?topic(a):k?listing(k):a==='index'?directory():a==='comics'?comics():home();
 document.title=(main.querySelector('h1')?.textContent||'Guide')+' · Madcap Lab';
 document.querySelectorAll('nav a').forEach(n=>n.classList.toggle('active',n.hash==='#'+(k?'guide':a)));
 if(a==='experiment')wireExperiment();
 if($('#sync')){
 const vids=[...main.querySelectorAll('video')];
 $('#sync').onclick=()=>{for(let v of vids){v.currentTime=0;v.play().catch(()=>{})}}
 $('#pause').onclick=()=>vids.forEach(v=>v.pause());
 for(let id of ['stepBack','step'])$('#'+id).onclick=()=>vids.forEach(v=>{v.pause();v.currentTime=Math.max(0,v.currentTime+(id==='step'?.1:-.1))});
 $('#speed').onchange=e=>vids.forEach(v=>v.playbackRate=+e.target.value);
 main.querySelectorAll('.showcase select').forEach((s,i)=>{s.value=i?'p02':'p01';s.onchange=()=>{vids[i].src='../clips/'+s.value+'.mp4';vids[i].playbackRate=+$('#speed').value}})
 }
 window.scrollTo(0,0);main.focus({preventScroll:true})
}
const dlg=$('dialog'),query=$('input');
const keywords={arms:'guns weapons',brewster:'android coffee ai otto chair',power:'battery drain dizziness',first:'tutorial beginner pickup shoot two taps',map:'levels stages'};
function search(){
 const term=query.value.toLowerCase().trim();
 const score=i=>!term?0:[i,title(i).toLowerCase()].includes(term)?0:title(i).toLowerCase().includes(term)?1:keywords[i]?.includes(term)?2:3;
 const found=ids.filter(i=>[i,title(i),section[i],people[owner[i]][0],all[i].tag,keywords[i]].join(' ').toLowerCase().includes(term)).sort((a,b)=>score(a)-score(b));
 const topics={heat:'overheating heat cooling recovery dizziness',crew:'specials recharge switching',splitter:'splitter projection holograms fine lens',charge:'charged motes discharge static',scoop:'twin scoop stacked',pull:'power pull battery suction polite firm rude'};
 const jump=Object.keys(topics).find(k=>topics[k].includes(term));
 const notebook=term && (jump || 'gun lab mechanics notebook approved changes'.includes(term)) ? '<a class="entry" href="../mechanics/index.html'+(jump?'#'+jump:'')+'">Gun Lab · Mechanics notebook ↗</a>' : '';
 $('#results').innerHTML=notebook+((term&&'experiment poof food chain feeding dust interactive first catch'.includes(term)?'<a class="entry" href="#experiment">Try the feeding experiment ↗</a>':'')+run(found,false))||'<p>No matches. Try another word.</p>'}
$('#open').onclick=()=>{query.value='';search();dlg.showModal();query.focus();$('#results').scrollTop=0};
query.oninput=search;query.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();$('#results a')?.click()}};
dlg.onclick=e=>{if(e.target.closest('a')||e.target===dlg)dlg.close()};
addEventListener('keydown',e=>{if(e.key==='/'&&!dlg.open){e.preventDefault();$('#open').click()}});
addEventListener('hashchange',render);render();
