/* EGGER. Пачки обеих сторон и подложка передаются в MDPCart отдельными позициями. */
(() => {
  'use strict';
  const money = n => Number.isFinite(n) ? n.toLocaleString('ru-RU', {
    minimumFractionDigits: Number.isInteger(n) ? 0 : 2, maximumFractionDigits: 2
  }) + ' ₽' : 'По запросу';
  const decimal = n => n.toLocaleString('ru-RU', {useGrouping:false,maximumFractionDigits:8});
  const m2 = n => decimal(n) + ' м²';
  const collection = p => p.collections?.length ? p.collections.join(' / ') : p.collection;
  const name = p => p.name.replace(/\s*\(выведен$/i,'');
  const fail = (field,error) => ({ok:false,field,error,total:null,lines:[],summary:'',warning:''});

  // Считаем площади целыми долями м². Так точное попадание в пачку не добавляет ещё одну.
  function units(value,digits) {
    const raw=String(value ?? '').trim().replace(',','.');
    if (!/^(?:\d+\.?\d*|\.\d+)$/.test(raw)) return NaN;
    const [whole,part='']=raw.split('.');
    if (/[1-9]/.test(part.slice(digits))) return NaN;
    const n=Number(whole + part.slice(0,digits).padEnd(digits,'0'));
    return Number.isSafeInteger(n) ? n : NaN;
  }
  const paired = p => /[A-Z0-9]+F4C[LR]$/.test(p?.id || '');
  function partner(p,products) {
    if (!paired(p) || !Array.isArray(products)) return null;
    const id=p.id.slice(0,-1)+(p.id.endsWith('L')?'R':'L');
    return products.find(q => q.id===id && q.class===p.class && q.thickness===p.thickness) || null;
  }

  function calculate(p,input={},products=[],underlays=[]) {
    if (!p?.key || !p.id || !p.name) return fail('product','Выберите ламинат.');
    const other=partner(p,products);
    if (paired(p) && !other) return fail('product','Уточните наличие второй стороны для укладки ёлочкой.');
    const room=units(input.area,6), percent=units(input.reserve ?? (other ? 0.07 : 0.05),2);
    if (!(room>0 && room<=10000*1e6)) return fail('area','Укажите площадь больше нуля и не более 10 000 м².');
    if (![0,5,7,10].includes(percent)) return fail('reserve','Выберите запас на подрезку.');
    const area=room/1e6, reserve=percent/100;
    const batch=other ? [p,other].sort((a,b)=>a.id.endsWith('L')?-1:1) : [p];
    const parts=batch.map(item=>({item,rate:units(item.price,2),size:units(item.pack,4)}));
    if (parts.some(x=>!(x.rate>0 && x.size>0))) return fail('product','Уточните цену и площадь упаковки.');
    const packageUnits=parts.reduce((s,x)=>s+x.size,0);
    const targetUnits=room*(100+percent);
    const packs=Math.ceil(targetUnits/(packageUnits*10000));
    const packCount=packs*parts.length, packArea=packageUnits/1e4;
    const target=targetUnits/1e8, coverage=packs*packageUnits/1e4;
    const leftover=(packs*packageUnits*100-room)/1e6;
    const lines=[], summary=[
      ['Ламинат EGGER',name(p),collection(p)].filter(Boolean).join(' · '),
      'Площадь помещения '+m2(area)+', запас '+percent+'%, требуется '+m2(target)+'.'
    ];
    let cents=0;
    for (const {item,rate,size} of parts) {
      // Не округляем цену пачки до умножения. Корзина округляет итог каждой строки до копейки.
      const exact=rate*size*packs;
      if (!Number.isSafeInteger(exact)) return fail('product','Проверьте цену и размеры пачки.');
      const subtotal=Math.floor((exact+5000)/10000);
      cents+=subtotal;
      const options={
        'Площадь помещения':m2(area),'Площадь с запасом':m2(target),'Запас на подрезку':percent+'%',
        'Артикул':item.id, 'Коллекция':collection(item),
        'Класс':item.class+' класс','Толщина':item.thickness+' мм',
        'Площадь одной пачки':m2(item.pack),'Цена за м²':money(item.price)
      };
      if (other) {
        options['Укладка ёлочкой']=batch.map(x=>x.id).join(' + ');
        options['Сторона']=item.id.slice(-2);
      }
      if (item.id==='EPL188') {
        options['Наличие']='Уточнить у менеджера';
        summary.push('Уточните наличие '+item.id+' у менеджера.');
      }
      lines.push({id:'egger:'+item.key,sku:item.id,title:'EGGER '+item.id+' — '+name(item),
        category:'Ламинат EGGER',image:item.preview || item.gallery?.[0] || '',price:rate*size/1e6,
        quantity:packs,quantityStep:1,unit:'пач.',pricePerM2:item.price,packArea:item.pack,options});
      summary.push(item.id+' · '+item.class+' класс, '+item.thickness+' мм · '+packs+' пач. по '+m2(item.pack)+' · '+money(subtotal/100));
    }
    const laminateTotal=cents/100;
    summary.push('Покрытие '+m2(coverage)+', остаток '+m2(leftover)+'.');
    let underlay=null;
    if (input.underlay!=null && input.underlay!=='') {
      const u=underlays.find(x=>x.id===input.underlay);
      const size=units(u?.packArea,4), rate=units(u?.price,2);
      if (!u || !(size>0 && rate>0)) return fail('underlay','Проверьте выбранную подложку.');
      // Подложка рассчитывается по чистой площади помещения, без запаса ламината.
      const qty=Math.ceil(room/(size*100)), subtotal=rate*qty;
      if (!Number.isSafeInteger(subtotal)) return fail('underlay','Уточните цену подложки.');
      const unit=u.unit==='рулон'?'рул.':u.unit==='пачка'?'пач.':'упак.';
      underlay={...u,packs:qty,coverage:qty*size/1e4,leftover:(qty*size*100-room)/1e6,total:subtotal/100};
      cents+=subtotal;
      lines.push({id:'egger-underlay:'+u.id,sku:u.id,title:'Подложка EGGER — '+u.name,category:'Подложка',
        price:u.price,quantity:qty,quantityStep:1,unit,packArea:u.packArea,
        options:{'Тип':u.type,'Площадь помещения':m2(area),'Площадь одной упаковки':m2(u.packArea),'Расчёт':u.packLabel}});
      summary.push('Ламинат '+money(laminateTotal)+'.','Подложка '+u.name+' · '+qty+' '+unit+' по '+m2(u.packArea)+' · '+money(underlay.total));
    }
    const total=cents/100;
    const warning=other?'Для укладки ёлочкой нужны обе стороны CL и CR в одинаковом количестве.':'';
    summary.push('Итого '+money(total));
    return {ok:true,field:'',error:'',warning,area,reserve,target,packs,packCount,packArea,coverage,leftover,
      partner:other,laminateTotal,underlay,total,summary:summary.join('\n'),lines};
  }
  window.MDPLaminateCalc=Object.freeze({partner,calculate,money});
})();
