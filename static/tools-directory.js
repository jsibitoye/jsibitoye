(function(){
  'use strict';
  const controls=document.querySelector('.td-controls');
  if(!controls)return;
  const search=document.getElementById('td-search'),category=document.getElementById('td-category');
  const cards=[...document.querySelectorAll('.td-entry')];
  for(const group of [...new Set(cards.map(card=>card.dataset.category))].sort()){
    const option=document.createElement('option');option.value=group;option.textContent=group;category.append(option);
  }
  function filter(){
    const terms=search.value.toLowerCase().trim().split(/\s+/).filter(Boolean);let count=0;
    for(const card of cards){
      const group=card.dataset.category;
      const text=(card.textContent+' '+group).toLowerCase();
      card.hidden=!(terms.every(term=>text.includes(term))&&(!category.value||category.value===group));
      if(!card.hidden)count++;
    }
    controls.querySelector('.td-count').textContent=count+' '+(count===1?'tool':'tools');
    document.querySelector('.td-empty').hidden=count!==0;
  }
  search.addEventListener('input',filter);category.addEventListener('change',filter);controls.hidden=false;filter();
})();
