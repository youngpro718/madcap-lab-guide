// Stable chapter IDs shared by the classic and Three Perspectives editions.
const notebookSections = {
  pull: ['suction','firm','rude','power','arms'],
  scoop: ['bell','twin','thermos'],
  charge: ['charged'],
  splitter: ['split','holo','lens'],
  crew: ['specials','abilities','slots','radio','crystal'],
  heat: ['overload','effects']
};
function notebookLink(id, prefix='') {
  const section = Object.keys(notebookSections).find(k=>notebookSections[k].includes(id));
  return section ? '<a href="'+prefix+'mechanics/index.html#'+section+'" style="display:inline-block;background:#112632;color:#fff;padding:10px 14px;font:bold 16px system-ui;margin:10px 0">Compare current &amp; approved rules →</a>' : '';
}
