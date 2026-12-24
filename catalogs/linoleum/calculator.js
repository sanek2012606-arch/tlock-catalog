/* Сравнение отрезов линолеума для прямоугольной комнаты. Длины в сантиметрах. */
(() => {
  'use strict';
  const warning='Расчёт предварительный. Перед заказом проверьте размеры по замеру, направление и подгонку рисунка, положение стыков и запас на подрезку. Ниши и выступы учитываются отдельно.';
  const money = n => Number.isFinite(n) ? n.toLocaleString('ru-RU', {
    minimumFractionDigits:Number.isInteger(n) ? 0 : 2, maximumFractionDigits:2
  }) + ' ₽' : 'По запросу';
  const decimal = n => n.toLocaleString('ru-RU',{useGrouping:false,maximumFractionDigits:4});
  const m = n => decimal(n)+' м', m2 = n => decimal(n)+' м²';
  const fail=(field,error)=>({ok:false,field,error,total:null,lines:[],summary:'',variants:[],best:null,selected:null,warning});

  function hundredths(value) {
    const raw=String(value ?? '').trim().replace(',','.');
    if (!/^(?:\d+\.?\d*|\.\d+)$/.test(raw)) return NaN;
    const [whole,part='']=raw.split('.');
    if (/[1-9]/.test(part.slice(2))) return NaN;
    const n=Number(whole + part.slice(0,2).padEnd(2,'0'));
    return Number.isSafeInteger(n) ? n : NaN;
  }

  function option(roll,span,cut,rate,layout) {
    const pieces=Math.ceil(span/roll);
    const linear=pieces*cut;
    const sqcm=linear*roll;
    const total=Math.floor((sqcm*rate+5000)/10000)/100;
    return {roll:roll/100,cut:cut/100,linear:linear/100,payable:sqcm/10000,
      pieces,joints:pieces-1,layout,total};
  }
  // При равной цене выбираем меньше стыков, затем меньшую площадь.
  function compare(a,b) { return a.total-b.total || a.joints-b.joints || a.payable-b.payable; }
  function calculate(p,input={}) {
    if (!p?.key || !p.name) return fail('product','Выберите линолеум.');
    const w=hundredths(input.width), l=hundredths(input.length), trim=hundredths(input.stock ?? 0.1);
    if (!(w>=50 && w<=3000)) return fail('width','Укажите ширину от 0,5 до 30 м с точностью до сантиметра.');
    if (!(l>=50 && l<=3000)) return fail('length','Укажите длину от 0,5 до 30 м с точностью до сантиметра.');
    if (!(trim>=0 && trim<=50)) return fail('stock','Укажите запас с каждой стороны от 0 до 0,5 м с точностью до сантиметра.');
    const widths=[...new Set((p.widths || []).map(hundredths).filter(x=>x>0))].sort((a,b)=>a-b);
    if (!widths.length) return fail('roll','Уточните доступную ширину рулона.');
    const rate=hundredths(p.price);
    if (!(rate>0)) return fail('product','Уточните цену за квадратный метр.');
    const span=w+2*trim, depth=l+2*trim;
    const variants=widths.map(roll=>{
      const along=option(roll,span,depth,rate,'Полотна вдоль длины');
      const across=option(roll,depth,span,rate,'Полотна вдоль ширины');
      return compare(along,across)<=0 ? along : across;
    });
    const best=variants.reduce((a,b)=>compare(a,b)<=0?a:b);
    const auto=input.roll==null || input.roll==='auto' || input.roll==='';
    const selected=auto?best:variants[widths.indexOf(hundredths(input.roll))];
    if (!selected) return fail('roll','Выберите доступную ширину рулона.');
    const width=w/100,length=l/100,stock=trim/100,area=w*l/10000;
    const {roll,pieces,joints,layout,cut,linear,payable,total}=selected;
    const size=decimal(width)+' × '+m(length);
    const options={
      'Размер помещения':size,'Площадь помещения':m2(area),'Запас с каждой стороны':m(stock),
      'Ширина рулона':m(roll),'Раскладка':layout,'Полотен':String(pieces),'Стыков':String(joints),
      'Длина каждого полотна':m(cut),'Погонных метров':m(linear),'Площадь к оплате':m2(payable)
    };
    const lines=[{id:p.key,sku:p.key,title:'Линолеум — '+p.name,category:'Линолеум',price:p.price,quantity:payable,
      quantityStep:0.0001,unit:'м²',image:p.gallery?.[0] || '',options}];
    const summary=[
      ['Линолеум',p.brand || p.category,p.name].filter(Boolean).join(' · '),
      'Комната '+size+' · '+m2(area)+', запас с каждой стороны '+m(stock)+'.',
      'Ширина рулона '+m(roll)+'. '+layout+'.',
      'Полотен '+pieces+' по '+m(cut)+', стыков '+joints+'. Всего '+m(linear)+' по длине рулона.',
      'К оплате '+m2(payable)+' × '+money(p.price)+'/м² = '+money(total),
      warning
    ].join('\n');
    return {ok:true,field:'',error:'',warning,width,length,stock,area,variants,best,selected,total,summary,lines};
  }
  window.MDPLinoleumCalc=Object.freeze({calculate,money});
})();
