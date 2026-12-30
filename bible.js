(()=>{
const el=id=>document.getElementById(id)
const tabs={start:'Field notes',world:'Story',crew:'The Madcap',life:'Creatures',issues:'Comics',play:'How to play',gear:'Equipment',places:'Stages',craft:'Perspectives'}
const groups={play:'tube overload rescue sleep computer nibcourse chains points hungry jealous roots effects clock losing plate endless tiers getready tools radio moves ammo drops xp home book',gear:'bell beam crystal suction kick crank own second power abilities extras wrist arms',places:'map school hollow bog crash caves shore',life:'creatures',crew:'scientists emotes'}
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
const more={"Otto": ["<b>The rarest sight in the lab is Otto putting his coffee down. It means something has happened that he can’t explain.</b>", "A low, round shape under a single curl. Tiny spectacles, enormous white mustache, floral shirt, open coat and bunny slippers. Preserve the slippers even in his most dramatic close-up.", "Hold the half-lidded stare. For genuine interest, sharpen the focus behind his lenses and lower the coffee cup. A sudden cut to the reflection in his glasses can carry a whole revelation.", "He trusts Felix to test what he leaves unfinished. Quirk can make him look twice by showing a practical consequence Otto overlooked. He recruited them because they pursue ideas long after he loses interest."], "Felix": ["<b>A discovery becomes useful to Felix the moment someone else can repeat it. He’ll build a device to catch a single sneeze, then stay up all night making the instructions clearer.</b>", "Long limbs, high shoulders, a pointed chin and a cloud of curls. Keep the gray temples, brass goggles, teal collar, yellow coveralls and red spring sneakers. His auxiliary arm has a visible mechanical connection to his pack.", "Discovery opens his whole face. Concentration closes one eye. When he realizes his mistake, his eyes slide toward the evidence before that apologetic grin arrives. Give him a beat to fix it.", "Otto leaves a sentence unfinished and Felix fills three pages. Quirk finds a second use for the machine before Felix finishes the safety label. Felix is the one who can prove whether it worked."], "Quirk": ["<b>Give Quirk a discovery and he immediately tests the use nobody budgeted for. Sometimes that experiment saves the entire team. Sometimes it ruins the first experiment.</b>", "Compact cobalt-blue body, wide pink-lined bat ears, two ball-tipped antennae, brass goggles and one gold tooth. Cream lab coat over orange workwear, teal gloves and heavy boots. The visible forearm between sleeve and glove stays blue.", "Start with one raised lid and the smallest hint of a grin. Genuine surprise lifts both ears and opens his eyes. When a colleague makes a good point, let his smirk disappear for one beat.", "He enjoys finding loopholes in Felix’s careful language. Otto is harder to impress. The moment Otto puts down his cup, Quirk stops embellishing the readout and shows him the raw result."]}
const toolsByOwner={
 Felix:['Teleporter','Ember','Push it, pick a creature and place it behind another one. Every jump brings the next row one step closer. Felix can take a Gulp from the front row. Landing there takes his big skill.','The Swap Clamp makes two creatures in one lane trade places for one Ember. With the Cable Drum they can be in any lanes. One time in four it goes wrong.','jump'],
 Otto:['Bubble Maker','Lime','Bubble a Mote and it floats to the nearest hungry Nib. Bubble somebody in a bad mood and he starts fresh. It doesn’t work on a swelling Gulp. One meal can float at a time, or two with Otto’s big skill.','With the Thermos, one coffee break gives Otto two strong lifts without POWER. The first one takes two that touch.','bubble'],
 Quirk:['Holo Gun','Violet','An E-Mote fools a Nib for ten seconds. Feed it a real Mote before the light fades. It doesn’t stop a Gulp’s poison.','Twin Lens reaches a second Nib for the same charge at half duration. Fine Lens keeps 70% of the usual time.','holo']
}
const crewOrder=Object.keys(toolsByOwner)
plates.trio='Three scientists, one discovery'
plates.kit='S.U.C.K. • Standard build'
for(const n of crewOrder){plates[n+'-sheet']=n+' • Character sheet';plates[n+'-gear']=n+' • '+toolsByOwner[n][0]}
const profile=(id,name,lead,origin,trap,motion,voice,kit,example)=>{
 const [intro,look,face,team]=more[id], [gun,crystal,rule,upgrade,clip]=toolsByOwner[id]
 return `<article class="entry scientist ${id}" id="bio-${id}"><div class="eyebrow">${lead}</div><h2>${name}</h2><p>${intro}</p>${art(id+'-sheet')}
 <div class="dossier"><div><h3>How he thinks</h3><p>${origin}</p><h3>Where he goes wrong</h3><p>${trap}</p><h3>With the others</h3><p>${team}</p></div>
 <div><h3>In motion</h3><p>${motion} ${face}</p><h3>Voice and point of view</h3><p>${voice}</p><blockquote>${example}</blockquote><p>${kit}</p></div></div>
 <details><summary>Costume and original turnaround</summary><p>${look}</p>${art(id)}</details>
 <h3>${gun} • ${crystal}</h3>${art(id+'-gear')}<p>${rule}</p><p>${upgrade}</p><div class="actions">${go(clip,'Watch the '+gun,'primary')}${go(id.toLowerCase(),'Watch his reactions')}${go('gear','Equipment')}</div></article><br>`
}
const crewNav='<div class="actions">'+crewOrder.map(n=>go('bio-'+n,n)).join('')+'</div>'
pages.crew=title('Cast • Character sheets','The Madcap','One question for the whole team. Otto asks why. Felix asks how. Quirk asks what else it can do.')+crewNav+art('trio')+
'<div class="actions">'+['Otto','Felix','Quirk'].map(n=>go('bio-'+n,n)).join('')+'</div><br>'+
profile('Otto','Professor Otto Oddball','Founder • Theory','He once chased every loose end. Years of easy answers dulled the habit. The stranger gave him a question interesting enough to assemble an expedition. He’ll still build a remarkable machine to save himself a short walk.','He trusts the first explanation that fits. He may solve half a problem and leave its most interesting consequence to someone else.','Keep his center of gravity low. Move the eyes before the head. A slipper can operate a switch. A twitch in the mustache betrays concern. If he puts the coffee down, give the moment space.','Dramatic black-and-white manga surrounds the smallest possible response. He answers the literal question. His handwriting starts big and crooked, sinks and shrinks. Underlines end halfway.','Coffee keeps him going. His backpack can feed the front row. '+links('wrist','Wrist gadgets')+'.','“Apparently.”')+
profile('Felix','Dr. Felix Fiasco','Inventor • Mechanics','Otto needed someone who could turn an impossible question into a working instrument. Felix cares enough to count every particle. His best inventions give the others a way to test what they think they know.','He takes the measurement seriously, even when he has measured the wrong thing. The machine can work perfectly and still bury him in paper.','Lead with his hands. His curls follow a beat late. The mechanical arm taps his shoulder and plays innocent. A win sends him bouncing on spring sneakers.','Warm Sunday-strip colors in conversation. Blue pen and graph paper when explaining a machine. He speaks in quick, exact bursts. Double underline whatever he thinks should be obvious.','His mechanical arm takes a Mote from anywhere and throws it right after his next shot. Watch the spring and gadget demonstrations under '+links('abilities','specials')+'.','“I liked the first question better.”')+
profile('Quirk','Dr. Quirk','Experimental scientist • Optics','Quirk works in light, lasers and holograms. Otto wanted someone who could find a second use for a discovery before the first test was over. He often notices opportunities everyone else calls distractions.','He assumes his experiment deserves priority. The mirror joke is his way of dismissing a conversation he finds obvious. His real blind spot is how sure he is that his discovery matters most.','Lead with a sideways glance. Let his ears give away surprise. He fidgets with the gun, dances after a win and clutches it when he loses. His forearms stay blue between cuff and glove.','His action-comic framing makes his current project look momentous. The watch projects silent cyan E-Text. Give readers time to catch the dry joke before his experiment pays off.','His Holo Gun makes a meal out of light. A Nib gets ten seconds of fullness. '+links('holo','Watch the trick')+'.','“Then why does it keep finding perfection?”')

pages.issues=title('Comic shelf • No. 01','Something in the Air','A crystal, a particle detector and a scientist who has always lit up a room. Open any page. Use the arrows to turn pages and tap the artwork to zoom.')+
go('read','Start reading','primary')+'<div class="folio">'+Object.keys(plates).slice(0,6).map(art).join('')+'</div>'+
split(box('Drawn to the Light','<b>No. 02 · Preview</b><br>The power is off. Something taps the glass. By the time all three look up, the forest is full of eyes. The shared view sets up the next cover.','preview'),box('The game’s Field Guide','The six creature comics follow the expedition from Training to Fuse Beach. They record the trip through different eyes. The numbered issues follow the wider mystery. '+links('book','See the guide in the game')+'.'))+
'<div class="spread"><div><h2>One window, three views</h2>'+art('perspective')+'</div><div><h2>The equipment argument</h2>'+art('debate')+'</div></div>'
pages.gear=title('Equipment • S.U.C.K.','Specimen Universal Collection Kit','Felix drew the blueprint. Quirk found the scoring opportunity. Otto changed the setting.')+
split(art('debate'),'<div>'+box('Polite pull','Fast. Picking up a Nib costs 10%. The little meter by the gun turns yellow, then red. When it runs out, the Nib drops. Quirk waits for red and feeds it to a Gulp for 100 extra points.','polite')+note('“I use Firm.”','Otto can hold a Nib all day with Firm. He gives up some speed to avoid the whole problem. '+links('firm','See Firm in action')+'.')+go('compare','Compare two powers','primary')+'</div>')
pages.places=title('Route • Six stops','The expedition','Learn the basic meal in Training, then meet a new complication at each stop. The route below links each location to its rules and footage.')
const cases=[
 ['The New Assistant','Mote','school','mote','Two Motes in one lane','I put two Motes in a line. One sneezed and changed places with its neighbor.','Move it. See if the clock starts over.','It does. Bless you.','On a stage, line up two Motes at the front. Catch the charged one before it sneezes. It counts as two bites or jolts a sleeping Gulp awake.'],
 ['A Jealous Nib','Nib','hollow','nib','He turned his back','I fed the other Nib first. Now this one won’t even look at me.','Good. I needed something to bounce a shot off.','You have five seconds.','Shoot a Mote at a sulking Nib early to bank a full meal. In the last three seconds the shot sticks behind it. If the Nib starts steaming, feed it within five seconds to stop a tantrum.'],
 ['Chain Reaction','Gulp','bog','gulp','One Mote. Two Gulps.','There’s a Nib in front of a Gulp. The other Gulp only touches at the corner.','You say “only.” I say one shot.','Corners count.','Feed the Nib. The Gulp behind it eats it and bursts. A touching Gulp joins the chain, even diagonally. A fed neighbor with full cheeks can carry it into a different group.'],
 ['Who Took My Wrench?','Swivel','crash','swivel','The missing link','I drew the two groups separately. Then that green thing changed color.','Leave it there. I’ve just connected both groups.','Mind the tongue.','Use Swivel as a bridge before its eyes spiral. When it gets bored, keep your next Mote away from the neighboring lanes.'],
 ['The Thing with Two Heads','Echo','caves','echo','She sang it twice','One Mote lit the whole cave. I can see the board again!','Watch the next feeding. She can do that too.','Quickly.','Feed Echo’s happy head. While she sings, the next feeding repeats on the nearest compatible eater. Both count toward the same chain.'],
 ['Don’t Move Wick!','Wick','shore','wick','Eight seconds','Nobody move Wick. Moving him starts an eight-second fuse.','What if I want to clear the whole square?','Then move him.','A Mote and a Nib together trigger the immediate 5 × 5 blast. Feeding either alone shortens the fuse. Plan the second shot first.']
]
const voices=(a,b,c)=>'<div class="voices">'+[a,b,c].map((line,i)=>'<div class="voice v'+i+'"><span class="face" aria-hidden="true"></span><div class="balloon"><small>'+['Felix • Bench notes','Quirk // E-Text','Otto'][i]+'</small><p>'+line+'</p></div></div>').join('')+'</div>'
const field=(i)=>{
 const [h,n,s,id,t,a,b,c,tip]=cases[i]
 return '<article class="field"><a class="jacket" href="#'+s+'"><img width="700" height="1244" src="img/cover'+(i+1)+'.webp" alt="'+h+' • Open stage"></a><div><div class="eyebrow">Field comic 0'+(i+1)+' &nbsp; / &nbsp; '+n+'</div><h2>'+t+'</h2>'+voices(a,b,c)+'<p class="try"><strong>Try it</strong> &nbsp; '+tip+'</p><div class="actions">'+go(id,'Creature card','primary')+go(s,'Visit stage')+'</div></div></article>'
}
const drawer='<div class="drawer" aria-label="Field cases">'+cases.map(([h,n,s,id],i)=>'<a href="#case-'+id+'"><img src="img/'+n+'.webp" alt="" width="50" height="48">'+n+'</a>').join('')+'<a href="#case-mine"><img src="img/Mine.webp" alt="" width="50" height="48">Clank</a><a href="#case-mooch"><img src="img/Mooch.webp" alt="" width="50" height="48">Mooch</a></div>'
const clank='<div id="case-mine"><article class="field"><a href="#mine" class="clankPic"><img width="290" height="290" src="img/Mine.webp" alt="Clank, the one-eyed iron mine. Open creature card."></a><div><div class="eyebrow">The Crash &nbsp; / &nbsp; Living mine</div><h2>Clank</h2><p>Felix wrote <em>CLANK</em> twice in the sound column. Otto circled the first one and drew an arrow to the empty name box.</p>'+voices('Two meals. Two clicks of the jaw. I’ve waited a full minute. Why hasn’t he gone off?','I BURST A GULP BESIDE HIM. START YOUR WATCH.','five seconds. start running.')+'<p class="try"><strong>Try it</strong> &nbsp; Feed Clank once each time his mouth opens. He holds two creatures. A burst right beside him starts his five-second fuse. A Nib and a Mote give him board-wide reach.</p><div class="actions">'+go('mine','Clank’s creature card','primary')+go('crash','Visit the Crash')+go('newissues','Read Chapter 7')+'</div></div></article></div>'

const entry=(h,p)=>'<div class="intro"><div class="eyebrow">The Madcap • Shared field guide</div><h1>'+h+'</h1><p>'+p+'</p></div>'
pages.start='<section class="opening"><div><div class="eyebrow">Expedition log &nbsp; / &nbsp; Issue 01</div><h1>Something <br>in the Air</h1><p>Felix made a crystal out of six pumps of air. Otto had one question.</p><blockquote>“And we’re breathing it?”</blockquote><div class="actions">'+go('issues','Read the comic','primary')+go('pickup','Practice picking up & shooting')+'</div></div><button class="window" data-art="cover" aria-label="Read Something in the Air"><img src="art/cover.webp" width="1024" height="1536" alt="The Madcap and the first crystal"></button></section><div class="eyebrow">Our field notes &nbsp; / &nbsp; Eight encounters</div><h2>We disagree on a few things.</h2>'+drawer+field(2)+'<div class="tiles">'+tile('world','next','Otto’s expedition','The stranger, the air and the first Poof.')+tile('crew','trio','The three scientists','What each notices and what each misses.')+tile('gear','kit','Gun Lab','Three personal guns and the shared collection kit.')+'</div>'
pages.world=entry('Before the first Poof','From Professor Oddball’s expedition journal')+split(box('The stranger','When I was young, a stranger in a laboratory told me that somewhere, the very small had grown large enough to look back at us. One such particle could store energy and pass it on. I asked what it looked like. I eventually had to go and see.','origin'),box('Why I hired them','Felix could build an instrument to measure almost anything. Quirk would use it for something I hadn’t thought of. I called us the Madcap. We needed a laboratory. And a good chair.'))+voices('You asked for a particle detector. I built one.','It doubles as a mirror.','I rest my case.')+split(box('Mote','A speck in a shaft of sunlight. That’s what it looked like until it sneezed. A living Mote carries energy. Quirk’s E-Mote is a holographic imitation. A Nib accepts one for ten seconds. '+links('holo','See the Holo Gun')+'.','particle'),box('The Chain','Felix named it. Every creature wants to Poof, and each needs another creature to get there. No blood. No trace. No explanation. '+links('case-gulp','Try a chain in the Bog')+'.','poof'))+note('From the chair','My mustache twitched. The detector responded every time we inhaled. I switched off the lights. Quirk stayed on. '+links('issues','Read the first report')+'.')
pages.life=entry('Field encounters','Pick a creature. We’ve each written down what happened.')+drawer+cases.map((x,i)=>'<div id="case-'+x[3]+'">'+field(i)+'</div>').join('')+clank

pages.issues+= '<h2>The six field comics</h2><p>In the game each panel is a little level. A win earns 10 XP. Otto’s Nib pages light up in black and white. The others regain their colors. Here, open a cover to read our accounts of that discovery.</p><div class="shelf">'+cases.map(([h,n,s,id],i)=>'<a href="#case-'+id+'"><img src="img/cover'+(i+1)+'.webp" width="700" height="1244" alt="'+h+'">'+n+'</a>').join('')+'</div>'
pages.play=entry('Tap to grab. Tap to shoot.','Pick up a Mote. Feed it to a Nib. Then feed that Nib to a Gulp.')+field(2)+voices('The Gulp is swelling. Move the Nib away!','Or put a Mote in its mouth. Cork it.','It will burp anyway.')+note('Three ways out','From the Bog onward, a Gulp beside a Nib swells up with poison. Feed it, move the Nib away, or cork it with a Mote. Felix can also stun it. '+links('hungry','Watch the warning')+' · '+links('bolt','Felix’s Lightning')+' · '+links('jump','Felix’s Teleporter'))+go('school','Training')+' '+go('compare','Compare powers')
pages.gear=pages.gear.replace('Felix drew the blueprint. Quirk found the scoring opportunity. Otto changed the setting.','Felix’s blueprint, with two unauthorized corrections.')+voices('With Polite, the Nib drops when the little meter runs out.','Red is worth another hundred if you feed it in time.','I use Firm.')
pages.places+=voices('First stop, Training. Then the Hollow, the Bog, the Crash, the Caves and Fuse Beach.','Easy opens the next stage.','Easy it is.')+go('map','Open the map')
pages.craft=entry('One lab, three views','The same moment changes shape depending on who tells it.')+voices('I drew exactly what happened.','You left out my breakthrough.','You mean the crater?')+split(art('perspective'),'<div>'+box('Follow the speaker','Felix sees a newspaper strip until he needs graph paper. Otto gets a dramatic manga close-up for half an eyebrow. Quirk sees an adventure, with silent E-Text projected by his watch.')+note('Watch the window','Nobody sees the panels change. When all three stop talking, their views meet. That moment becomes the next cover, drawn through the eyes of whoever leads the discovery.')+go('emotes','Watch the reactions')+'</div>')
pages.gear=title('Gun Lab','The three personal guns','Open a drawing for a closer look. The notes below each drawing give the in-game rules.')+'<div class="tiles personal">'+crewOrder.map(n=>{const [gun,c,rule,,clip]=toolsByOwner[n];return `<div class="entry"><div class="eyebrow">${n} • ${c}</div><h2>${gun}</h2>${art(n+'-gear')}<p>${rule}</p>${go('bio-'+n,n+'’s profile')} ${go(clip,'Watch demo')}</div>`}).join('')+'</div><h2>The shared kit</h2>'+art('kit')+pages.gear.replace('<h1>','<h2>').replace('</h1>','</h2>')
Object.assign(plates,{'Clank-cover':'07 · Who Lit Clank?!','Clank-page':'07 · The five-second fuse','Mooch-cover':'08 · Where Did All the Crystals Go?!','Mooch-page':'08 · Clog his snout!'})
const fresh = ['Clank-cover','Clank-page','Mooch-cover','Mooch-page']
const newShelf = '<article class="entry" id="newissues"><div class="eyebrow">Chapters 07 & 08 · Read here</div><h2>Who lit Clank? Where did the crystals go?</h2><p>Open either cover and swipe to read. These two stories are available here as comics. The game has six playable field comics.</p><div class="twoCovers">'+art(fresh[0])+art(fresh[2])+'</div><div class="actions">'+go('case-mine','Clank’s fuse')+go('case-mooch','Catching Mooch')+'</div></article>'
pages.issues=pages.issues.replace('<h2>The six field comics',newShelf+'<h2>The six field comics')
const findThief='<div id="case-mooch"><article class="field"><button class="art" data-art="Mooch-cover"><img loading="lazy" src="art/Mooch-cover.webp" alt="Read Chapter 8"><span>Read Chapter 8 ↗</span></button><div><div class="eyebrow">Field comic 08 · Crystal thief</div><h2>Mooch</h2>'+voices('I counted those crystals twice.','Count his chins.','He’s got mine.')+'<p>Mooch rolls in, flattens himself by the far wall and sucks up loose crystals. With nothing on the floor he can shake one out of your pockets. As he grows, new rows arrive faster.</p><p class="try"><strong>Try it</strong> · Get within two steps. Using your gun pulls him closer. Shoot a Mote into his open snout while he eats or yawns. Stay too close and the board swims while your battery drains.</p><p><b>0–1 stolen crystals</b> takes one Mote. <b>2–3</b> takes two. <b>4 or more</b> takes three. Poof! Everything he took comes back.</p>'+go('drops','Catching crystals')+'</div></article></div>'
pages.life+=findThief
pages.start=pages.start.replace('<div class="eyebrow">Our field notes','<nav class="updates" aria-label="New field notes">'+go('newissues','Read Clank & Mooch','primary')+go('targets','Stage targets')+go('overload','Overload')+go('rescue','Last Chance')+go('computer','Quirk’s computer')+'</nav><div class="eyebrow">Our field notes')
pages.play=pages.play.replace('<article class="field">','<nav class="updates" aria-label="Stage rules">'+go('pickup','Practice','primary')+go('lift','Battery')+go('dizzy','Seeing stars')+go('tube','How to win')+go('overload','Overload')+go('rescue','Last Chance')+go('tools','Tool slot')+go('nibcourse','Nib puzzles')+'</nav><article class="field">')
pages.issues+=note('Otto’s five panels','The Nib story stays in black and white. Each solved panel lights up. '+links('nibcourse','How the puzzles work'))
pages.crew+=note('Quirk locked himself out again.',links('computer','Look for the clues in his room.'))
pages.places+='<article id="targets" class="entry"><div class="eyebrow">Felix’s log · Five stages</div><h2>Crystal targets and lamp scores</h2><p>Fill the tube, then fire the last Mote. Each Gulp adds three seconds. A new row arrives when its timer runs out or you reach the feed limit, whichever comes first. Overload and Mooch can speed it up.</p><p>One lamp for a win. Expand Lamp scores to see the scores for two, three and four lamps. '+links('tube','How crystals count')+'</p><div class="stageCards">'+window.madcapStages.map(([id,name,goals,times,pace,loot,rank])=>'<div class="stageCard"><h3>'+links(id,name+' ↗')+'</h3><table aria-label="'+name+' stage targets"><thead><tr><th>Level</th><th>Goal</th><th>Time</th><th>Row</th><th>Feeds</th></tr></thead><tbody>'+['Easy','Medium','Hard'].map((level,i)=>'<tr><th scope="row">'+level+'</th><td>'+goals[i]+'</td><td>'+times[i]+'s</td><td>'+pace[i]+'s</td><td>'+(4-i)+'</td></tr>').join('')+'</tbody></table><p><b>Rare finds</b> · '+loot+'</p><details><summary>Lamp scores</summary><table aria-label="'+name+' lamp scores"><thead><tr><th>Level</th><th>2 lamps</th><th>3 lamps</th><th>4 lamps</th></tr></thead><tbody>'+rank.map((scores,i)=>'<tr><th scope="row">'+['Easy','Medium','Hard'][i]+'</th>'+scores.map(n=>'<td>'+n.toLocaleString('en-US')+'</td>').join('')+'</tr>').join('')+'</tbody></table></details></div>').join('')+'</div></article>'

const practice = `<article id="pickup">
  <div class="lessonLayout">
    <section class="trial" aria-label="Practice with Quirk">
      <div class="trialTop"><span>Quirk’s practice board</span><button id="again" type="button">Start over</button></div>
      <p id="promptShot" role="status"></p>
      <div id="smallLanes">${['Mote','Nib','Gulp'].map((name,i)=>'<button type="button" data-catch="'+i+'"><img src="img/'+name+'.webp" alt=""><span>'+name+'</span></button>').join('')}</div>
      <div class="consoleRow">
        <button type="button" id="prof"><span id="starCount"></span><img src="img/Card_quirk.webp" alt=""><span>Quirk</span></button>
        <div class="gunRead"><span id="loaded"></span><div id="holdRead" hidden><span id="holdText"></span><div class="meter"><i></i></div></div>
        <span id="cellText"></span><div class="meter"><i id="cellFill"></i></div></div>
      </div>
      <div class="trialTools"><button id="easyRound" type="button">Try a 6-second hold</button><button id="dizzyRound" type="button">Try the stars</button></div>
    </section>
    <div class="firstSteps">
      <h2>Pick up and shoot</h2>
      <p>Each column of creatures is a <strong>lane</strong>. Look at the one at the bottom, closest to you. That’s the one you can grab.</p>
      <ol><li><strong>Tap the Mote.</strong> It jumps into your gun. Lift your finger.</li>
      <li><strong>Tap the Nib.</strong> The gun shoots the Mote. The Nib eats it. Look at those cheeks!</li>
      <li><strong>Tap that Nib. Then tap the Gulp.</strong> The Gulp eats the Nib and goes Poof!</li></ol>
      <p><strong>Changed your mind?</strong> Tap an empty lane to set it down. If the lane you just took it from is empty, you can put it right back.</p>
      <p>Follow the gold outline. This practice board keeps the battery still between taps so you can see what you spent. The first round has no timer.</p>
    </div>
  </div>
</article>
<div class="helpGrid">
  <article id="lift"><h2>Big battery</h2><h3>Can I pick it up?</h3>
  <p>A Mote is light. Grab one for free. With the starter gun, a Nib takes <strong>10%</strong>. If you had 100%, now you have 90%.</p>
  <p>You pay when you pick it up. Shooting it costs no extra battery. If you’re low, use Motes. The battery slowly fills back up. Make a chain of three for a 10% boost.</p>
  <p><strong>Too heavy?</strong> To lift a Gulp or Clank with the starter gun, fill the battery, tap POWER, then tap the creature. That uses the whole charge. You can still grab Motes.</p></article>
  <article id="griptime"><h2>Little meter by the gun</h2><h3>How long can I hold it?</h3>
  <p>Watch it when you grab a Nib with the starter gun. <strong>Green</strong> means you have time. <strong>Yellow</strong> means pick a lane. <strong>Red</strong> means shoot or set it down now!</p>
  <p>On a stage you get <strong>6 seconds on Easy, 5 on Medium and 4 on Hard.</strong> When time runs out, the gun drops it into the nearest lane with room. Nobody gets fed.</p>
  <p>Firm and Rude let you hold a Nib as long as you like. A Gulp or Clank is heavy even for those guns.</p></article>
  <article id="dizzy"><h2>Stars over his head</h2><h3>Can I shoot now?</h3>
  <p>Three stars? Wait! A dizzy shot can fly away. Picking something up doesn’t make him dizzy. Firing the gun can. That push he feels is called kick. With <strong>Proper</strong> kick, Quirk gets dizzy after three shots and Felix after two. A bomb going off in the gun can do it too.</p>
  <p><strong>Wait</strong> for one star to disappear every two seconds. Or <strong>tap the scientist</strong> once per star. Each tap costs 10% battery. Three taps cost 30%. If the battery is low, just wait.</p>
  <p>Holding a Nib while you wait? Set it down first. The little meter keeps ticking. Pick <strong>Gentle</strong> kick to practice without the gun making you dizzy.</p></article>
</div>
<details class="extraHelp"><summary>What changes when I switch guns?</summary>
<p><b>Polite, Firm and Rude</b> change how hard the gun pulls. On a stage, a Nib costs 10%, 7% or 4%. A POWER lift costs a full battery, half or a third. During Overload, lifts are free.</p>
<p><b>Gentle, Proper and Reckless</b> change the kick after you shoot. With Proper, Otto needs coffee instead of getting dizzy. With Reckless, the shot after a double can still feed a creature, but it earns no points. Waiting won’t fix that one.</p>
<p>A <b>charged Mote</b> has its own rule. Shoot it within four seconds for two bites. Hold it longer and it disappears into the battery, giving you up to 25% back.</p>
<p>Watch the game clips for <a href="#clock">holding a Nib</a>, <a href="#power">POWER</a> and <a href="#kick">dizzy shots</a>.</p></details>`
pages.play=pages.play.replace('<article class="field">',practice+'<article class="field">')

el('tabs').innerHTML=Object.entries(tabs).map(([id,label])=>links(id,label)).join('')
el('pages').innerHTML=Object.entries(pages).map(([k,html])=>'<div data-page="'+k+'" hidden>'+html+'</div>').join('')
const sections=[...document.querySelectorAll('#main>section')]
const groupOf=s=>Object.keys(groups).find(k=>groups[k].split(' ').includes(s.id))||'play'
const names=Object.fromEntries([...el('links').children].map(a=>[a.hash.slice(1),a.textContent]))
for(const img of document.querySelectorAll('.art img,.tile img'))img.decoding='async'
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
window.addEventListener('hashchange',()=>{document.querySelectorAll('dialog[open]').forEach(d=>d.close());route()})
// Guided exercise. Keep the numbers still between taps so readers can compare them.
function teachPickup(){
 const lanes=[...document.querySelectorAll('[data-catch]')]
 const tell=message=>{el('promptShot').textContent=message}
 let step=0, timed=false, charge=100, seconds=0, stars=0, clock
 const names=['Mote','Nib','Gulp']
 function draw(){
   const board=[step===0?'Mote':'',step<2?'Nib':step===2?'NibFull':'',step<4?'Gulp':'']
   const goal=[0,1,1,2,-1][step]
   lanes.forEach((button,i)=>{
     const pic=button.querySelector('img'), kind=board[i]
     if(kind)pic.src='img/'+kind+'.webp'
     pic.hidden=!kind
     button.querySelector('span').textContent=kind?names[i]:'Empty'
     button.classList.toggle('nextTap',i===goal&&stars===0)
   })
   el('loaded').textContent='Gun · '+(step===1?'Mote':step===3?'Nib':'Empty')
   el('cellText').textContent='Battery · '+charge+'%'
   el('cellFill').style.width=charge+'%'
   el('holdRead').hidden=step!==3
   el('holdText').textContent=timed?'Hold · '+seconds+'s':'Hold · Timer off'
   const fill=el('holdRead').querySelector('i')
   fill.style.width=(timed?seconds/6*100:100)+'%'
   fill.style.background=seconds>=4?'#81f2c7':seconds>=2?'#ffcf41':'#ff786a'
   el('starCount').textContent='★'.repeat(stars)
   el('prof').classList.toggle('nextTap',stars>0)
   el('prof').setAttribute('aria-label',stars?'Tap Quirk to clear one star. '+stars+' left':'Quirk')
 }
 function reset(mode){
   clearInterval(clock);stars=0;seconds=6;charge=100;timed=mode==='timer';step=timed?2:0
   if(mode==='stars'){
     stars=3
     tell('Quirk just fired three shots. Tap him to clear a star, or wait two seconds.')
     clock=setInterval(()=>clearStar(false),2000)
   }else tell(timed?'Tap the Nib. Then tap the Gulp within six seconds.':'Tap the yellow Mote to pick it up. Watch the battery.')
   draw()
 }
 function clearStar(tapped){
   if(!stars)return
   if(tapped)charge-=10
   stars--
   if(!stars)clearInterval(clock)
   tell(stars?(tapped?'One tap used 10%. ':'Waiting costs nothing. ')+stars+(stars===1?' star left.':' stars left.'):'Clear! You have '+charge+'% left. Tap the Mote to start shooting.')
   draw()
 }
 function tryLane(i){
   if(stars){tell('You’d miss! Tap Quirk or wait for the stars to go away.');return}
   if(step===4){tell('Board clear! Pick another practice round or start over.');return}
   if((step===1&&i===0)||(step===3&&i===1)){
     clearInterval(clock);step--;seconds=6
     tell(step===0?'Back it goes. Tap the Mote to pick it up again.':'The Nib is safe. The pickup still cost 10%. Tap it to try again.')
   }else if(i!==[0,1,1,2][step]){
     tell(['Start with the little yellow Mote.','Who eats a Mote? Tap the Nib in the middle.','Grab the Nib with the big cheeks.','Give the Nib to the Gulp on the right.'][step])
   }else if(step===0){step++;tell('Free pickup! The Mote is in the gun. Tap the Nib to shoot.')}
   else if(step===1){step++;tell('See those cheeks? Tap that Nib to pick it up. Watch the battery.')}
   else if(step===2){
     if(charge<10){tell('Battery low. Start over to refill it here. In the game it refills slowly.');return}
     charge-=10;step++;seconds=6
     tell('That lift used 10%. Tap the Gulp to feed it the Nib.')
     if(timed)clock=setInterval(()=>{
       if(--seconds===0){clearInterval(clock);step=2;seconds=6;tell('Oops! The gun dropped the Nib. Tap it to try again.')}
       draw()
     },1000)
   }else{clearInterval(clock);step++;tell('Poof! The Gulp ate the Nib. Shooting cost nothing extra. You still have '+charge+'%.')}
   draw()
 }
 lanes.forEach((b,i)=>b.onclick=()=>tryLane(i))
 el('prof').onclick=()=>{if(stars)clearStar(true);else tell('Quirk is ready. Tap “Try the stars” to see him get dizzy.')}
 el('again').onclick=()=>reset()
 el('easyRound').onclick=()=>reset('timer')
 el('dizzyRound').onclick=()=>reset('stars')
 window.addEventListener('hashchange',()=>{if(el('pickup').closest('[hidden]'))reset()})
 reset()
}
teachPickup()

const records=[]
function excerpt(node){
 const copy=node.cloneNode(true)
 copy.querySelectorAll('button,figure,select,input,.play,.tag,.drawer,.actions,.shelf,.folio,small').forEach(n=>n.remove())
 return [...copy.querySelectorAll('p,li,blockquote')].map(n=>n.textContent.trim()).join(' ')
}
function add(id,title,body){records.push({id,title,body:body.replace(/\s+/g,' ').trim()})}
for(const p of pageList){
 const key=p.dataset.page
 add(key,tabs[key],p.querySelector('h1').textContent+' · '+excerpt(p))
 for(const b of p.querySelectorAll('article[id], [id^=case-]'))add(b.id,(b.id.startsWith('case-')?b.id.slice(5).toUpperCase()+' · ':'')+b.querySelector('h2').textContent,excerpt(b))
}
add('compare','Compare two powers','Side-by-side film player and playback speed')
for(const s of sections){
 add(s.id,s.querySelector('h2').textContent,excerpt(s))
 for(const a of s.querySelectorAll('article[id]'))add(a.id,a.querySelector('h3').textContent,excerpt(a))
}
function results(){
 const q=el('query').value.toLowerCase().trim(),res=el('results')
 res.replaceChildren()
 for(const r of records.filter(r=>(r.title+' '+r.body).toLowerCase().includes(q)).sort((a,b)=>Number(b.title.toLowerCase().includes(q))-Number(a.title.toLowerCase().includes(q)))){
 const a=document.createElement('a'),small=document.createElement('small')
 a.href='#'+r.id;a.onclick=()=>{el('search').close();if(location.hash===a.hash)route()};a.textContent=r.title
 const i=Math.max(0,r.body.toLowerCase().indexOf(q)-30)
 small.textContent=(i?'…':'')+r.body.slice(i,i+115)+'…';a.append(small);res.append(a)
 }
 if(!res.children.length)res.textContent='No entries found. Try “Nib” or “battery”.'
}
el('find').onclick=()=>{document.dispatchEvent(new Event('lab:pause'));results();el('search').showModal();el('query').select()}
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
 seq=fresh.includes(k)?fresh:Object.keys(plates).slice(0,6)
 if(!seq.includes(k))seq=[crewOrder,['perspective','debate'],['trio',...crewOrder.map(n=>n+'-sheet')],[...crewOrder.map(n=>n+'-gear'),'kit']].find(a=>a.includes(k))||[k]
 document.dispatchEvent(new Event('lab:pause'));show(seq.indexOf(k));el('reader').showModal()
}
el('prev').onclick=()=>show(pos-1);el('nextPage').onclick=()=>show(pos+1)
el('prev').ariaLabel='Previous page';el('nextPage').ariaLabel='Next page'
el('closeArt').onclick=()=>el('reader').close()
let originX,originY
el('canvas').addEventListener('touchstart',e=>{originX=e.touches[0].clientX;originY=e.touches[0].clientY},{passive:true})
el('canvas').addEventListener('touchend',e=>{
 if(el('readerPage').classList.contains('zoom')||e.touches.length)return
 const dx=e.changedTouches[0].clientX-originX,dy=e.changedTouches[0].clientY-originY
 if(Math.abs(dx)>60&&Math.abs(dx)>2*Math.abs(dy))show(pos+(dx<0?1:-1))
},{passive:true})
el('readerPage').onclick=()=>el('readerPage').classList.toggle('zoom')
document.addEventListener('keydown',e=>{
 if(el('reader').open){if(e.key==='ArrowLeft')show(pos-1);if(e.key==='ArrowRight')show(pos+1)}
 else if(e.key==='/'&&!el('search').open){e.preventDefault();el('find').click()}
})
route()
})()
