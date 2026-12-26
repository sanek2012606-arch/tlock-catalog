// Готовые двери. Размеры из описания справочные, у готовой модели одна цена.
window.MDPEntryFactory=function(data){
  'use strict';
  const categories=[{id:'home',name:'Двери в дом'},{id:'flat',name:'Двери в квартиру'}];
  const products=data.map((p,i)=>({
    id:'entrance-door-'+p.category+'-'+(i+1),categories:[p.category],name:p.title,
    price:Number(p.price)>0?Number(p.price):null,description:p.description,
    image:p.image,image2:p.image2||''
  }));
  function build(id){
    const p=products.find(x=>x.id===id);
    const description=(p.description||'').replace(/внутрянняя/ig,'внутренняя').replace(/рамер/ig,'размер');
    const specs=description.split(';').map(s=>s.trim()).filter(Boolean).map(s=>{
      const i=s.indexOf(':');
      if(i<0)return ['',s];
      const k=s.slice(0,i).trim();
      return [k[0].toUpperCase()+k.slice(1),s.slice(i+1).trim()];
    });
    const dimensions=description.match(/\b\d{3,4}\s*(?:\/|,)\s*\d{3,4}\s*[*xх×]\s*\d{4}(?:\s*мм)?(?=\s|[;,.]|$)|\b\d{3,4}\s*[*xх×]\s*\d{4}(?:\s*мм)?(?=\s|[;,.]|$)/gi)||[];
    return {image:p.image,image2:p.image2,outside:p.name,inside:'',price:p.price,pending:!p.price,
      fields:[],specs,size:[...new Set(dimensions.map(s=>s.replace(/\s+/g,' ').trim()))].join('; '),
      options:{'Раздел':p.categories[0]==='home'?'Двери в дом · терморазрыв':'Двери в квартиру','Характеристики и комплектация':description},
      note:'Размер, наличие и сторону открывания подтвердит менеджер.'};
  }
  return {categories,products,build};
};
