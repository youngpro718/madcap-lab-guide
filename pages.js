// What the study guide says, and who says it. Only text lives here; guide.js draws it.
// by: q Quirk, f Felix, o Otto. A line that starts with "q:", "f:" or "o:" is written by that one instead.
// ~~word~~ is crossed out (that is Quirk). A ~ at the end of a word means Otto nodded off there. **word** is bold.
// Links use the ids: never rename one.
const PARTS=[
{id:'p-cast',title:'Who lives here',by:'q',say:'Everybody eats somebody. That is the whole ~~problem~~ puzzle.'},
{id:'p-rules',title:'How it works',by:'f',say:'THE RULES! There are only a few! Then there are more!'},
{id:'p-gun',title:'The gun',by:'q',say:'It is called the S.U.C.K. I named it ~~by accident~~ on purpose.'},
{id:'p-us',title:'The Madcap',by:'o',say:'Somebody has to hold the gun. We take tur~'},
{id:'p-rooms',title:'What we hide from each other',by:'q',say:'Three locked things and a plate on the wall. Nobody asked you to ~~touch~~ solve them.'},
{id:'p-places',title:'Places to go',by:'f',say:'EIGHT places! I have been thrown out of all of them!'},
{id:'p-rest',title:'Everything else',by:'o',say:'The drawer where the rest goes. Every house has one.'}];

const CAST=[
{id:'mote',by:'f',img:'Mote',name:'Mote',tag:'Ammo with feelings!',clip:'r1414',say:[
 'It hops because it can’t sit still. I RESPECT that.',
 'Tap a lane to catch it. Tap a Nib to feed it. Setting it down in any lane with room is FREE!',
 'Two of them at the front of a lane rub together. One gets fluffy, then **charged**. See CHARGED!'],
 good:'Feeding Nibs, waking Echo, plugging a Gulp, waking a sleeping Gulp, upsetting Mooch. It does EVERYTHING.',snag:'It eats nothing. It is always somebody’s dinner.',butt:['o','It is a crumb with eyes.']},
{id:'nib',by:'f',img:'Nib',name:'Nib',tag:'Small. Furious. My favorite!',clip:'trick',say:[
 'Eats Motes. TWO burst it. With a Gulp right behind it, ONE is enough: the Gulp eats the Nib and bursts!',
 'You can shoot it into a Gulp, or set it down in another lane.',
 '**TRICK SHOT!** Its back is turned? Tap its lane with a Mote in the gun, slide to aim, let go. The Mote bounces off its back and counts as a WHOLE meal where it lands.',
 'Early in the sulk it bounces. In the last 3 seconds it only sticks.'],
 good:'Feeding Gulps. A Nib with full cheeks is a FUSE: any burst that touches it sets it off too.',snag:'It gets jealous. Then it sulks. Then it STOMPS.',butt:['q','It bit my ~~finger~~ equipment. My equipment is fine.']},
{id:'gulp',by:'o',img:'Gulp',name:'Gulp',tag:'We understand each other',clip:'cork',say:[
 'Eats Nibs. Two of them, or one that has eaten. Then he bursts, and every Gulp touching him goes too.',
 'Each one gives you 3 seconds back on the clock, and crystals for the tube.',
 'Too heavy for a tap. Slide up his lane for a big pull, or push POWER first. Or don’t lift.',
 'Beside a Nib that is hungry he swells up with poison. **Cork him** with a Mote to buy time. In the last 3 seconds no cork holds.',
 'If nobody feeds him he falls asleep. I would nev~'],
 good:'Standing beside other Gulps. That is where the long chains come from.',snag:'He is big, he is slow, and he takes up the whole lane. Leave him alone.',butt:['f','Otto took a nap ON one. We have a photo!']},
{id:'swivel',by:'q',img:'Swivel',name:'Swivel',tag:'It copies. I hate being copied',clip:'swivel',say:[
 'It takes the color of whoever sits beside it and counts as one of them. A chain runs straight through it, and it goes up with the rest.',
 'Pick it up and it changes: blue comes out red, ~~red comes out wrong~~ red comes out blue.',
 'Leave it at the front too long and its eyes turn into spirals. Then its tongue steals the next Mote you shoot beside it. ~~I miss that Mote.~~',
 'Move it a lot and it goes **rainbow** for 12 seconds. Burst it while it shows blue or red: 200 extra. Let it run out and it repaints its neighbors.'],
 good:'Joining two groups that don’t touch.',snag:'The tongue. Shoot another lane, give up one Mote, or use a fake one. The fake one was ~~Felix’s~~ my idea.',butt:['f','My idea. MY IDEA! Check the date on the Post-it!']},
{id:'echo',by:'q',img:'Echo',name:'Echo',tag:'Two heads. Both of them interrupt me',clip:'echo2',say:[
 'Give her a Mote and she sings for 7.5 seconds, 5.5 on Hard. In the Caves that turns the light on.',
 'While she sings, your next feeding happens **twice**. A small violet ghost shows you who gets the second one.',
 'A second Mote early in the song comes out as two, one from each mouth. Too late, and she chokes ~~like I did~~.',
 'Ignore her for 25, 20 or 15 seconds and the grumpy head takes over: the next row, or the next poison, comes twice.'],
 good:'Two feedings for the price of one, and light.',snag:'She repeats bad news just as loudly. A Mote cheers her up. My singing ~~does~~ does not.',butt:['o','She said good night to me. Twi~']},
{id:'wick',by:'f',img:'Wick',name:'Wick',tag:'He EXPLODES! On PURPOSE!',clip:'honey',say:[
 'Asleep he is harmless. MOVE him and his fuse burns for 8 seconds.',
 '**Feed him while it burns!** Nothing: he only goes himself. One Mote: a small bang. Two Motes: a bigger one. A Nib AND a Mote: everybody within two steps!',
 'Every bite makes the fuse shorter. 6 seconds with a Mote, 4 with a Nib. Put him where you want him FIRST.',
 '**Not every bang burns!** Hungry, he spills HONEY on whoever sits around him: stuck for 4 seconds, can’t move, can’t eat. With a Nib inside he squirts PAINT: all eight around him turn the color most of them already have, for good.'],
 good:'A corner nothing else reaches. Painted neighbors make one GIANT chain.',snag:'Do not let him go off in the gun. Ask my eyebrows!',butt:['q','I asked. They ~~didn’t~~ couldn’t answer.']},
{id:'mine',by:'o',img:'Mine',name:'Clank',tag:'Iron. One eye. One door. Quiet',clip:'clank',say:[
 'His door opens for about 3 seconds, then shuts. Put somebody in while it is open. Two fit.',
 'Nothing happens. That is the nice part. He only goes off when somebody bursts **right beside him**. Then you have 5 seconds.',
 'Empty: whoever touches him. One Mote: the corners too. A Nib: two steps. A Mote and a Nib: three steps, all around.',
 'Afterward there is smog. Creatures in it cough, and nobody eats while coughing. I know the feel~'],
 good:'The biggest bang we have, and he waits politely for it.',snag:'Lifting him takes two bars of battery. A Polite gun needs POWER. On a beach he also throws sand at the glass. Wipe it off with a finger.',butt:['f','THREE STEPS! In EVERY direction! Otto wrote that like it’s a WEATHER REPORT!']},
{id:'mooch',by:'q',img:'Mooch',name:'Mooch',tag:'WANTED. For crystals. Mine',clip:'mooch',say:[
 'He rolls out onto the floor, puts his snout in the tube and drinks **our crystals**. The ones we need to win. ~~I am calm.~~',
 'Put Motes in his snout. One to three, depending on how fat he got. Then he goes POOF, and everything he took comes back at once, and a quarter more.',
 'Wait too long and he burps for 8 seconds, then rolls away with it. A Mote may carry a little of it back.',
 'Close to him everything goes wrong, for each of us differently:',
 'q:I flicker. Sometimes the shot is a random Mote. Sometimes I am stuck in my own glitch. ~~It is a feature.~~',
 'f:My gun SPARKS! Sometimes it sets off a random special. Sometimes it drops a row! You NEVER KNOW!',
 'o:I get slow. Sometimes my backpack burps a bubble. That one is good. The slow is also go~'],
 good:'Nothing. ~~He has kind eyes.~~ Nothing.',snag:'He lives in the Observatory. Elsewhere he visits once at most, on Medium and Hard. Never on Easy.',butt:['o','He fell asleep on my feet. Best evening in ye~']}];

const RULES=[
{id:'chains',by:'f',title:'Chains',media:[['d204','How the game teaches it'],['spits','Leftovers keep it going']],now:[
 '**FOOD CHAIN!** Feed a Nib that has a Gulp right behind it. The Gulp eats the Nib and BURSTS!',
 '**COLOR CHAIN!** A burst sets off everybody of the same kind who touches it. Corners count! And it keeps going!',
 '**Leftovers:** a burst Gulp spits out a Nib, a burst Nib a Mote. It flies to the nearest one of the same kind, up to two spots away, and the chain goes ON.',
 '**Full cheeks are fuses.** Feed a few Nibs one Mote each. Then any burst that touches them sets them off too!',
 '**Climbing.** When somebody bursts, whoever is in front moves up. Park a Mote in front of a Gulp that has a Nib behind it. Burst that Gulp, and the Mote climbs right into the Nib!',
 'Setting up costs NOTHING. Catch somebody, put them down in any lane with room. A lane holds six.',
 'A really big chain drops a prize, once a level.'],butt:['o','Or one at a time. Also fine. Nobody is chasing us. Except the ro~']},
{id:'tube',by:'q',title:'The tube and the last shot',media:[['tube','The tube fills up, then one last Mote']],now:[
 'Every burst drops crystals into the glass tube across the top. One burst brings 1, two 3, three 5, four 8, then 2 more each. ~~I did the math.~~ The gun did the math.',
 'By accident pays half.',
 'When it is full, everything stops, and you get **one last Mote**. Aim well: it sets off the whole board, and that is how a level is won.',
 'The tube holds between 22 and 132, depending on where you are and how brave you felt when you picked. ~~I picked Hard once.~~'],butt:['f','THE LAST SHOT! Best button in the WHOLE GAME, and it isn’t even a button!']},
{id:'points',by:'f',title:'Points',media:[],now:[
 'A bite pays 25. In a chain the first burst pays 100, the second 200, the third 300… MATH! A corner pays 50 more.',
 '**Combo:** burst again within 6 seconds. 100 extra, then 200, up to 500!',
 'Feed somebody while the ring is RED: 100 extra. Otto never dares.',
 'Some Gulps swallowed junk. Junk is points! 150 to 300, and very rarely ONE THOUSAND!',
 'Every second you save at the end pays too.',
 'More points light more lamps, up to four. Your best ones hang on Otto’s napkin.'],butt:['o','It is a good napkin. I had to stop using it as a nap~']},
{id:'clock',by:'f',title:'The rows',media:[['clock','The last seconds before a new row']],now:[
 'A new row comes down after four feeds on Easy, three on Medium, TWO on Hard! A pair or a Corkscrew shot counts as two.',
 'It also comes by itself: about every 28 seconds on Easy, 12 to 19 on Medium. On Hard it comes with the music, and faster as the tube fills.',
 'For the last 5 seconds the round clock turns red and the rack RATTLES. That is not me. This time.',
 'An almost empty board fills up again. On Hard one of our machines throws in a whole puzzle!'],butt:['q','The rattling is ~~normal~~ ~~probably normal~~ Felix.']},
{id:'timer',by:'o',title:'The clock of the whole level',media:[],wait:'It is drawn differently in every place: a vine, a string of lanterns, a rope of stars.',now:[
 'Every place also has a clock for the whole level. Easy is generous. Hard starts with 45 seconds.',
 '**Every Gulp that bursts gives you 3 seconds.** So that is where the time comes from. I always wondered.',
 'Under 20 seconds things get hectic and the rows come faster. Above 25 it calms down again.',
 'At zero you get one last launch. Burst a Gulp with it and the clock runs again.'],butt:['f','On Hard you LIVE off Gulps! It’s like breathing, but LOUDER!']},
{id:'power',by:'o',title:'POWER and the battery',media:[['power','The button at work'],['d211','How the game teaches it']],now:[
 'The battery itself is the button. Push it, and the next pull lifts anybody. Even a Gulp. Even Clank.',
 'Ten bars. A strong Gulp takes all ten with a Polite gun, five with a Firm one, three with a Rude one. A Nib takes one, or half with Polite. Motes are free.',
 'Everybody who bursts pays back one bar. Half goes in right away, half falls down as a spark. It also fills by itself, very slowly. I like that about it.',
 'The ring around whoever you hold runs out, and then he falls off. Shoot soon~',
 'In smog the same button is a flashlight. A full battery lasts 12 seconds.'],butt:['q','I once held a Gulp for ~~an hour~~ four seconds. It felt like an hour.']},
{id:'hungry',by:'q',title:'Poison',media:[['poison','Swelling up, then it gets out']],now:[
 'A Gulp who has to sit beside a Nib and may not eat it swells up. 14 seconds on Easy, 12 on Medium, 9 on Hard. At the Crash on Hard 7. ~~I timed it with my face.~~',
 '**Stop it:** feed the Gulp, move the Nib, stun him, or cork him. Otto’s bubble is no help here. It is only soap.',
 '**Too late:** every Nib it reaches turns purple and needs three Motes instead of two.',
 'A purple Nib stays sick in the gun. The Gulp who eats it swells up. Burst him in time and it pays ~~danger money~~ a bonus.'],butt:['o','I thought that smell was the cof~']},
{id:'asleep',by:'o',title:'Asleep',media:[['asleep','He yawns, he snores, the floor gives in']],now:[
 'A Gulp at the front whom nobody feeds yawns. Then he sleeps. Sensible.',
 'He also gets heavier. After 11, 9 or 7 seconds his whole lane drops one place. It happens twice at most.',
 '**Wake him** with a Mote up his nose, or burst somebody beside him.',
 '**Or let him dream.** Asleep, one single Nib is enough to burst him, and he drops extra crystals: 2 more, or 5 once the lane has dropped.',
 'Everybody sleeps only once. That is the sad part of this pa~'],butt:['f','I shouted at one for a MINUTE! Nothing! They’re PROFESSIONALS!']},
{id:'jealous',by:'f',title:'Jealous Nibs',media:[['sulk','Jealous, then it turns its back']],now:[
 'You fed the OTHER one! Now the nearest hungry Nib wants some too. It waits 12, 10 or 7 seconds.',
 '**In time:** feed it. Peace!',
 '**Too late:** it turns its back and sulks for 8 seconds. It won’t eat. But a back is a WALL, so: TRICK SHOT!',
 '**Still nothing?** On Medium and Hard it steams for 5 seconds and then STOMPS the next row down! Any food stops it. Afterward it’s worn out, and one Mote bursts it.',
 'One sulker at a time. On Hard, THREE. They hold meetings.'],butt:['q','I also turn my back when nobody ~~feeds~~ listens to me.']},
{id:'charged',by:'q',title:'Charged Motes',media:[['charged','Fluffy, then charged, then ACHOO']],now:[
 'Two Motes at the front of a lane rub together. One gets fluffy. Then all its hair stands up, and for 7 seconds it is **charged**.',
 'Grab it in that time: it counts as two Motes, it wakes a sleeping Gulp with such a jolt that his lane jumps back up, and Mooch feels it twice.',
 'Keep it in the gun and it melts into the battery, a quarter full.',
 'Too slow, and it sneezes, swaps places with a neighbor and zaps the gun. It got me ~~never~~ ~~once~~ twice.'],butt:['f','THREE times! I was THERE!']},
{id:'lastchance',by:'f',title:'The last chance',media:[['brink','Hanging over the red line']],now:[
 'Somebody crossed the red line? HOLD ON! Everything stops, and he HANGS there for 3 seconds.',
 'Feed him, catch him, or push your special if it’s ready:',
 'q:I shoot with my eyes shut. It hits. Crystals count double. ~~Skill.~~',
 'f:LIGHTNING through the whole last row!',
 'o:I blow one big bubble. Everybody goes up one floor.',
 'Once a level. Then it’s really the red line.'],butt:['o','I have hung there. The view is fi~']},
{id:'overload',by:'f',title:'OVERLOAD!',media:[['overload','The jar, the lever and the bang']],now:[
 'A chain of 5 (6 on Hard) or a narrow escape starts it. The machine goes MAD. It’s BEAUTIFUL!',
 'Crystals count DOUBLE and lifting is free. But they go into a jar, and the rows come faster and faster.',
 '**PULL THE LEVER** to pour the jar into the tube. In the red there’s a prize on top!',
 'Too late, and it blows. The jar is gone, but the bang throws the rows back up and the game goes on.'],butt:['q','I built the lever. Felix built the ~~machine~~ problem.']},
{id:'roots',by:'q',title:'Roots',media:[['d280','Tearing them']],now:[
 'In the Hollow, roots hold some creatures tight. You cannot feed or grab whoever is in them.',
 'Every burst right beside one tears a root, corners too. Two, and it is free, for 50 points.',
 'Or push my **LIFESAVER**. It digs him out in one go. I like dirt. ~~Dirt likes me.~~',
 'On Medium and Hard new ones grow.'],butt:['o','They got my chair once. We reached an underst~']},
{id:'things',by:'o',title:'Things in the way',media:[['sick','Bog: the sick crystal'],['black','Caves: the black crystal'],['bottle','Fuse Beach: the bottle'],['magnet','Rust Beach: the magnet']],now:[
 'Somebody keeps leaving things on the board. Two bursts right beside one clears it. That always works. With the right toy it goes faster.',
 '**Sick crystal, in the Bog.** It pulses every 6 seconds and makes the Gulps beside it swell.',
 'f:LIGHTNING cracks it from ANYWHERE! And a Violet falls out!',
 '**Black crystal, in the Caves.** It eats the light. Bursts do nothing there. Only a song cracks it, and it takes two.',
 'q:My goggles see right through the dark. ~~Mostly the dark.~~',
 '**Bottle, on Fuse Beach.** Somebody is in there. He can’t eat and can’t leave.',
 'o:I have a corkscrew. I always have a corkscr~',
 '**Magnet, on Rust Beach.** It pulls the shot over into its own lane. Aim next to it and it does the work. It pulls Clank too.',
 'f:My remote switches it OFF for 12 seconds! CLICK!'],butt:['q','I did not leave any of those there. ~~The crystal is mine.~~']},
{id:'effects',by:'q',title:'When you can’t trust your eyes',media:[['trip','A rainbow Swivel'],['smog','Smog'],['sand','Sand on the glass'],['doublev','Seeing double']],now:[
 'Every one of these comes from something you did. ~~I did.~~ You.',
 '**Rainbow:** while a rainbow Swivel is around. Burst it, or wash it with a bubble.',
 '**Smog:** after Clank, for 4, 7 or 10 seconds. The hungrier he was, the longer. With a Mote AND a Nib in him there is none. POWER is your flashlight.',
 '**Sand:** only on a beach, when somebody blows up near the bottom. Wipe.',
 '**Double vision:** Wick went off with one Mote inside. 5 seconds.',
 'A tap always counts where the lane really is. “Less shaking” in Settings makes it calmer.'],butt:['o','I see two of you anyw~']},
{id:'losing',by:'o',title:'When you lose',media:[['lose','In the lab'],['lunch','The Hollow: lunch'],['choir','The Caves: the choir'],['bogends','The Bog’s three endings'],['crashends','The Crash’s three endings']],now:[
 'You lose when somebody crosses the red line and you had your last chance. Then something happens to us. You may as well enjoy it.',
 '**In the lab** they flicker and vanish. They were only a hologram.',
 'q:**The Hollow:** I am trampled, eaten, or carried home by Motes. ~~They were very gentle.~~',
 'o:**The Bog:** I am the cork, or somebody sits on me, or they all belch at once.',
 'f:**The Crash:** they took my ROCKET! And my TROUSERS!',
 '**The Caves:** the lantern goes out, a choir sings us out, or a Gulp eats the lantern.',
 '**Fuse Beach:** two Wicks at once, buried, or run over.',
 '**Rust Beach:** run over, hypnotized, or carried off by Motes. The magnets keep the keys.',
 '**The Observatory:** lunch, spirals, or a warm seat. I was the se~'],butt:['f','You can’t throw a level away by accident anymore! The game ASKS first!']}];

const SLOTS=[
{id:'bell',by:'q',title:'The bell',say:'The front of the gun. It decides how much goes in and how much comes out. ~~Not always the same amount.~~',plain:['p00','Brass Bell','Takes one creature, feeds one creature. A classic.'],items:[
 {id:'twin',by:'o',img:'p01.png',name:'Twin Scoop',tag:'Two at once. Uses Lime',clip:'p01',plain:'r14',say:['Push Lime. Tap a lane with two alike. Both come along.','Or slide up that lane. Then it costs one bar of battery and no Lime.','Two is a full meal, so whoever eats it bursts right away.','That is one walk instead of two. You see why I like it.'],good:'Lanes where the same creature sits twice in a row.',snag:'No pair there? Then it takes the one, and the Lime is gone. A pair counts as two feeds. You earn it at the Crash.'},
 {id:'split',by:'q',img:'p02.png',name:'Splitter',tag:'Feeds the neighbors. Uses ½ Violet a side. Only on my gun',clip:'p02',plain:'r14',say:['Load a Mote, push Violet, shoot.','The real one goes where you aimed. On each side goes one **made of light**.','Nibs, an open Clank and a burning Wick all fall for light. For 5 seconds. ~~Forever.~~ 5 seconds.'],good:'Three hungry ones side by side.',snag:'Light only counts for a while. Follow up with something real. You earn it on Rust Beach.',butt:['f','He won’t let me TOUCH it!']}]},
{id:'beam',by:'f',title:'The beam',say:'How the gun REACHES somebody! Straight, crooked, or ELECTRIC!',plain:['p10','Rings','Catches whoever is in front. Quick. No surprises. BORING. Good.'],items:[
 {id:'bolt',by:'f',img:'p11.png',name:'Lightning',tag:'STUNS a Gulp! Uses Violet. Only on MY gun!',clip:'p11',plain:'r662',say:['Push Violet, tap a Gulp: ZAP! He’s stunned, and weak enough for a Firm pull.','It also stops his poison!','Off the back of a sulking Nib it BOUNCES, and hits anybody at all.','It cracks the sick crystals in the Bog from ANYWHERE!'],good:'A Gulp in the wrong place. So, every Gulp!',snag:'The stun wears off after your next move. MOVE! You earn it in the Bog.'},
 {id:'corkscrew',by:'o',img:'p13.png',name:'Corkscrew',tag:'Around the one in front. Uses Violet. Only on mine',clip:'d223',say:['Push Violet and shoot. It goes around the first one and feeds the one behind.','It also opens the bottles on Fuse Beach. That is what it was fo~'],good:'Somebody hungry whom you can’t reach, without getting up.',snag:'It takes the long way. You earn it at Fuse Beach.',butt:['q','It is for wine. He ~~drinks~~ ~~collects~~ has a lot of bottles.']}]},
{id:'crystal',by:'q',title:'The crystals',say:'Special ammo. All three sit at the bottom of the screen, everywhere, always in the same place. Mint is the regular glow and never runs out. ~~I checked for three days.~~',plain:['p20','Mint','Endless. It runs the regular bell and the regular grab.'],items:[
 {id:'lime',by:'o',img:'p22.png',name:'Lime',tag:'Two fit',clip:'p01',plain:'r14',say:['Runs the Twin Scoop.','Runs my bubble maker.'],good:'Bursting a Nib in one shot, or starting somebody over.',snag:'Tastes of nothing. I che~'},
 {id:'violet',by:'q',img:'p21.png',name:'Violet',tag:'Three fit',clip:'p02',plain:'r14',say:['Runs my Splitter, my hologram gun, Felix’s Lightning and Otto’s Corkscrew.','So all of us want it. ~~I hide some.~~'],good:'Nearly everything.',snag:'That is exactly the problem.'},
 {id:'ember',by:'f',img:'p23.png',name:'Ember',tag:'Two fit. HOT!',clip:'p23',say:['Load it in ANY gun: the next shot pays **DOUBLE!**','It runs my teleporter and my Live Wire.','Load it before a heavy pull with a Firm or Rude gun, and time slows down. The next chain pays even more!'],good:'Your BIGGEST chain. Not the first one. The BIGGEST!',snag:'I always use it on the first one.'}]},
{id:'suction',by:'o',title:'The suction',say:'How hard it pulls. A strong pull is slow, a weak one eats battery. Like getting out of a chair.',plain:['p30','Polite','The fastest. Motes are free, a Nib takes half a bar. A strong Gulp takes POWER and the whole battery.'],items:[
 {id:'firm',by:'o',img:'p31.png',name:'Firm',tag:'Weak Gulps without POWER',clip:'p31',plain:'r5665',say:['Feed a Gulp once, or let Felix stun him. Now he is weak, and you can lift him without POWER.','A strong one takes half the battery.'],good:'Putting Gulps next to each other, one after the other, in peace.',snag:'You earn it in the Hollow. Every catch is a little slower. I had not notic~'},
 {id:'rude',by:'f',img:'p32.png',name:'Rude',tag:'ANY Gulp for three bars!',clip:'p32',plain:'r62',say:['Slide up on ANY Gulp, or push POWER and tap. Out he comes!','Three bars each!'],good:'A blocked lane, RIGHT NOW!',snag:'The slowest pull of all, and the clock does not wait. (The film is older: today you push POWER first.) You earn it at Fuse Beach.'}]},
{id:'crank',by:'o',title:'The hook on the side',say:'One hook. One thing hangs on it. I hung my hat there until somebody complained.',plain:['p50','Empty hook','Mistakes are permanent. Character building.'],items:[
 {id:'rewind',by:'q',img:'p51.png',name:'Rewind',tag:'Takes back one feed',clip:'p51',plain:'r141',say:['Feed the wrong one. ~~On purpose.~~','Crank, and the food comes back out.','The cranking also brings the whole rack down a row.'],good:'The one shot that would have ruined the chain.',snag:'Once a level, and only while there is room for a row.'},
 {id:'bait',by:'o',img:'p52.png',name:'Bait Tin',tag:'Clears a lane of Motes',clip:'d229',say:['Throw a treat into a lane.','Every Mote in it runs after it. You stay where you are.'],good:'A lane that is almost at the red line.',snag:'It pays nothing. Bursts sometimes drop a new treat.'}]},
{id:'own',by:'f',title:'Everybody’s own part',say:'One hole in every gun that ONLY fits one of us! The Live Wire and the Thermos you EARN at the Crash, the lens costs 60 gun XP. The better version costs 120 more, and it’s WORTH it!',plain:['p50','Leave it off','No side effects. No surprises either.'],items:[
 {id:'lens',by:'q',img:'own1.png',name:'Twin Lens',tag:'Two holograms at once',clip:'d244',say:['One Violet fools two Nibs.','Both fade twice as fast. ~~That is a feature.~~','**Fine Lens:** better glass, they last most of their time.'],good:'Two hungry Nibs and not one Mote.',snag:'You have to hurry afterward. I am bad at hurrying.'},
 {id:'cables',by:'f',img:'own2.png',name:'Live Wire',tag:'Burst one, BOTH go! ZAP! Uses Ember',say:['One Ember and some battery, and two of the SAME KIND are wired together, wherever they sit! Burst one and the other goes TOO!','One time in four somebody turns into somebody ELSE, and I see stars. SCIENCE!','**Cable Drum:** a better cable. It only goes wrong one time in TEN!'],good:'Two Gulps at opposite ends of the board! Not anymore! BOOM!',snag:'Stars mean the next shot goes wrong. Wait, or tap me!'},
 {id:'thermos',by:'o',img:'own3.png',name:'Thermos',tag:'Strong coffee',clip:'d264',say:['After a coffee break I am strong. First I lift two heavy ones that touch, then one more. No battery.','A chain of 4 after that one pays double.','**Big Thermos:** the same, and I need less rest afterw~'],good:'Moving heavy furniture.',snag:'I rest longer. That is not a catch.'}]}];

const ARMS={id:'second',by:'q',title:'The weapon in our hands',say:'Everybody has one that nobody else can use. Mine you earn at the Crash, Otto’s in the Caves, Felix’s at Fuse Beach. ~~Mine is the best one.~~',items:[
 {id:'holo',by:'q',img:'p21.png',name:'Holo Gun',tag:'A Mote made of light. Uses Violet',clip:'holo',say:['Tap HOLO, then a lane. The clock waits while I change guns. ~~I drop it sometimes.~~','A Nib counts it as a real meal for 10 seconds, then it is hungry again. In a chain it counts for good.','Echo sings for it. Swivel’s tongue falls for it.'],good:'Buying time when there is no Mote anywhere.',snag:'Feed that Nib something real within 10 seconds, or the crystal was for ~~nothing~~ practice.'},
 {id:'jump',by:'f',img:'p23.png',name:'Teleporter',tag:'ANYBODY! ANYWHERE! Uses Ember',clip:'weapons',say:['Tap JUMP, tap a creature, tap where it should go. GONE! THERE!','It takes anybody from anywhere. Even a Gulp. Even from the very back.','Nobody may land in the front row, until I learn my big skill.'],good:'Putting a buried Gulp right behind a Nib. Then: BOOM!',snag:'One Ember per jump. I hold two. I want NINE.'},
 {id:'bubble',by:'o',img:'p22.png',name:'Bubble Maker',tag:'Starts somebody over. Uses Lime',clip:'weapons',say:['**Empty gun:** tap BUBBLE, then a creature. It starts over. A sulking Nib turns around and calms down. A swollen Gulp does not. Soap is no help against poi~','**On a Mote:** it floats over all of them to the nearest hungry Nib, even one nobody can reach.'],good:'Peace and qui~',snag:'It picks the Nib itself. And on somebody who was fine already, the Lime is wasted.'}]};

const US=[
{id:'arrival',by:'o',title:'Why are we here?',media:[['Arrival','Otto follows a signal. Felix packs the lab.']],now:[
 'Somebody told me to come here. Felix asked if I was sure, so I showed him the microscope. Nothing on the slide. Plenty of energy coming out.',
 'I kept seeing the same little fellow disappear and come back. The pattern matched a constellation. Somebody had slipped coordinates into it.',
 'f:I believed him! I brought a few things to measure the energy.',
 'o:He brought the lab.'],
 butt:['q','Our expedition leader received a second message telling him to stay home. The tickets were nonrefundable.']},
{id:'cycle',by:'f',title:'Where do they go when they poof?',media:[['Cycle','Quirk checks the dust and finds the same energy pattern.']],now:[
 'Nobody dies! When a creature goes POOF, it turns into dust. Even a great big Gulp comes back as a tiny **Mote**.',
 'q:My ring picked up the same pattern before and after. The dust powers our gear. The cycle can keep going forever. The supply in our tube can’t.',
 'f:Try it! Tap a Mote to catch it. Then tap a **Nib directly below a Gulp**. The Nib eats the Mote. The Gulp eats the full Nib and bursts. That’s the food chain!',
 'o:And now he’s back in my coffee.']},
{id:'madcap',by:'q',title:'How we got our names',media:[['coffee','Otto on a coffee break. Watch the backpack.']],now:[
 'The scientific community called us madcaps. I insisted every great team needed a name. Otto had already filed the paperwork.',
 'f:It’s **Fiaschetti**! Everybody calls me **Fiasco**. A few of my inventions may have helped. The first time I met Otto, I fixed one of his without asking.',
 'o:He made it better. I hired him. My last name is **Audbahl**. Go on, say it out loud. There. Now you know where **Oddball** came from. People stopped laughing at my chemistry when they saw what a bubble could do.',
 'q:My people were the first to meet humans. That was ages ago. Back home we calculate the odds before we try anything. Humans try it, blow it up and discover something. I’m a fan.',
 'My name is **Qh’vyrkk Zha’thruun**. Nobody here can pronounce it. I picked **Quirk** from a superhero comic book. Doctor of Power. I lasted eleven minutes on an assignment to observe Otto without interfering.'],
 butt:['f','He thought GULP was the name of the monster in every comic. We tried other names. He just kept saying “Who?”']},
{id:'brewster',by:'q',title:'Dr. Brewster',media:[['Brewster','Dr. Brewster with Otto’s usual order. Character portrait.']],now:[
 'See that red pack on Otto’s chair? During **Coffee Break**, it climbs down, runs along the front row and gives each hungry creature a bite. Then it climbs back on. Otto drinks his coffee.',
 'This is **Dr. Brewster**. He runs on coffee, publishes his own research and considers himself the fourth member of the Madcap.',
 'o:I called him **O.T.T.O.M.A.N.** Organic Thermal Transduction and Operational Molecular Analysis Network.',
 'f:Ottoman? Like the furniture?',
 'o:Coincidence.',
 'q:He prefers Sir Percolius. We settled on Dr. Brewster. Felix calls him C.H.A.D. once in a while. Coffee-Harnessed Autonomous Droid.'],
 butt:['o','Halfway through building him, I wanted a coffee and somewhere to sit. Two problems solved.']},
{id:'brewster-art',by:'f',title:'Brewster off duty',media:[['BrewsterSheet','Character sheet • Front, side, back and docked'],['BrewsterMoves','Sprite studies • Running, serving and reacting']],now:[
 'Look at his eyes! Decaf and he can barely keep them open. Espresso and he can’t close them. Burn the coffee and he folds his arms.',
 'These are **character studies**. In the game, look for the red tank, the little gauge and those running feet.',
 'q:He can refuse an order. He tells me it would be unprofessional. So he built a smaller android to take his shift.',
 'o:Apparently that one’s building another. Good lad.'],
 butt:['f','I asked him how many arms he has. He asked how many I needed.']},
{id:'abilities',by:'o',title:'What each of us can do',media:[['dig','Quirk digs'],['spring','Felix grabs'],['coffee','Otto rests']],now:[
 'q:**LIFESAVER.** My bag has no bottom. One tap, and out comes whatever helps most: a crystal, a snack for somebody in front, or an umbrella against the next row. I also dig creatures out of roots. Ready again after 30 seconds.',
 'f:My ARM grabs any Mote on the board and keeps it, so I hold TWO! One from the front can bring a crystal. Ready again after 30 seconds!',
 'o:I have a coffee. Meanwhile Dr. Brewster climbs down from my chair and gives everybody hungry in the front row one bite. Ready again after 40 seconds. Good coffee takes ti~']},
{id:'specials',by:'q',title:'The eighteen specials',media:[['s_specials','Six places, three each']],now:[
 'Every level is about ONE thing one of us can do. Easy is Otto’s, Medium is mine, Hard is Felix’s. The first time, only that one may go.',
 'It is **lent** to you: free, no crystal, ready again after 10 seconds. Three small lamps hang under the tube. Use it well three times and it is yours forever. ~~Even if you lose.~~ Yes. Even if you lose.',
 '**The Hollow:** coffee break, my LIFESAVER, the robot arm. **The Bog:** decaf, my umbrella, Lightning. **The Crash:** the thermos, my hologram gun, the Live Wire.',
 '**The Caves:** the bubble gun, my goggles, the spider. **Fuse Beach:** the corkscrew, the fake me, the teleporter. **Rust Beach:** Two to Go, my Splitter, the remote.',
 'o:The Observatory has none. There you get your crystals back from Mooch, three times. That is work enou~',
 'f:The page is in the training camp! LOCKED ones say WHERE! Go GET them!'],butt:['f','SIX of them are MINE!']},
{id:'extras',by:'q',title:'Our second trick',media:[['d242','The fake Quirk'],['d252','The remote'],['d262','Decaf']],now:[
 'You earn these in the Bog, at Fuse Beach and on Rust Beach. They share a charge with the first one, so it is one or the other. ~~I asked for both.~~',
 'q:**A fake me.** The next thing that would hit me hits him instead, even a row that crosses the red line. He takes it well.',
 'f:**MY REMOTE!** CLICK: a lit bomb goes off, Clank opens, a sulking Nib wakes up, a magnet switches off!',
 'o:**Decaf.** I yawn. Every lane of three or more floats up two rows, and everything stops for 3 seconds. Then it runs at a third of the speed for a bit. That is the correct sp~']},
{id:'slots',by:'o',title:'Things that fall down',media:[],wait:'Low on the left, one boarded-up box. Watch the ceiling.',now:[
 'The radio and his special are always there, low on the left. What you have earned falls from the ceiling now and then: his weapon, his second trick, the gadget on his wrist, the thing on his hook.',
 'Tap it and it waits in the box beside his special. Tap it again to use it. One box, one thing.',
 'Missed one? It lies there for 8 seconds. Then it comes back later. Everything does.'],butt:['f','I did NOT drop them! They were TESTING the FLOOR!']},
{id:'wrist',by:'f',title:'The gadget on the wrist',media:[['aim','Quirk’s goggles'],['spider','Felix’s spider'],['pack','Otto’s Two to Go']],now:[
 'Earn it in the Caves or on Rust Beach! Then bursts wind it up! The ring fills, you push it, it goes OFF! On Hard it starts empty.',
 'q:**My goggles** find the best chain within three shots and show the way, tap by tap. 5, 7 or 9 bursts. ~~They fog up.~~',
 'f:**MY SPIDER** shoves everybody around until there’s a chain! 10, 13 or 16 bursts. He has a NAME. It’s SPIDER!',
 'o:**Two to Go** catches two Motes or Nibs from anywhere. Shoot them later. 8, 11 or 14 bursts. There is also a sandwich in the~'],butt:['q','Do ~~not~~ eat the sandwich.']},
{id:'radio',by:'q',title:'Calling for backup',media:[['d270','The radio']],now:[
 'Push the radio and somebody else takes over, with his own gun and everything ready.',
 'Two calls a level, and you choose who comes. A big chain can drop one more.',
 'I always come ~~running~~ when I hear it. Felix comes before it rings. Otto comes.'],butt:['o','I come. That is the main th~']},
{id:'getready',by:'f',title:'Before you play',media:[['s_ready','Get ready']],now:[
 'PLAY, pick a place, get ready, PLAY! That’s it!',
 'The page shows what’s new there, how hard, who goes, and who waits by the radio.',
 'It also says what beat you last time. RUDE. Useful!',
 'Tap a gun to take the next of your three saved setups.',
 'The fourth button says FINAL. It opens when all three levels are won and all three specials are yours!']},
{id:'xp',by:'o',title:'XP and skills',media:[['skills','Everybody’s own page']],now:[
 'We get better by winning. 10, 20 or 40 XP. Drills, comics and waves pay too. It never goes away. Losing pays the gun a quarter, and me nothing.',
 'Three paths with three steps, for 20, 40 and 60. Then one big one for 150. A path opens once you own the special it is about.',
 '**A finished path is one spare shot** in every final exam.',
 'q:My backpack shows three things, gets a pocket for a friend, then I take two at once. Big one: once a level a dig brings up one of every crystal. ~~And a boot.~~',
 'f:My ARM grabs Nibs too, then TWO at once, then it throws by itself! Big one: a jump may land in the FRONT ROW!',
 'o:With my coffee sulkers get a biscuit, swollen Gulps get a cork, and then it goes around twice. Big one: two meals may float at on~']},
{id:'emotes',by:'q',title:'How we react',media:[['react','In the game'],['emotes','All 15 films']],now:[
 'A big chain, a missed shot, out of crystals, taking too long, or hit by your own Mote. Each of us does something different.',
 'I am ~~smug~~ composed. Felix is Felix. Otto may not have noticed.',
 'A tap stops it.']}];
const CREW=[
{id:'quirk',by:'f',img:'Card_quirk',name:'Dr. Quirk',tag:'Written by Felix!',clip:'quirk',say:['He says he PLANNED everything. He plans it right AFTERWARD!','He dances when the lab is clear. He thinks nobody sees. EVERYBODY sees!','When it isn’t, he hugs his gun and trembles. I lent him my blanket. Don’t tell him I told you!'],butt:['q','I ~~planned~~ read this.']},
{id:'felix',by:'o',img:'Card_felix',name:'Dr. Felix Fiasco',tag:'Written by Otto',clip:'felix',say:['Loud. Then a bang. Then “technically, nothing went wrong.”','That arm on his back taps him on the shoulder and looks away. He falls for it every time. So do I.','Good boy. He should sit do~'],butt:['f','I sat down ONCE! It was a SPRING!']},
{id:'otto',by:'q',img:'Card_otto',name:'Prof. Otto Oddball',tag:'Written by Quirk',clip:'otto',say:['He was my ~~teacher~~ professor. He graded my final paper with a coffee ring. I still ~~have~~ frame it.','He nods off in the middle of a sentence and wakes up at the end of somebody else’s.','He has never spilled a drop. The napkins are ~~evidence~~ unrelated.'],butt:['o','He got a B. The ring was the B.']}];

const ROOMS=[
{id:'room-otto',by:'o',title:'The coffee machine',media:[['r_coffee','Otto’s corner. Do not put your cup on that']],now:[
 'It is in my cabin. All I want is a coffee. The machine needs a filter, a scoop count, a time and a dial, and every one of those is the answer to a puzzle I started and did not fini~',
 'One of my crossword answers is wrong. I was tired. Fix it and the gray squares tell you what makes a good filter. They are on the line, dry~',
 '**The cup tells you what is wrong.** Grounds with a mustache: no filter. You can see the bottom: not enough. The spoon stands up: too much. It burps: wrong dial.',
 'Pushing the button costs nothing. Poke me and I give a hint. Poke me again and I give a better one, just so you st~',
 '**There are two more cups.** One is made of steam, and it finds writing on my papers I had forgotten. The last button has no name. For that one you need something from Quirk.',
 'The third cup leaves a stain. It is only a st~'],butt:['f','I improved his machine! Four decimals! He uses the gauge to hang his HAT!']},
{id:'room-felix',by:'f',title:'The box: Revision 12',media:[['r_box','Safe. Tested. By me']],now:[
 'The SAFEST box in the world! Revision TWELVE! The eleven before it were ALSO the safest!',
 'Swipe to turn it. Tap a side to come close. Everything is open to you from the start, because NOTHING will help you!',
 '**Weigh things.** My scale is never wrong. My notes about my scale are sometimes wrong. Trade what I hold for something of the same weight and the key is yours.',
 '**Wire it, send it, turn it.** The teleporter works perfectly! It turns things around! That is a FEATURE of the key!',
 '**The safe** wants what is really in the box. Read ALL of the paper. Both sides!',
 '**It is not over when it is open.** Four drawings, four machines, one gear nobody is supposed to miss. Then turn the crank and look at what it draws. I called it a fault. I wrote that DOWN.',
 'Wrong answers cost nothing. Three wins, 200 XP in all.'],butt:['o','It opened for me once. I leaned on~']},
{id:'room-quirk',by:'q',title:'My computer',media:[['r_crowd','Level 1: one of these is me'],['r_matrix','Level 2: my room, taken apart']],now:[
 'I built a security system so clever that ~~nobody~~ not even I can get in. The answer is always on the screen before you know what you are looking for.',
 '**1. Find me.** Twelve false Quirks in one camp, each with one mistake. Tap one, look closely, tap the mistake. When all twelve are gone, ~~panic~~ look at the glass.',
 '**2. My room in signs.** Slide the lens over them. Four kinds are mine and turn warm. Take the other eight away and a thing from my room is left standing there. Then push three layers together until they are one picture.',
 '**3. Prove you are me.** Five questions about our cabins. Nobody has to guess: go and count. The last one needs a drawing of Felix’s, ~~which I borrowed~~ which he left lying around.',
 'There is no clock. Every mistake fills a bar, and a full bar sets off something I once asked for myself. What you have solved stays solved.',
 'At the end it asks for the password again. ~~It is~~ I am not telling.'],butt:['f','I guessed it on the FIRST TRY! It locked me out for being TOO OBVIOUS!']},
{id:'room-star',by:'f',title:'The plate under the map',media:[['r_star','Three discs, one lever']],now:[
 'It holds NOTHING! It has always been there! Do not touch it!',
 'All right. Each of us has one disc for it, at the very end of his own room. A gear with a broken tooth. That one is mine. And the tooth was like that when I GOT it!',
 'q:Mine is glass, with a crack. It can go in backward. ~~I found that out by accident.~~',
 'o:Mine is a saucer. It has a stain on it. I said so alrea~',
 '**Turn all three, then pull the lever.** Light comes through where every disc has a hole. A mess of dots: try again, it is free! There are 3,456 ways to set it and exactly ONE is right!',
 'The papers from our rooms hang right below it. Each of us knew a third of it, and none of us told the others. We are PROFESSIONALS.',
 'It pays 100 XP to each of us. And then somebody knocks. From the INSIDE.'],butt:['q','I am not opening that. ~~You open it.~~']},
{id:'file',by:'q',title:'Your file',media:[['r_file','We keep one on everybody']],now:[
 'We keep a file on whoever holds the phone. ~~We have never looked up.~~ We don’t know what you look like. Hence the photo.',
 'It is behind the badge on the front page, under “You, so far”.',
 'Games won, Gulps full, comic panels, your favorite of us. ~~It is me.~~ The souvenirs we carried off, and which of our locked things you opened.',
 'At the bottom each of us writes what he thinks of you. It changes as you get better with him.'],butt:['o','I wrote “somebody is standing here”. It was a good day for observati~']}];

const PLACES=[
{id:'school',by:'o',title:'Training',media:[['s_school','Seven subjects'],['s_drill','Everything in its usual place'],['s_crew','The Crew'],['s_done','Done']],now:[
 'Everybody starts here. I teach the easy part, Quirk the middle, Felix the part with the helmet.',
 '**63 drills in seven subjects.** Each one teaches one thing. That is enough for one thing.',
 '**WATCH:** it plays by itself. **HELP:** a ring shows what to push. **SOLO:** your turn. Failing costs nothing. I have fai~',
 '10 XP a drill, 40 for the exam, a badge for every subject. All of them, and there is a diploma, and golden guns.',
 'f:THE RANGE in the Gun Lab! Nothing counts there! SHOOT EVERYTHING!']},
{id:'plate',by:'o',title:'Clean Plate',media:[],wait:'On the Training page. Bring a napkin.',now:[
 'Clear the whole board before the time runs out. No new rows.','There are too many Motes on purpose. Put the spare ones in one lane, then throw the bait.','75 seconds on Easy, 60 on the others. 10, 15 and 25 XP the first ti~']},
{id:'endless',by:'f',title:'The endless wave',media:[['endless','Things fall between waves']],now:[
 'A TOUR of every place you’ve reached! Three waves and a challenge in each, then ON to the next one! After the last it starts again on Medium. Then on HARD!',
 '**The challenge:** 75 seconds. Free creatures from roots, burst swelling Gulps, bounce Motes off plates, burst Gulps during a song, blow up Wick, blow up CLANK!',
 'In time: TWO prizes. Too late: nothing, and on you go.',
 '**Between waves something falls.** Walk under it! A stopwatch, a snack cloud, a rainbow crystal, a spare battery for the radio.',
 'Mooch isn’t allowed in here. The Hall of Fame keeps your best wave.'],butt:['o','Endless. Who comes up with these thi~']},
{id:'hollow',by:'q',title:'The Hollow',media:[['p_hollow','Night, roots and Nibs'],['cover2','The Nib’s comic']],now:[
 'Where the creatures live. It is night, and we ~~broke in~~ came to visit. Every Gulp you burst brings the morning closer.',
 'The Nib is the star. You learn the trick shot off its back here.','Roots hold some of them tight.','The tube holds 24, 47 or 108.','**Hard:** three Nibs turn their backs at once.'],butt:['f','They dance when your time runs out! That’s not applause!']},
{id:'bog',by:'o',title:'The Bog',media:[['p_bog','Warm and quiet'],['cover3','The Gulp’s comic']],now:[
 'Warm. Quiet. Smells a bit. The Gulp is the star.','You learn about poison and the cork here.','The sick crystals make the Gulps beside them swell. Two bursts beside one, or a bolt from Felix.','The tube holds 22, 63 or 112.','**Hard:** two Gulps swell at once. Pick o~'],butt:['q','He wanted to ~~retire~~ move there.']},
{id:'crash',by:'f',title:'The Crash',media:[['p_crash','Mostly downward'],['cover4','Swivel’s comic']],now:[
 'MY ROCKET! It landed! Mostly DOWNWARD! Swivel is the star.','**Hull plates** hang in front of some lanes. No shot gets past them. So BOUNCE a Mote off one into the lane you want! Burst somebody beside a plate and it falls off.','One plate on Easy, two on Medium, THREE on Hard. New ones come!','The tube holds 30, 64 or 100.','**Hard:** two Swivels, and Gulps that swell in 7 seconds!'],butt:['q','He calls it a landing. The ground calls it ~~an accident~~ Tuesday.']},
{id:'caves',by:'q',title:'Whispering Caves',media:[['p_caves','Dark, until Echo sings'],['cover5','Echo’s comic']],now:[
 'It is dark. I am ~~not~~ fine. My lantern only reaches the front one in each lane. Two fingers spread it wider, and eat the battery faster.','Echo is the star. Her song lights up everything and repeats your next feeding.','Black crystals eat the light around them. Two songs, and they crack.','The tube holds 45, 84 or 132. That is the most anywhere.','**Hard:** shorter songs.'],butt:['o','Dark. Finally somebody thought of m~']},
{id:'shore',by:'f',title:'Fuse Beach',media:[['p_shore','Paper lanterns and Wick'],['cover6','Wick’s comic: Don’t Move Wick!']],now:[
 'WICK! LIVES! HERE! On Easy he comes alone at first. Then there are TWO, and one sets off the other!','Bottles in the sand, with somebody IN them. Two pops beside one, or Otto’s corkscrew.','A string of paper lanterns is the clock.','The tube holds 33, 66 or 118.'],butt:['o','I came for the beach. I am still picking glass out of my sli~']},
{id:'rust',by:'f',title:'Rust Beach',media:[['rust','Magnets pull the shots over'],['cover7','Clank’s comic']],now:[
 'FREE METAL! Two wrecked ships, and Clank lives between them!','**The magnets** pull every shot that flies past into their OWN lane. Aim one lane beside where you want it. It’s like cheating, but with PHYSICS!','They pull Clank over too. Put him next to somebody who’s about to burst… KLONK!','Electric posts are the clock. The tube holds 30, 86 or 128.'],butt:['q','They also pull ~~my belt~~ ~~my trousers~~ nothing. Nothing happened.']},
{id:'stars',by:'o',title:'The Observatory',media:[['stars','Somebody is home']],now:[
 'The last place. A big old telescope, a hole in the roof, and stars. Very peaceful. Then the slurping starts.','q:**Mooch lives here.** He IS the obstacle. He comes up to three times, and he goes straight for the tube. Keep a Mote for his snout. ~~Keep nine.~~','f:Stars on a rope are the clock! When one goes out, it goes out with a SPARK!','The tube holds 38, 88 or 118, and that is before he has had dinner.','A good place to lie do~'],butt:['f','We ALL get a souvenir from here! Mine has TEETH!']},
{id:'finals',by:'o',title:'The seven final exams',media:[['final','The Hollow’s exam, solved'],['s_final','The fourth button']],now:[
 'Easy is mine, Medium is Quirk’s, Hard is Felix’s. The fourth one needs all three of us. Awkw~',
 'One board. A few shots. **No clock.** Take your time. I do. Only the Hollow has three rounds: a small puzzle, 45 seconds of chaos, then the big o~',
 'Everybody’s special from that place works **once** and costs nothing. Call the others as often as you like.',
 'q:A computer tried every possible way. All seven can be solved. Not one of them without me. ~~Or the other two.~~',
 'f:Out of shots? The board starts OVER! Nobody loses! After two tries we start YELLING the answers! One at a time!',
 'q:Every skill path you finish is one spare shot. Three at most.',
 'Rust Beach has exactly one solution. The Crash has four. The last one is Mooch: three Motes up his nose, one from each of us.',
 'It pays 60 XP and the souvenir in gold. Pass all seven and somebody moves in on the first page. Nobody asked h~'],butt:['f','I wanted a FUSE on the exam paper! They said NO!']},
{id:'tiers',by:'f',title:'Easy, Medium, Hard',media:[],wait:'Otto explains Easy. Quirk explains Medium. Felix explains Hard, from a distance.',now:[
 'o:**Easy.** You learn the trick. Take your time. A normal player wins about 95 of 100. I won 95 of 95, and then I had lun~',
 'q:**Medium.** You use the trick. About 60 of 100. ~~I am above average.~~ I am an average.',
 'f:**HARD!** You MASTER it! About 15 of 100! No crystals at the start, no hints until you mess up, and the gun OVERHEATS if you shoot too fast without bursting anybody!',
 'Winning Medium opens the next place. Every one pays a medal: bronze, silver, GOLD!',
 'Those numbers come from computer players. They don’t sweat.']}];

const REST=[
{id:'arms',by:'q',title:'Our guns, taken apart',media:[['weapons','All three weapons'],['switch','They change shape'],['apart','They come apart']],now:['I fake, Felix moves, Otto resets. ~~We rehearsed that.~~','You can take them apart in the Gun Lab. Putting them back together is ~~harder~~ automatic.']},
{id:'moves',by:'f',title:'The trick films',media:[['newmoves','The films the tricks use']],now:['A sneeze! A big bite! A cork that POPS! My teleporter! Otto’s bubble!','Watch them slowly. There’s SO MUCH in there!']},
{id:'ammo',by:'q',title:'How every shot looks',media:[],wait:'Watch the crystal in the gun the next time you play.',now:['**Load:** it jumps in and clicks. **Ready:** the gun glows in its color. **Fire:** it kicks. **Spent:** the empty one pops out and bounces.','**Nothing hit:** it slides back. Nothing lost. ~~I lost one.~~','**Empty:** a dry click, and one of us shakes the gun. That does not help. We know.']},
{id:'drops',by:'o',title:'What falls down',media:[['catch','Walk under it']],now:['Chains bring crystals. Two bursts: half of one. Three or four: one. Five or six: two. Seven or more: three. Always the one you have least of.','It falls slowly. Walk under it. That is the exercise for tod~','Missed it? It lies on the bench for a few seconds.']},
{id:'home',by:'q',title:'The front door and the music',media:[['home','Touch us and we react']],now:['A cartoon, then a song, then the three of us and a very smug Mote. ~~Don’t~~ Do touch us.','Play, Training, Gun Lab, Field Guide. The badge at the top is Settings. The crate holds **Pile-up!**, and it opens when all seven exams are passed.','A note of Felix’s, a napkin of Otto’s and a hologram of mine lead to the skills, the scores and the guns.',
 'Pass all seven exams and Mooch moves in here. ~~I voted no.~~ It was two against one.','Every place has its own song. The last two are slowed down until they sounded ~~broken~~ lonely.']},
{id:'book',by:'f',title:'The comic books',media:[['book','The pages bend as you turn them']],now:['SEVEN comics you can PLAY! Every panel is a small puzzle. Solve it and the panel gets its colors back!','Mote is a Sunday strip, Nib a manga, Gulp a superhero, Swivel a beach adventure, Echo a horror comic, Wick a warning, and Clank an instruction manual nobody READ!','Win a whole page and its cover wakes up. It ends with everybody at dinner.'],butt:['o','I am in the manga. I am the one lying do~']}];
