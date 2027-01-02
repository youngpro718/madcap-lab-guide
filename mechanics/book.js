const el = id => document.getElementById(id);
const names = ['Polite','Firm','Rude'];
// Bars out of ten, for Polite, Firm and Rude. Experiment.pullCost, prepared, clank, fee, rate and pairing in the game.
const nib = [.5,1,1], easy = .7, pairing = 1;
const heavy = [[10,5,3],[8,2,3],[5,1,2],[null,null,8],[10,2,2]];
const notes = ['A strong Gulp needs the big pull: slide up, or push POWER.','Firm and Rude lift him with a tap. Polite needs the big pull.','Felix’s Lightning stuns him for one Violet. Polite still needs the big pull.','Rude only. Both stand in the same lane, one right behind the other. Slide up past solid red.','Firm and Rude lift him with a tap. Polite needs the big pull.','Motes are free with every gun, even with an empty battery.','Easy takes less for a Nib. Medium and Hard cost the same.','One bar for the second Mote. No crystal.','One Nib plus one bar for the second. No crystal.'];
function compare(){
  const item=el('catch').selectedIndex, isNib=item===6||item===8;
  el('level').disabled=!isNib;
  const one=nib.map(n=>n*(el('level').selectedIndex?1:easy));
  const values=item<5?heavy[item]:item===5?[0,0,0]:item===6?one:item===7?[pairing,pairing,pairing]:one.map(n=>n+pairing);
  el('readout').innerHTML=names.map((n,i)=>{
    const v=values[i], t=v===null?'Unavailable':v===0?'Free':Number(v.toFixed(2))+(v===1?' bar':' bars');
    return '<div class="result"><img alt="" src="../img/p3'+i+'.png"><strong>'+n+'</strong><b>'+t+'</b>'+(v===null?'':'<meter aria-label="'+n+' battery cost" min="0" max="10" value="'+v+'"></meter>')+'</div>';
  }).join('')+'<p>'+notes[item]+'</p>';
}
document.querySelectorAll('select').forEach(s=>s.addEventListener('change',compare));
function discharge(){
  const n=Number(el('remaining').value);
  el('percent').value=n+'%';
  document.querySelector('.pair').style.setProperty('--level',n/100);
  el('reaction').textContent=n>75?'Two jumps possible. Look for a second chain.':n>50?'One jump to a Nib outside the chain.':n?'A small pulse when the target bursts.':'No arc. Fire two ordinary Motes.';
}
el('remaining').addEventListener('input',discharge);
compare();discharge();
