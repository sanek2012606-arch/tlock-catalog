// Optional comparison. The button loads no module until a customer expresses intent.
document.addEventListener('mdp:catalog',()=>{
 const grid=document.querySelector('[data-mdp-shell] :is(#al-grid,#ut-grid,#vf-grid,#fp-grid)');
 if(!grid||document.getElementById('mdp-side-by-side'))return;
 const button=document.createElement('button'),slot=document.createElement('div');
 button.id='mdp-side-by-side';button.type='button';
 button.setAttribute('aria-haspopup','dialog');
 button.textContent='Сравнить две модели';
 button.style.cssText='display:block;grid-column:1/-1;min-height:44px;padding:8px 18px;margin:6px 0 14px auto;background:#fffaf0;color:#422f1b;border:1px solid #b59765;border-radius:22px;font:600 14px Arial;cursor:pointer';
 slot.id='mdp-compare-notice';slot.hidden=true;slot.setAttribute('role','status');slot.dataset.mdpRecovery='';
 grid.before(button,slot);
 // Retry disables its own button. Keep the requested comparison as the focus target.
 slot.addEventListener('click',event=>{
   if(event.target.closest('button'))button.focus({preventScroll:true});
 },true);
 function sync(){button.hidden=grid.querySelectorAll('article').length<2;button.style.display=button.hidden?'none':'block'}
 sync();
 new MutationObserver(sync).observe(grid,{childList:true});
 button.onclick=()=>{
   if(window.MDPCompare)return window.MDPCompare();
   button.focus({preventScroll:true});
   MDP2.shared('compare',slot.id,MDP_COMPARE_SPEC,null,()=>window.MDPCompare,'Сравнение временно недоступно.');
 };
},{once:true});
