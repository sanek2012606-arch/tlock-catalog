// Called from the isolated store test. No network activity is required.
() => {
 const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)];
 const check=(v,why)=>{if(!v)throw Error(why)};
 const groups=new Map(), visited=new Set(), url=location.href;
 const split=p=>p.fullName.split(/\s*\|\s*/);
 const active=()=>$('#vf-options [data-pick=design][aria-pressed=true]').dataset.variant;
 const choose=(key,value)=>{
  const el=all('#vf-options [data-pick='+key+']').find(x=>x.textContent===value||x.dataset.variant===value);
  check(el,'Missing '+key+' '+value);
  if(el.getAttribute('aria-pressed')!=='true')el.click();
 };
 for(const p of INTERIOR_DOORS_PRODUCTS){
  const key=[p.covering,p.series,split(p)[0]].join('|');
  if(!groups.has(key))groups.set(key,[]);
  groups.get(key).push(p)
 }
 for(const rows of groups.values()){
  $('#vf-search').value=rows[0].priceBySize[0].code;
  $('#vf-search').dispatchEvent(new Event('input'));
  check(all('.vf6-tile').length===1&&$('.vf6-tile').dataset.id===rows[0].id,'SKU search');
  $('.vf6-tile').click();
  const colors=new Set(rows.map(p=>split(p)[1]));
  for(const p of rows){
   const [model,color]=split(p), id=p.id;
   const buttons=all('#vf-options [data-pick=color]');
   check(buttons.length===colors.size&&buttons.every(x=>colors.has(x.textContent)),id+' colors');
   choose('color',color);
   const ids=rows.filter(q=>split(q)[1]===color).map(x=>x.id);
   const designs=all('#vf-options [data-pick=design]');
   check(designs.length===ids.length&&designs.every(d=>ids.includes(d.dataset.variant)),id+' designs');
   choose('design',id);
   check(active()===id&&$('#vf-modal').open&&url===location.href,id+' switch');
   check($('#vf-like').dataset.id===id&&$('#vf-modal-name').textContent===model,id+' favorite');
   check($('#vf-modal-img').getAttribute('src')===p.image&&$('.vf-peek img').getAttribute('src')===p.image,id+' photos');
   check($('#vf-modal-desc').textContent===(p.description||''),id+' description');
   check($('#vf-options [aria-pressed=true] img').src===p.swatch,id+' sample');
   const field=$('[data-field=sizeIndex]');
   check(field.options.length===p.priceBySize.length,id+' size count');
   const s=p.priceBySize[field.value];
   check($('#vf-code').textContent.includes(s.code),id+' article');
   const numeric=str=>Number(str.replace(/\D/g,''))||null;
   check(numeric($('.vf6-cost b').textContent)===(s.price||s.estimate||null),id+' price');
   check($('#vf-options').scrollWidth<=$('#vf-options').clientWidth+1&&$('#vf-modal').scrollWidth<=$('#vf-modal').clientWidth+1,id+' overflow');
   visited.add(id)
  }
  $('#vf-modal [data-exit]').click()
 }
 $('.vf6-reset').click();
 check(visited.size===326&&groups.size===48,'All families');
 return visited.size;
}
