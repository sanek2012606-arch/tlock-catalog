'use strict';
(()=>{
  const root=document.getElementById('mdp-legal-page');
  const menu=root?.querySelector('.ml-menu');
  const print=root?.querySelector('.ml-print');
  if(!menu||!print||root.dataset.localReady)return;
  root.dataset.localReady='1';
  const wide=matchMedia('(min-width:961px)');
  const sync=()=>menu.open=wide.matches;
  sync();
  if(wide.addEventListener)wide.addEventListener('change',sync);
  else wide.addListener(sync);
  print.addEventListener('click',()=>window.print());
  print.hidden=false;
})();
