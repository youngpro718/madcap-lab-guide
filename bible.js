(()=>{
const el=id=>document.getElementById(id)
const tabs={start:'Overview',world:'Story',crew:'The Madcap',life:'Creatures',issues:'Comics',play:'How to play',gear:'Equipment',places:'Stages',craft:'Art & animation'}
const groups={play:'chains points hungry jealous roots effects clock losing plate endless tiers getready radio moves ammo drops xp home book',gear:'bell beam crystal suction kick crank own second power abilities extras wrist arms',places:'map school hollow bog crash caves shore',life:'creatures',crew:'scientists emotes'}
const links=(id,label)=>'<a href="#'+id+'">'+label+'</a>'
const go=(id,label,cls='')=>'<a class="action '+cls+'" href="#'+id+'">'+label+' →</a>'
const title=(tag,h,p)=>'<div class="intro"><div class="eyebrow">'+tag+'</div><h1>'+h+'</h1><p>'+p+'</p></div>'
const tile=(id,pic,name,copy)=>'<a class="tile" href="#'+id+'"><img loading="lazy" alt="" src="art/'+pic+'.webp"><div><h3>'+name+' ↗</h3><p>'+copy+'</p></div></a>'
const note=(h,p)=>'<aside class="note"><h3>'+h+'</h3><p>'+p+'</p></aside>'
const box=(h,p,id='')=>'<article class="entry" '+(id?'id="'+id+'"':'')+'><h2>'+h+'</h2><p>'+p+'</p></article>'
const split=(...a)=>'<div class="spread">'+a.join('')+'</div>'
const plates={cover:'Cover',p1:'1 · The crystal',p2:'2 · The detector',p3:'3 · The count',p4:'4 · The test',next:'Back cover',debate:'Polite Pull',perspective:'The shared view',Otto:'Otto',Felix:'Felix',Quirk:'Quirk'}
const art=k=>'<button class="art" data-art="'+k+'"><img src="art/'+k+'.webp" loading="lazy" alt="Open '+plates[k]+'"><span>'+plates[k]+' ↗</span></button>'
const pages={}
pages.start='<div class="feature"><div class="copy"><div class="eyebrow">Madcap Lab &nbsp; / &nbsp; Game bible</div><h1>One lab.<br><em>Three versions</em><br>of what happened.</h1><p>Felix squeezed a crystal out of thin air. Otto wants to know what they’ve been breathing. Quirk says it’s done wonders for his jawline.</p><div class="actions">'+go('issues','Read issue 01','primary')+go('play','Learn the game')+'</div></div><img src="art/cover.webp" alt="Three scientists examine a crystal containing a little golden Mote"></div><div class="eyebrow">Expedition index</div><h2>Inside the lab</h2><div class="tiles">'+
tile('world','next','The story','The stranger, the air and the mystery of the Poof.')+
tile('crew','perspective','The Madcap','Three character sheets, their inventions and how they move.')+
tile('life','debate','Creature files','What they want, what they eat and what happens next.')+
tile('gear','p2','The workbench','Compare powers side by side and build a better S.U.C.K.')+
tile('places','p1','The expedition','From the first training drill to the fuse at the beach.')+
tile('craft','p4','The art of a reply','Follow a conversation as the whole world changes hands.')+'</div>'+
note('First move','Find a Nib with a Gulp directly behind it. Feed the Nib one Mote. The Gulp eats the Nib and bursts. Now try it with another Gulp touching the first. '+links('chains','Watch the chain')+'.')
pages.world=title('Story • Expedition record','Something in the air','Before he had a crew, Otto had a question he couldn’t answer.')+
split(box('The stranger','A younger Otto met a stranger in a mysterious laboratory. Somewhere in the universe, the stranger told him, particles ordinarily too small to see had grown visible and mutated. One of them could store, transmit and transform energy. Otto wanted to meet a Mote.','origin'),
box('Why these three?','Otto knew he could explain a phenomenon and still overlook the obvious. He recruited Felix to build what a theory needed and Quirk to try things neither of them would think to ask. Otto named the team the Madcap. The lab is their headquarters.'))+
note('Expedition log 01 • Observed','Six pumps turn air into a crystal. The detector responds when they inhale. A Mote turns up in Otto’s mustache. When he cuts the main power, Quirk keeps glowing. Outside, a crowd gathers. '+links('issues','Read the evidence')+'.')+
split(box('The Mote','A living particle and a little battery with opinions. It can exchange energy with other creatures. The name evokes a speck in sunlight. The working expansion is <b>Mobile Organic Transducer of Energy</b>. An E-Mote is an electronic imitation. The game calls it a HOLO Mote.','particle'),
box('The Chain','Every creature wants to Poof. No creature can get there alone. Felix calls the feeding relationship the Chain. A jealous Nib sees another creature getting closer to the very thing it wants. That gives a timer a personality. In the game, a chain is also a sequence of linked bursts. '+links('chains','See the scoring rules')+'.','poof'),
box('What Otto suspects','The air makes his mustache twitch. He suspects that breathing it changes them. The lab can compress it into power crystals, but the crew hasn’t established whether a crystal contains living Motes or what repeated exposure does.','air'),
box('Still unanswered','What becomes of a creature when it Poofs? Nothing is left behind. Returning to microscopic scale is one theory. The stranger’s identity, the destination of the vanished creatures and the cause of Quirk’s glow remain open questions.','unknown'))+
go('crew','Meet the expedition')
const profile=(id,name,lead,origin,trap,motion,voice,kit,example)=>'<article class="entry" id="bio-'+id+'"><div class="eyebrow">'+lead+'</div><h2>'+name+'</h2>'+split(art(id),'<div><b>How he thinks</b><p>'+origin+'</p><b>Where he goes wrong</b><p>'+trap+'</p><b>In motion</b><p>'+motion+'</p></div>')+'<h3>Voice and point of view</h3><p>'+voice+'</p><p><b>At the controls</b> · '+kit+'</p><p><i>'+example+'</i></p>'+go(id.toLowerCase(),'Watch his reactions')+'</article><br>'
pages.crew=title('Cast • Character sheets','The Madcap','One question for the whole team. Otto asks why. Felix asks how. Quirk asks what else it can do.')+
'<div class="actions">'+['Otto','Felix','Quirk'].map(n=>go('bio-'+n,n)).join('')+'</div><br>'+
profile('Otto','Professor Otto Oddball','Founder • Theory','He once chased every loose end. Years of easy answers dulled the habit. The stranger gave him a question interesting enough to assemble an expedition. He’ll still build a remarkable machine to save himself a short walk.','He trusts the first explanation that fits. He may solve half a problem and leave its most interesting consequence to someone else.','Keep his center of gravity low. Move the eyes before the head. A slipper can operate a switch. A twitch in the mustache betrays concern. If he puts the coffee down, give the moment space.','Dramatic black-and-white manga surrounds the smallest possible response. He answers the literal question. His handwriting starts big and crooked, sinks and shrinks. Underlines end halfway.','Coffee keeps him going. His backpack can feed the front row. '+links('wrist','Wrist gadgets')+'.','“Apparently.”')+
profile('Felix','Dr. Felix Fiasco','Inventor • Mechanics','Otto needed someone who could turn an impossible question into a working instrument. Felix cares enough to count every particle. His best inventions give the others a way to test what they think they know.','He takes the measurement seriously, even when he has measured the wrong thing. Let the mistake come from a real decision. The machine can work perfectly and still bury him in paper.','Lead with his hands. His curls follow a beat late. The mechanical arm taps his shoulder and plays innocent. A win sends him bouncing on spring sneakers.','Warm Sunday-strip colors in conversation. Blue pen and graph paper when explaining a machine. He speaks in quick, exact bursts. Double underline whatever he thinks should be obvious.','His mechanical arm can bank a Mote for later. Watch the spring and gadget demonstrations under '+links('abilities','specials')+'.','“I liked the first question better.”')+
profile('Quirk','Dr. Quirk','Experimental scientist • Optics','Quirk works in light, lasers and holograms. Otto wanted someone who could find a second use for a discovery before the first test was over. He often notices opportunities everyone else calls distractions.','He assumes his experiment deserves priority. The mirror joke is his way of dismissing a conversation he finds obvious. Keep him clever. A running obsession with his looks would miss the point.','Lead with a sideways glance. Let his ears give away surprise. He fidgets with the gun, dances after a win and clutches it when he loses. His forearms stay blue between cuff and glove.','His action-comic framing makes his current project look momentous. The watch projects silent cyan E-Text. Give readers time to catch the dry joke before his experiment pays off.','His Holo Gun makes a meal out of light. A Nib gets ten seconds of fullness. '+links('holo','Watch the trick')+'.','“Then why does it keep finding perfection?”')+
note('Writing the trio','Give Felix something to measure, Otto an assumption to make and Quirk a shortcut worth trying. A good scene gives each a reason to be right. Leave childhood, ages and the exact recruitment scenes open until a story establishes them.')
pages.life=title('Field biology • The Chain','Everybody wants to Poof','Start with a creature’s motive. Open its game card below for timing, exceptions and a film.')+
split(...[
['mote','Mote','A restless living battery. Put two in line and watch for a sneeze that swaps a neighbor.'],
['nib','Nib','It wants the next meal. Feed a rival and jealousy can turn its back into a trick shot.'],
['gulp','Gulp','A whole cluster can go at once. If a Gulp starts swelling beside a Nib, decide whether to feed it or plug it.'],
['swivel','Swivel','Useful until bored. It copies a neighbor to bridge groups. Spiral eyes warn that a long tongue is about to steal a shot.'],
['echo','Echo','Two heads, one song. A Mote buys a repeat of your next feeding. In the caves her voice also lights the room.'],
['wick','Wick','Leave it asleep or move it and start the fuse. The meal determines how far the blast reaches.']
].map(([id,h,p])=>box(h,p+' '+links(id,'Open '+h+' →'))))+
note('A word about mines','The mine is a timed hazard with a mouth. Its '+links('mine','game card')+' belongs with the creatures. Whether it shares their desire to Poof is still an open story question.')
pages.issues=title('Comic shelf • No. 01','Something in the Air','A crystal, a particle detector and a scientist who has always lit up a room. Open any page. Use the arrows to turn pages and tap the artwork to zoom.')+
go('read','Start reading','primary')+'<div class="folio">'+Object.keys(plates).slice(0,6).map(art).join('')+'</div>'+
split(box('Drawn to the Light','<b>No. 02 · Preview</b><br>The power is off. Something taps the glass. By the time all three look up, the forest is full of eyes. The shared view sets up the next cover.','preview'),box('The game’s Field Guide','The six creature comics follow the expedition from Training to Fuse Beach. They record the trip through different eyes. The numbered issues follow the wider mystery. '+links('book','See the guide in the game')+'.'))+
'<div class="spread"><div><h2>One window, three views</h2>'+art('perspective')+'</div><div><h2>The equipment argument</h2>'+art('debate')+'</div></div>'
pages.craft=title('Direction • Comics and animation','Who sees it this way?','The cover is the moment they share. The scientist leading the discovery determines how that cover is drawn.')+
split(box('Open on stillness','Start with a cover. A Mote blinks. The mustache stirs. When someone offers an explanation, frame his view of the scene. Move into that panel until it fills the screen.'),
box('Cut on an interruption','Keep the same action, prop and eyeline. Redraw the entire room through the next speaker’s eyes. The page can tear for the reader. Nobody in the lab hears paper ripping or grabs a border. Quirk alone may occasionally acknowledge the audience.'),
box('Stage the argument','Felix’s cutaway drawing shows what could go wrong. Quirk’s saturated action scene interrupts with the scoring opportunity. Otto needs only a tiny ink cameo and three words. '+links('gear','See Polite Pull')+'.'),
box('End on agreement','When they all stop interpreting, let the frames align and the borders disappear. Hold the shared view for the next cover. A new explanation divides the image again. '+links('preview','See the handoff')+'.'))+
note('Animation test • The blackout','Use stillness to sell Otto’s joke. Frame the chair, switch and Quirk together. Drop the machinery hum on the click. Hold through the glow before Otto replies. Keep the watch dark. The light comes from Quirk himself.')+
go('issues','Study the pages')
pages.play=title('Start here • Rules and films','How to play','Catch the lowest creature in a lane, then tap where you want to send it. Burst enough Gulps before the advancing rows reach the red line.')+
split(box('Your first chain','Catch a Mote. Feed it to a Nib with a Gulp right behind it. The Gulp eats the Nib and bursts. Touching Gulps join in, even around corners. '+links('school','Start training')+'.'),box('When a plan goes wrong','A sulking Nib can bounce a shot. A swelling Gulp can be plugged. A bored Swivel can steal a Mote. '+links('life','Read the warning signs')+'.'))+go('compare','Compare powers')
pages.gear=title('Equipment • S.U.C.K.','Specimen Universal Collection Kit','Felix drew the blueprint. Quirk found the scoring opportunity. Otto changed the setting.')+
split(art('debate'),'<div>'+box('Polite pull','Fast, but a heavy Nib drains the battery. Yellow turns to red, then the Nib drops. Quirk waits for red and feeds it to a Gulp for 100 extra points.','polite')+note('“I use Firm.”','Otto can hold a Nib all day with Firm. He gives up some speed to avoid the whole problem. '+links('firm','See Firm in action')+'.')+go('compare','Compare two powers','primary')+'</div>')
pages.places=title('Route • Six stops','The expedition','Learn the basic meal in Training, then meet a new complication at each stop. The route below links each location to its rules and footage.')
el('tabs').innerHTML=Object.entries(tabs).map(([id,label])=>links(id,label)).join('')
el('pages').innerHTML=Object.entries(pages).map(([k,html])=>'<div data-page="'+k+'" hidden>'+html+'</div>').join('')
const sections=[...document.querySelectorAll('#main>section')]
const groupOf=s=>Object.keys(groups).find(k=>groups[k].split(' ').includes(s.id))||'play'
const names=Object.fromEntries([...el('links').children].map(a=>[a.hash.slice(1),a.textContent]))
const pageList=[...el('pages').children]
function route(){
 const id=location.hash.slice(1),node=el(id),section=node?.closest('#main>section')
 const key=Object.hasOwn(tabs,id)?id:section?groupOf(section):node?.closest('[data-page]')?.dataset.page||(['compare','bench'].includes(id)?'gear':'start')
 pageList.forEach(p=>p.hidden=p.dataset.page!==key)
 document.title=tabs[key]+' • Madcap Lab'
 for(const a of el('tabs').children)if(a.hash==='#'+key)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')
 el('library').hidden=!groups[key]
 el('compare').hidden=key!=='gear'
 el('group').textContent=key==='gear'?'Gun lab':key==='places'?'Stage map':'In the game'
 const list=[]
 for(const s of sections){s.hidden=groupOf(s)!==key;if(!s.hidden)list.push(links(s.id,names[s.id]||s.querySelector('h2').textContent))}
 el('jumpNav').innerHTML=list.join('')
 if(node&&!node.closest('[hidden]')&&!Object.hasOwn(tabs,id))node.scrollIntoView();else window.scrollTo(0,0)
}
window.addEventListener('hashchange',route)
const records=[]
function add(id,title,body){records.push({id,title,body:body.replace(/\s+/g,' ').trim()})}
for(const p of pageList){
 const key=p.dataset.page
 add(key,tabs[key],p.querySelector('h1').textContent+' '+p.textContent)
 for(const b of p.querySelectorAll('article[id]'))add(b.id,b.querySelector('h2').textContent,b.textContent)
}
add('compare','Compare two powers','Side-by-side film player and playback speed')
for(const s of sections){
 add(s.id,s.querySelector('h2').textContent,s.textContent)
 for(const a of s.querySelectorAll('article[id]'))add(a.id,a.querySelector('h3').textContent,a.textContent)
}
function results(){
 const q=el('query').value.toLowerCase().trim(),res=el('results')
 res.replaceChildren()
 for(const r of records.filter(r=>(r.title+' '+r.body).toLowerCase().includes(q)).sort((a,b)=>Number(b.title.toLowerCase().includes(q))-Number(a.title.toLowerCase().includes(q)))){
 const a=document.createElement('a'),small=document.createElement('small')
 a.href='#'+r.id;a.textContent=r.title
 const i=Math.max(0,r.body.toLowerCase().indexOf(q)-30)
 small.textContent=(i?'…':'')+r.body.slice(i,i+115)+'…';a.append(small);res.append(a)
 }
 if(!res.children.length)res.textContent='No entries found. Try “Nib” or “battery”.'
}
el('find').onclick=()=>{results();el('search').showModal();el('query').select()}
el('query').oninput=results
el('results').onclick=e=>{if(e.target.closest('a'))el('search').close()}
el('search').querySelector('form').onsubmit=e=>{if(e.submitter?.matches('button')&&document.activeElement!==el('query'))return;e.preventDefault();el('results').querySelector('a')?.click()}
let seq=[],pos=0
function show(i){
 if(i<0||i>=seq.length)return
 pos=i;const k=seq[i],img=el('readerPage')
 img.src='art/'+k+'.webp';img.alt=plates[k];img.className=''
 el('caption').textContent=plates[k]
 el('prev').disabled=!pos;el('nextPage').disabled=pos===seq.length-1
 el('canvas').scrollTo(0,0)
}
el('pages').onclick=e=>{
 const b=e.target.closest('[data-art],[href="#read"]')
 if(!b)return
 e.preventDefault()
 const k=b.dataset.art||'cover'
 seq=Object.keys(plates).slice(0,6)
 if(!seq.includes(k))seq=['Otto','Felix','Quirk'].includes(k)?['Otto','Felix','Quirk']:['perspective','debate']
 show(seq.indexOf(k));el('reader').showModal()
}
el('prev').onclick=()=>show(pos-1);el('nextPage').onclick=()=>show(pos+1)
el('prev').ariaLabel='Previous page';el('nextPage').ariaLabel='Next page'
el('closeArt').onclick=()=>el('reader').close()
el('readerPage').onclick=()=>el('readerPage').classList.toggle('zoom')
document.addEventListener('keydown',e=>{
 if(el('reader').open){if(e.key==='ArrowLeft')show(pos-1);if(e.key==='ArrowRight')show(pos+1)}
 else if(e.key==='/'&&!el('search').open){e.preventDefault();el('find').click()}
})
route()
})()
