const el = id => document.getElementById(id);
const names = ['Polite','Firm','Rude'];
const currentSmall = [[10,8,6],[20,16,12]];
const heavy = {
  live: [[100,50,100/3],[100,22,15],[100,22,15],[null,null,null]],
  new: [[100,50,33],[100,20,25],[100,10,20],[null,null,80]]
};
function compare(){
  const version=el('version').value, live=version==='live', item=el('catch').selectedIndex;
  const small=item>=4, scoop=item>=6, nib=item%2;
  el('level').disabled=!(live && small);
  let values, note;
  if (!small){
    values=heavy[version][item];
    note=item===3 ? (live?'No general double-heavy pull in this build. Otto’s Thermos is a separate ability.':'Rude only. Both strong Gulps must be stacked in the same lane.'):
      'Ordinary pulls, without Overload or Thermos. '+(item===2?'Felix’s Lightning also costs one Violet.':'The strong pull uses POWER.');
    if(item===1) note='Regular weakened Gulps. Sleeping Gulps can have an additional weight penalty.';
  } else if(live){
    values=currentSmall[nib].map(n=>n*[0.7,1,1.75][el('level').selectedIndex]);
    note=scoop?'Add one Lime. The second creature costs no extra battery.':'At zero battery, only Motes remain available.';
  } else if (scoop){
    values=nib?[null,null,null]:['1×','1.25×','1.5×'];
    note=nib?'Quirk’s redesigned Twin Scoop takes stacked Motes only.':'Quirk only. Multiply one Mote’s battery cost by the number shown and add one Lime. Base costs are still open.';
  } else {
    values=nib?['Low','Moderate','High']:['Very low','Low','Moderate'];
    note='Relative battery cost. Exact percentages are still open.';
  }
  el('readout').innerHTML=names.map((n,i)=>{
    const v=values[i], numeric=typeof v==='number';
    return '<div class="result"><img alt="" src="../img/p3'+i+'.png"><strong>'+n+'</strong><b>'+(numeric?Number(v.toFixed(1))+'%':v??'Unavailable')+'</b>'+(numeric?'<meter aria-label="'+n+' battery cost" min="0" max="100" value="'+v+'"></meter>':'')+'</div>';
  }).join('')+'<p>'+note+'</p>';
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
