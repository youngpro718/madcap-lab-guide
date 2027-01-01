// Shared by both guide layouts. Keep gameplay rules separate from proposed biology.
const fieldAtlas=(()=>{
 const root=new URL('.',document.currentScript.src).href;
 const plates={
 compare:['Comparative anatomy','Three creatures, drawn to relative scale','The Mote eats nothing. The Nib eats Motes. The Gulp eats Nibs. The cutaways show the team’s working theories.'],
 mote:['Otto · The Mote','Otto follows the golden dust','After a poof, the dust gathers into a Mote. Whether it remembers its previous form is still a mystery.'],
 nib:['Felix · Inside the Nib','Follow the full cheeks','One Mote fills both cheeks. With a Gulp directly behind the Nib, the Gulp eats the full Nib automatically. The Gulp bursts into dust. A Mote forms afterward. Without a Gulp, a second Mote bursts the Nib.'],
 gulp:['Quirk · Gulp!','Two hazards, two different causes','An unfed Gulp at the front falls asleep and can drop its lane. A Mote to the nose wakes it. Poison builds beside a hungry Nib. Move the Nib away before the poison spreads.'],
 poof:['The poof phenomenon','What happens between dust and Mote?','A and B stand for unknown substances. The equation is a hypothesis. The team has observed the feeding rules, but nobody has seen the dust assemble into a Mote.']
 };
 const refs={creatures:'compare',mote:'mote',nib:'nib',first:'nib',chains:'nib',gulp:'gulp',hungry:'gulp',asleep:'gulp',cycle:'poof'};
 function card(key){
 const [name,title,copy]=plates[key],wide=['compare','poof'].includes(key);
 return `<figure class="fa-card"><a href="${root}${key}.webp" target="_blank" rel="noopener" aria-label="Open full-size image of ${name}"><img width="${wide?1536:1024}" height="${wide?1024:1536}" src="${root}${key}.webp" alt="${name}. ${title}" loading="lazy"><span>Full size ↗</span></a><figcaption><b>${name}</b><p>${copy}</p></figcaption></figure>`
 }
 function shelf(trio=false){
 return `<section id="atlas" class="fa-shelf"><div class="fa-heading"><${trio?'h1':'h2'}>Field atlas</${trio?'h1':'h2'}><a href="${trio?'':'trio/'}#experiment">Try the feeding experiment →</a></div><div class="fa-wide">${card('compare')}${card('poof')}</div><div class="fa-three">${['mote','nib','gulp'].map(card).join('')}</div></section>`
 }
 function related(id){return Object.hasOwn(refs,id)?`<div class="fa-more">${card(refs[id])}<a href="#atlas">All five field studies →</a></div>`:''}
 return {shelf,related}
})();
