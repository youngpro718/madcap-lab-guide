'use strict';
function labLines(k){
 return {o:'See the little one? He was a Gulp five minutes ago.',f:'I counted every bite. WHO moved my tally sheet?',q:'I tracked the dust. Guess who’s back?'}[k]
}
function balloon(k,line,interactive=false){
 const tag=interactive==='static'?'span':interactive?'button':'a',attr=tag==='span'?'':interactive?'type="button" data-view="'+k+'"':'href="#lab-'+k+'"';
 return `<article class="speech ${k}"><div class="words">${line}</div><${tag} ${attr} class="speaker"><i></i>${people[k][0]}</${tag}></article>`
}
function invitation(k){
 return `<a class="invite" href="#experiment"><span>${balloon(k,labLines(k),'static')}</span><strong>Try the feeding experiment ${arrow}</strong></a>`
}
function sample(k,i){
 const [page,text]=({o:[['p2','Otto finds a Mote'],['p1','Inside the compressor'],['p3','Counting particles']],f:[['p1','Six pumps of air'],['debate','The collection kit'],['p4','Testing the detector'],['p2','The particle detector']],q:[['p4','When the lab goes dark'],['p2','A very flattering reading'],['perspective','Tracking the swarm']]})[k][i]||[];
 return page?`<a class="work work-${k}${i}" href="../field-guide/art/${page}.webp" target="_blank" rel="noopener" aria-label="Read the comic. ${text}"><img src="../field-guide/art/${page}.webp" alt="" loading="lazy"><span>${text} ↗</span></a>`:''
}
function experiment(){
 return `<div class="wrap experiment"><div class="exphead"><a href="#guide">← Field guide</a><h1>Where do they go?</h1><button id="reset">Replay ↻</button></div>
 <div class="bench"><div class="setup"><button data-route="1">With a Gulp</button><button data-route="0">Nib alone</button></div>
 <div id="frame"></div>
 <div class="operate"><button id="prev" aria-label="Previous step">←</button><button id="act"></button><span id="stepcount"></span></div>
 </div><div class="debate"><h2>Who’s explaining?</h2><div class="views">${['All three','Otto','Felix','Quirk'].map((n,i)=>`<button data-view="${['all','o','f','q'][i]}">${n}</button>`).join('')}</div></div>
 <div id="cast"></div>
 <div class="sources">${link('first')}${link('cycle')}${link('chains')}</div></div>`
}
function wireExperiment(){
 let step=0,gulp=true,view='all';
 const root=$('.experiment');
 const sprite=n=>`<img src="art/guide-${n}.webp" alt="${n.replace('Full',' with full cheeks').replace('Open',' opening its mouth')}">`;
 const spark=Array.from({length:36},(_,i)=>`<i style="--angle:${i*137}deg;--d:${22+i%7*5}%;--t:${i%6*.045}s"></i>`).join('');
 function paint(forward=false){
 const victim=gulp?'Gulp':'Nib';
 const frames=[
 ['Catch the Mote','Tap the Mote', ['Mote','Nib',...(gulp?['Gulp']:[])],
 'The Mote eats nothing. He’s the first link.','Grab the little yellow one. No, the one with feathers!','You see a snack. My ring sees a power source!'],
 ['Feed the Nib','Tap the Nib',['Mote','Nib',...(gulp?['Gulp']:[])],
 gulp?'The Gulp is right behind the Nib. That changes everything.':'No Gulp behind him. One bite won’t burst this Nib.','Mote caught! Aim at the Nib, then tap.','My ring says the energy moved into your gun.'],
 [gulp?'One bite. Full cheeks!':'One bite. Still here!',gulp?'See the automatic bite':'Catch another Mote',gulp?['NibFull','GulpOpen']:['Mote','NibFull'],
 gulp?'A fed Nib is a whole meal for a Gulp.':'Those cheeks can hold one more Mote.',gulp?'Hands off! The Gulp takes this bite by himself.':'Catch a second Mote. I’m keeping count this time.','Forget the cheeks! The Mote’s signal is inside that Nib.'],
 [gulp?'The Gulp swallows the Nib':'Second Mote caught',gulp?'Watch the poof':'Tap the Nib again',gulp?['Gulp']:['Mote','NibFull'],
 gulp?'One fed Nib or two empty ones. Either way, the Gulp bursts.':'Two Motes will burst a Nib.',gulp?'That was automatic. I didn’t even touch it!':'Fire the second Mote at those cheeks.','That energy has to go somewhere…'],
 [victim+' goes POOF!','Follow the dust',[],
 'Nobody died. The creature changed into dust.',gulp?'That burst gives us crystals and three extra seconds!':'Two bites. One burst. I have it all on paper!','My ring reads the same pattern in the dust. We can power our gear with it!'],
 ['Back as a Mote',gulp?'Try without a Gulp':'Try with a Gulp',['Mote'],
 'And the cycle starts over. Preferably outside my coffee.','That little fellow was a '+victim+'! I need a longer sheet of paper.','The cycle keeps going. The charge in our tube can still run out.']
 ];
 const [heading,action,animals,...lines]=frames[step];
 root.dataset.focus=view;root.dataset.stage=step;
 root.querySelectorAll('[data-route]').forEach(el=>el.setAttribute('aria-pressed',+el.dataset.route===+gulp));
 const note={all:'',o:['The Mote eats nothing','The Nib eats Motes',gulp?'A full Nib feeds a Gulp':'One more bite to burst',gulp?'One full Nib = two empty Nibs':'Two Motes fill a Nib','The creature changes form','All creatures return as Motes'],f:['Tap 1 · Catch','Tap 2 · Shoot',gulp?'Cheeks full':'Tap 3 · Catch again',gulp?'Automatic · No tap':'Tap 4 · Shoot again',gulp?'Burst · +3 seconds':'Two bites · Burst','Ready for another test'],q:['Ring scan · Mote detected','Signal in the gun','Signal in the Nib',gulp?'Signal in the Gulp':'Second signal in the gun','Dust powers the gear','Same energy pattern!']}[view];
 $('#frame').innerHTML=`<h2 aria-live="polite">${heading}</h2><div class="diagram">${animals.map((n,i)=>`<div class="specimen ${n}">${sprite(n)}<b>${n.replace('Open','').replace('Full','')}</b></div>`).join('<span class="trace" aria-hidden="true">→</span>')||`<div class="dust">${spark}<strong>POOF!</strong></div>`}</div><div class="annotation">${note?note[step]:['Mote → Nib'+(gulp?' → Gulp':''),'Mote in the gun',gulp?'The next bite is automatic':'A lone Nib needs two bites',gulp?'No extra tap needed':'Mote in the gun','Creature → dust','Dust → Mote'][step]}</div>`;
 if(forward && (step===2 || step===3&&gulp)){
 const meal=new Image();meal.alt='';meal.className='flight';meal.src='art/guide-'+(step===2?'Mote':'NibFull')+'.webp';
 root.querySelector('.diagram').append(meal);
 if(step===2)meal.style.left=gulp?'26%':'41%';
 }
 const target=[0,1,!gulp?0:-1,!gulp?1:-1,-1,-1][step];
 const hit=root.querySelectorAll('.specimen')[target];
 if(hit){hit.classList.add('target');hit.onclick=()=>advance()}
 $('#act').textContent=action;$('#prev').disabled=step===0;$('#stepcount').textContent=(step+1)+' / 6';
 $('#cast').innerHTML=keys.map((k,i)=>balloon(k,lines[i],true)).join('');
 root.querySelectorAll('[data-view]').forEach(el=>el.setAttribute('aria-pressed',el.dataset.view===view));
 }
 function advance(){if(step===5){gulp=!gulp;step=0}else step++;paint(true)}
 $('#act').onclick=advance;$('#prev').onclick=()=>{if(step>0)step--;paint()};$('#reset').onclick=()=>{step=0;paint()};
 root.onclick=e=>{const el=e.target.closest('button');if(!el)return;
 if(el.dataset.route){gulp=el.dataset.route==='1';step=0;paint()}
 if(el.dataset.view){view=el.dataset.view;paint();if(el.classList.contains('speaker'))root.querySelector('.views [data-view="'+view+'"]').focus({preventScroll:true})}}
 paint()
}
