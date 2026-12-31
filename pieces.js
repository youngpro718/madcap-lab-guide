// Every piece of equipment on one page: what it does, what it costs, how you get it and what it is worth.
// SCORES come from Studio/balance.sh in the game's repository: wins out of 100 games more or fewer with it than without it, averaged over two kinds of players on Medium and Hard.
const SCORES={"twin": [4.5], "firm": [0.5], "rude": [4.5], "proper": [-4.0, "But about a quarter more points."], "reckless": [0.75], "bait": [6.25], "split": [1.5], "lens": [0.0], "lens2": [-1.5], "bolt": [-0.75, "Compared with Firm alone."], "cables": [3.5], "cables2": [2.5], "corkscrew": [3.5], "thermos": [1.5], "thermos2": [1.75], "dig": [-0.25, "Used 2 to 3 times a game."], "fake": [-1.0, "Used once in 4 games."], "holo": [-2.75, "Used about once a game."], "arm": [7.75, "Used about twice a game."], "remote": [-0.25, "Used almost never."], "jump": [6.25, "Used once in 2 games."], "coffee": [-3.5, "Used about once a game."], "decaf": [2.25, "Used once in 4 games."], "bubble": [18.25, "Used 2 to 3 times a game."]}
const PIECES=[
['Gun parts for everybody','Fit them in the Gun Lab before you play. All of these are there from the start.',[
 ['twin','img/p01.png','Twin Scoop','all','Bell','Takes two alike in one shot. A pair is a full meal.','1 Lime a shot','From the start'],
 ['firm','img/p31.png','Firm','all','Pull','Lifts weak Gulps without POWER. Two Gulps out of one battery. No hold ring for Nibs.','Every catch is a bit slower','From the start'],
 ['rude','img/p32.png','Rude','all','Pull','Like Firm, but three Gulps out of one battery.','The slowest catch','From the start'],
 ['proper','img/p41.png','Proper','all','Kick','Half again the points.','Stars: the next shot can be lost. Otto needs coffee instead','From the start'],
 ['reckless','img/p42.png','Reckless','all','Kick','One shot pays double.','1 Ember, and the next shot pays nothing','From the start'],
 ['rewind','img/p51.png','Undo crank','all','Clip-on','Takes back one shot.','Brings a row. Once a level','From the start'],
 ['bait','img/p52.png','Bait Tin','all','Clip-on','Every Mote in one lane runs away.','Pays no points. Needs a treat: bursts drop them','From the start. Beat Clean Plate on Easy and it starts with a treat']]],
['Gun parts for one scientist','They fit only on his gun.',[
 ['split','img/p02.png','Splitter','quirk','Bell','Your Mote goes in the middle, a Mote of light to each side.','1½ Violet a shot','From the start'],
 ['lens','img/pc_own10.webp','Twin Lens','quirk','Only his','His Holo Gun fools two Nibs at once.','Both fakes fade twice as fast','60 gun XP'],
 ['lens2','img/pc_own11.webp','Fine Lens','quirk','Only his','The same, and the fakes last 70% of their time.','Nothing extra','120 more gun XP'],
 ['bolt','img/p11.png','Lightning','felix','Beam','Stuns a Gulp and stops its poison. A Firm or Rude gun can then lift it.','1 Violet a shot. With a Polite gun it can’t lift anybody','From the start'],
 ['cables','img/pc_own20.webp','Swap Clamp','felix','Only his','Two creatures in one lane trade places.','1 Ember. One time in four it goes wrong','60 gun XP'],
 ['cables2','img/pc_own21.webp','Cable Drum','felix','Only his','Any two creatures trade places.','1 Ember. One time in four it goes wrong','120 more gun XP'],
 ['corkscrew','img/p13.png','Corkscrew','otto','Beam','Feeds the one behind the front one.','1½ Violet, and it counts as two feeds','From the start'],
 ['thermos','img/pc_own30.webp','Thermos','otto','Only his','Two strong lifts after every coffee, without battery.','The coffee is gone sooner, and he rests longer','60 gun XP'],
 ['thermos2','img/pc_own31.webp','Big Thermos','otto','Only his','The same two strong lifts.','Only a little more rest','120 more gun XP']]],
['The weapon in his hands','He always has it with him, and it can’t be swapped. On a stage it has to fall into the tool slot first.',[
 ['holo','img/pc_w_holo.webp','Holo Gun','quirk','Tool slot','A Mote of light. A Nib believes it for 10 seconds.','1 Violet','Pass its drill in Training. It opens when you beat the Hollow on Easy'],
 ['jump','img/pc_w_port.webp','Teleporter','felix','Tool slot','Moves anybody anywhere, except to the front row.','1 Ember. The next row comes closer','Pass its drill in Training. It opens when you beat the Crash on Easy'],
 ['bubble','img/pc_w_bub.webp','Bubble Maker','otto','Tool slot','Floats a Mote to a hungry Nib, or calms somebody down.','1 Lime','Pass its drill in Training. It opens when you beat the Bog on Easy']]],
['The first special','It stands beside the slot, always. Nobody has to catch it.',[
 ['dig','img/pc_x_dig.webp','Quirk digs','quirk','Beside the slot','A crystal, a snack or an umbrella against the next row. Pulls somebody out of roots. Half a battery on top.','30 seconds of rest','From the start'],
 ['arm','img/pc_x_arm.webp','Extra arm','felix','Beside the slot','Grabs any Mote on the board and throws it after his next shot.','30 seconds of rest','From the start'],
 ['coffee','img/pc_x_mug.webp','Coffee break','otto','Beside the slot','One bite for everybody hungry in front. Half a battery on top.','40 seconds of rest','From the start']]],
['The second special','It shares its rest with the first one: use one, and both have to wait. It falls into the tool slot.',[
 ['fake','img/pc_x_fake.webp','Fake Quirk','quirk','Tool slot','Takes the next hit for him, even a row over the red line.','Uses up his rest','Beat the Hollow on Easy'],
 ['remote','img/pc_x_remote.webp','Remote','felix','Tool slot','Sets off a burning Wick or opens Clank’s mouth.','Uses up his rest. One time in ten it zaps him','Beat the Hollow on Easy'],
 ['decaf','img/pc_x_decaf.webp','Decaf','otto','Tool slot','Everything runs at a third of the speed for 8 seconds.','Uses up his rest','Beat the Hollow on Easy']]],
['The gadget on his wrist','The only ones with a real challenge. Bursts wind them up.',[
 ['aim','img/pc_g_aim.webp','Holographic aim','quirk','Tool slot','Shows the best chain within three shots, tap by tap.','5, 7 or 9 bursts (Easy, Medium, Hard)','Pass the goggles test'],
 ['spider','img/pc_g_spider.webp','Robot spider','felix','Tool slot','Moves creatures around until there’s a chain.','10, 13 or 16 bursts','Win on Medium or Hard without the radio or his Teleporter'],
 ['bag','img/pc_g_bag.webp','Backpack','otto','Tool slot','Catches two Motes or Nibs from anywhere, to shoot later.','8, 11 or 14 bursts','Make a chain of 8']]],
['Help and surprises','They fall into the same tool slot as everything else, except the extra call.',[
 ['radio','img/pc_r_radio.webp','Radio','all','Tool slot','Somebody else takes over, with his own gun, a full battery and his tools ready.','Two calls a level','From the start'],
 ['call','img/pc_r_call.webp','Extra call','all','Falls down','One more call. It looks like a potato with a light bulb.','Nothing','A prize for a big chain'],
 ['snack','img/pc_f_snack.webp','Snack cloud','all','Tool slot','One bite for everybody hungry in front.','Nothing','Now and then: Hollow, Bog, Fuse Beach'],
 ['watch','img/pc_f_watch.webp','Stopwatch','all','Tool slot','No new rows for 8 seconds.','Nothing','Now and then: Crash, Caves, Fuse Beach'],
 ['rainbow','img/p21.png','Rainbow crystal','all','Tool slot','Fills the emptiest crystal.','Nothing','Now and then: Bog, Caves'],
 ['golden','img/Mote.webp','Golden Mote','all','Tool slot','Hops into the gun. Whoever it hits bursts at once.','Nothing','Now and then: Hollow, Crash']]]]
const WHO={all:'Everybody',quirk:'Quirk',felix:'Felix',otto:'Otto'}
const rows=(label,list)=>`<div class="stageCard"><h3>${label}</h3><table aria-label="${label}"><tbody>${list.map(([a,b])=>`<tr><th scope="row">${a}</th><td>${b}</td></tr>`).join('')}</tbody></table></div>`
const MORE={twin:'twin',firm:'firm',rude:'rude',proper:'proper',reckless:'reckless',rewind:'rewind',bait:'bait',split:'split',lens:'lens',lens2:'lens',bolt:'bolt',cables:'cables',cables2:'cables',corkscrew:'corkscrew',thermos:'thermos',thermos2:'thermos',holo:'holo',jump:'jump',bubble:'bubble',dig:'abilities',arm:'abilities',coffee:'abilities',fake:'extras',remote:'extras',decaf:'extras',aim:'wrist',spider:'wrist',bag:'wrist',radio:'radio',call:'radio',snack:'drops',watch:'drops',rainbow:'drops',golden:'drops'}
const verdict=id=>{const s=SCORES[id];if(!s)return '<span class="score none">Not measured</span>'
 const [d,n]=s,sure=Math.abs(d)>=4,use=n?' '+n:''
 return `<span class="score ${sure?(d>0?'up':'down'):'same'}">${sure?(d>0?'+':'−')+Math.round(Math.abs(d))+' wins':'No clear difference'}</span>${use}`}
const piecesPage=`<section class="band dots gold" id="pieces"><div class="in"><h2>Every piece</h2><p>All the parts, weapons, specials and gadgets on one page. What it does, what it costs, how you get it, and what it’s worth.</p>
<div class="stageCards">
${rows('Which gun am I using?',[['Before you play','Get Ready says GUN 1, 2 or 3 and shows its bell, beam and pull. Tap it for the next one.'],['In the Gun Lab','GUN 1, 2 and 3 are at the top. The bright one is the one you’re building.'],['On a stage','Nothing on the screen says the number. You can only see the parts on the gun itself.'],['Switching on a stage','You can’t. Pause has CHANGE CREW OR GUN, and that starts the level over.'],['By radio','Somebody else comes with his own gun. A different face means a different gun.']])}
${rows('Words that mean two things',[['Gun','GUN 1 to 3 are your three setups. In the Gun Lab, 2ND GUN is something else: the weapon in his hands.'],['Backpack','Quirk digs in his. Otto’s feeds the front row at coffee time, and Otto’s gadget is a third one that catches creatures.'],['Lens','Twin Lens is a part for Quirk’s Holo Gun. His goggles are his gadget.'],['XP','Scientist XP buys skills. Gun XP buys the part that’s only his.']])}
${rows('Which ones do the same job?',[['Fake Motes','Holo Gun, Splitter, Twin Lens, Fine Lens'],['Moving creatures around','Teleporter, Swap Clamp, Cable Drum, robot spider'],['Reaching somebody behind','Corkscrew, extra arm, Bubble Maker'],['Lifting Gulps','POWER, Firm, Rude, Lightning, Thermos'],['Feeding the front row','Quirk’s snack, Otto’s coffee, snack cloud'],['Buying time','Umbrella, fake Quirk, decaf, stopwatch, Bait Tin']])}
${rows('How to read the scores',[['How','Computer players played thousands of games on Medium and Hard, with the piece and without it.'],['+5 wins','Five more wins out of 100 games. Under 4 can be luck, so it says “No clear difference”.'],['Careful','They always have the piece at hand. In the real game most of them have to fall and be caught first.'],['Rarely used','A piece that’s hardly used can’t score much, even if it’s good.'],['Not measured','The computer players can’t use it properly. They know nothing about gadgets, and with the radio they call anybody, right away.']])}
</div>
<div class="pieceBar" role="group" aria-label="Whose pieces">${[['','All'],['quirk','Quirk'],['felix','Felix'],['otto','Otto'],['all','For everybody']].map(([k,w])=>`<button type="button" data-who="${k}" aria-pressed="${!k}">${w}</button>`).join('')}</div>
${PIECES.map(([title,say,list])=>`<div class="pieceGroup"><h3>${title}</h3><p>${say}</p><div class="pieces">${list.map(([id,pic,name,who,where,does,cost,get])=>`<article class="piece ${who}" data-owner="${who}"><header><img loading="lazy" alt="" src="${pic}"><div><h4>${name}</h4><p>${WHO[who]} • ${where}</p></div></header><p class="does">${does}</p><dl><dt>Costs</dt><dd>${cost}</dd><dt>You get it</dt><dd>${get}</dd><dt>Worth</dt><dd>${verdict(id)}</dd></dl><a href="#${MORE[id]}">See it</a></article>`).join('')}</div></div>`).join('')}
</div></section>`
function wirePieces(){
 const all=[...document.querySelectorAll('.pieceBar button')]
 all.forEach(b=>b.onclick=()=>{
  all.forEach(x=>x.setAttribute('aria-pressed',x===b))
  document.querySelectorAll('.pieceGroup').forEach(g=>{let n=0;g.querySelectorAll('.piece').forEach(p=>{p.hidden=!!b.dataset.who&&p.dataset.owner!==b.dataset.who;n+=!p.hidden});g.hidden=!n})
 })
}
