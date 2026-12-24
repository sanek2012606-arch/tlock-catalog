({slug,all})=>{
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const norm=v=>v.replace(/[·|\s]+/g,' ').trim().toLowerCase();
const target='https://magazin-dveri-i-pola.ru/'+slug;
const params={albero:'aldoor',vfd:'vfdoor',utdoors:'utdoor',laminat:'floor',linoleum:'floor'};
const deep=params[slug]||'item';
const selectors='article button[title="Написать"]';
const seen=new Set(), errors=[], sections=[];
const categories=['vhodnye-dveri','vh-utdoors','cmdoors','vandraft'].includes(slug)?$$('button[data-category]'):[null];
let total=0, maxlen=0, drafts=0;
for(const category of categories){
 if(category)category.click();
 const pager=$('select[id$="-page"]');
 let opts=[...pager.options].map(x=>x.value);
 if(!all)opts=opts.filter((_,i)=>i<2||i===opts.length-1);
 sections.push({name:category?.dataset?.category||'all',pages:opts.length});
 for(const page of opts){
  pager.value=page;pager.dispatchEvent(new Event('change'));
  const buttons=$$(selectors);
  if(pager.value!==page||!buttons.length||buttons.length!==$$('article button[class$="-tile"]').length) errors.push({fail:'page '+page});
  for(const chat of buttons){
   const el=chat.closest('article'),tile=el.querySelector('button[class$="-tile"]'),id=el.dataset.key||tile.dataset.id;
   const check=(yes,fail,details='')=>{if(!yes)errors.push({id,page,fail,details})}
   const d0=location.href;
   check(Boolean(id),'id');
   total++;seen.add(id);
   const name=chat.getAttribute('aria-label').replace(/^Написать (?:о модели |· )/,'');
   const utvf=slug==='utdoors'||slug==='vfd';
   const expect=utvf?[tile.querySelector('[class$="-name"]').textContent,tile.querySelector('[class$="-tone"]').textContent].join(' · '):name;
   chat.click();
   const open=$$('dialog[open]');
   check(open.length===1&&open[0]?.id.endsWith('-contact'),'dialog',open.map(x=>x.id));
   if(open.length!==1||!open[0]?.id.endsWith('-contact'))throw new Error(JSON.stringify(errors.at(-1)));
   const d=open[0],txt=d.querySelector('textarea').value;
   const links=[...d.querySelectorAll('a')].map(a=>a.href);
   check(links.includes('https://vk.ru/van.aleksandr'),'vk',links[2]);
   check(links.includes('https://max.ru/u/f9LHodD0cOJnULMDpP8cQ94MxKoKKh0OWurhBWiEcGwXCg6Bmn4XB3pjXRQ'),'max',links[1]);
   check(links.includes('tel:+79168371959'),'tel',links[3]);
   const tg=links.find(x=>x.startsWith('https://t.me/Van_Aleksandr_Z?'));
   check(Boolean(tg),'tg',links[0]);
   maxlen=Math.max(maxlen,tg?.length||0);
   const draft=tg?new URL(tg).searchParams.get('text'):'';
   check(draft===txt,'draft');
   if(draft===txt)drafts++;
   const url=txt.match(/https:\/\/magazin-dveri-i-pola\.ru\/\S+/);
   check(Boolean(url)&&url[0].startsWith(target+'?')&&new URL(url[0]).searchParams.get(deep)===id,'deep link',url?.[0]);
   if(category&&url)check(new URL(url[0]).searchParams.get('section')===category.dataset.category,'category',url[0]);
   check(norm(txt).includes(norm(expect)),'name',{expect,txt});
   if(slug==='furnitura')check(txt.includes('Арт. '+id+'\n'),'article',txt);
   check(d.scrollWidth<=d.clientWidth&&d.offsetWidth<=innerWidth,'width');
   d.querySelector('[data-exit]').click();
   check(!$('dialog[open]')&&location.href===d0,'closed');
  }
 }
}
return {total,unique:seen.size,ids:[...seen],drafts,maxlen,sections,errors};
}
