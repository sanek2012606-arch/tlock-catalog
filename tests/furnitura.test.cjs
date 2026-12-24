// node --test tests/furnitura.test.cjs
'use strict';
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const test=require('node:test');
const assert=require('node:assert/strict');

const read=name=>fs.readFileSync(path.join(__dirname,'../catalogs/furnitura',name),'utf8');
const load=name=>JSON.parse(read(name+'.json'));
const src=read('catalog.js');
const {review,makeSimilar}=vm.runInNewContext(
  src.slice(src.indexOf('const reviewFields='),src.indexOf('const parts=names=>'))+
  '\n({review,makeSimilar})');
const meta=load('products-0'),specs=load('specs');
const texts=[0,1,2,3,4].map(i=>load('text-'+i));
const links={...load('links-0').rows,...load('links-1').rows};
const products=meta.rows.concat(load('products-1').rows).map(row=>{
  const p=Object.fromEntries(meta.columns.map((key,i)=>[key,row[i]]));
  const [[part,index]]=links[p.id];
  p.description=texts[part][index];
  p.specs=specs.rows[p.id].map(i=>Object.freeze(specs.dictionary[i]));
  p.slidingType=meta.slidingTypes[p.id];
  p.variants=meta.groups[p.group]||[];
  review(p);
  return p;
});
const find=id=>products.find(p=>p.id===id);
const field=(p,k)=>p.specs.filter(([name])=>name===k).map(([,value])=>value).join(';');
const pending='Уточнить у менеджера';

test('Технические листы TLock и чертежи. 7 размеров и 3 нагрузки',()=>{
  const sizes={44515:'120 × 27 × 33,5 мм',31035:'100 × 75 × 2,5 мм',31041:'125 × 75 × 2,5 мм',
    18821:'125 × 75 × 2,5 мм',18809:'100 × 75 × 2,5 мм',18815:'100 × 75 × 2,5 мм',32639:'100 × 75 × 2,5 мм'};
  for(const [id,size] of Object.entries(sizes)){
    assert.equal(field(find(id),'Размер'),size,id);
    assert.ok(!find(id).review,id);
  }
  for(const [id,load] of [['31041',40],['18167',30],['18097',40]]){
    assert.equal(field(find(id),'Вес двери'),load+' кг на 2 петли, '+(load===40?65:45)+' кг на 3 петли',id);
    assert.ok(!find(id).review,id);
  }
  assert.equal(field(find('31041'),'Модель'),'410/BL-5');
  assert.ok(!find('31041').variants.includes('31035'));
  assert.ok(!find('31035').variants.includes('31041'));
  assert.doesNotMatch(find('31041').description,/100x75|30 кг/);
});

test('Несогласованные значения заменены во всех карточках и не дублируются в описаниях',()=>{
  const ids='35449 60787 65775 60791 60789 60771 65771 60779 60777 60493 60497 60495 60501 60499 61109 61113 61111 61117 61115 60515 60521 60519 60525 60523 61119 61123 61121 61127 61125'.split(' ');
  for(const id of ids){
    assert.equal(field(find(id),'Гарантия'),pending,id);
    assert.doesNotMatch(find(id).description,/5 лет|1 год/iu,id);
  }
  for(const id of ['40389','40387','58159']){
    assert.equal(field(find(id),'Вес двери'),pending,id);
    assert.doesNotMatch(find(id).description,/\d+\s*кг/i,id);
  }
  const hinge=find('45463');
  assert.equal(field(hinge,'Размер'),pending);
  assert.doesNotMatch([hinge.name,hinge.model,hinge.description,field(hinge,'Модель')].join(' '),/102[хx×]|100[хx×]/);
  assert.equal(products.filter(p=>p.review).length,33);
});

test('Аналоги. Подтип, серия, покрытие, цвет, совместимость и жёсткие ограничения',()=>{
  const item=(id,change={},spec={})=>({id,categories:['handles'],subs:['handles_standard'],bundle:'',series:'JK',brand:'Ajax',color:'Чёрный',...change,
    specs:Object.entries({'Покрытие':'Гальваника','Вид':'Правая','Толщина двери':'35-45 мм','Межосевое расстояние':'70 мм','Материал':'Сталь',...spec})});
  const p=item('now');
  const rank=makeSimilar([p,item('opposite',{}, {'Вид':'Левая'}),item('wrongType',{subs:['handles_plate']}),
    item('wrongSpacing',{}, {'Межосевое расстояние':'96 мм'}),item('wrongDepth',{}, {'Толщина двери':'От 50 мм'}),
    item('wrongBundle',{bundle:'with'}),item('seriesDiff',{series:'JM'}),item('coatDiff',{}, {'Покрытие':'Лак'}),
    item('colorDiff',{color:'Хром'}),item('materialDiff',{}, {'Материал':'Латунь'}),
    item('all',{color:'Черный'},{'Покрытие':'Гальваническое покрытие'})]);
  assert.equal(rank(p,20).map(v=>v.id).join(' '),'all materialDiff colorDiff coatDiff seriesDiff');
  assert.equal(rank(p).length,3);
});

test('Все артикулы. Без повторов и смены подтипа',()=>{
  assert.equal(products.length,meta.order.all.length);
  assert.equal(new Set(products.map(p=>p.id)).size,products.length);
  const similar=makeSimilar(products);
  assert.ok(similar(find('60713')).length);
  assert.equal(similar(find('45463')).length,0);
  for(const p of products){
    const hits=similar(p);
    assert.ok(hits.length<=3);
    assert.equal(new Set([p.id,...hits.map(v=>v.id)]).size,hits.length+1,p.id);
    for(const v of hits){
      assert.equal(v.subs[0],p.subs[0],p.id);
      assert.equal(v.bundle,p.bundle,p.id);
      assert.notEqual(v.id,'45463');
    }
  }
});

test('Один каталог и одна категория раздвижной фурнитуры, без дублей и потерянных исполнений',()=>{
  const keys=meta.order.sliding_kits;
  assert.equal(meta.categories.sliding_kits,'Для раздвижных дверей');
  assert.equal(Object.keys(meta.categories).filter(k=>k.startsWith('sliding')).length,1);
  const knownTypes=new Set(meta.subcategories.sliding_kits.map(x=>x.key));
  for (const [section,ids] of Object.entries(meta.order)){
    const expected=products.filter(p=>section==='all'||p.categories.includes(section)).map(p=>p.id);
    assert.deepEqual([...ids].sort(),expected.sort(),section);
  }
  assert.equal(new Set(keys.map(id=>find(id).name)).size,keys.length);
  for(const id of keys){
    const p=find(id);
    assert.ok(p.photos.length&&p.photos.every(num=>/^\d+$/.test(num)),id);
    assert.ok(p.specs.length&&p.description&&links[id][2].startsWith('catalog/'),id);
    assert.notEqual(field(p,'Тип дверей'),'Для распашных дверей',id);
    assert.ok((p.slidingType?[p.slidingType]:p.subs).every(key=>knownTypes.has(key)),id);
    assert.ok(p.publicPrice===null||p.publicPrice>0,id);
    if(p.group>=0){
      assert.ok(p.variants.includes(id),id);
      assert.equal(new Set(p.variants).size,p.variants.length);
      assert.ok(p.variants.every(sibling=>keys.includes(sibling)&&find(sibling).group===p.group),id);
    }
  }
  for(const p of products.filter(p=>p.subs.some(s=>s.startsWith('handles_sliding'))))
    assert.ok(keys.includes(p.id),p.id);
  for(const id of ['46371','46373','35773','26667','26673','35753','35755','61887','61877']){
    assert.ok(keys.includes(id));
    assert.ok(meta.order.handles.includes(id)||meta.order.latches.includes(id));
  }
  for(const id of ['61789','60655','58045','58111','60653'])assert.ok(!keys.includes(id));
});

test('TLOCK · ограничения направляющих, состав наборов и рекомендации',()=>{
  const nearby=makeSimilar(products);
  const extra=id=>links[id][1].flatMap(([,ids])=>ids);
  for(const [id,sub,price] of [['38987','rollers',204594],['39603','upper',237016],['46703','lower',36034],['61001','upper',332046]]){
    const p=find(id);
    assert.ok(p.subs.includes('sliding_'+sub));
    assert.equal(Math.round(p.publicPrice*100),price);
  }
  for(const id of ['38987','38989','38993','34141','36073','38355','38357','49569','49571']){
    const p=find(id);
    assert.ok(p.subs.includes('sliding_stoppers'));
    assert.equal(field(p,'Стопоры'),'В комплекте');
  }
  assert.equal(field(find('38987'),'Направляющие в комплекте'),'Нет');
  assert.equal(field(find('46703'),'Длина'),'1 000 мм');
  assert.equal(field(find('61001'),'Цвет'),'Черный');
  for(const id of ['60997','61001','61005','61009']){
    const p=find(id);
    assert.equal(field(p,'Совместимость'),'Только SET1');
    assert.match(p.description,/39603|40147/);
    assert.deepEqual(extra(id),['38987']);
    assert.ok(extra('38987').includes(id));
    assert.ok(!extra('38989').includes(id)&&!extra('38993').includes(id));
    assert.ok(nearby(p).every(v=>field(v,'Совместимость')==='Только SET1'));
    assert.ok(!nearby(find('39603'),30).some(v=>v.id===id));
  }
  for(const id of ['38987','38989','38993'])assert.ok(extra(id).includes('39603'));
  for(const id of meta.order.sliding_kits){
    const ids=extra(id);
    assert.ok(!ids.includes(id)&&new Set(ids).size===ids.length);
    assert.ok(ids.every(sibling=>find(sibling)),id);
  }
});

test('Фурнитура · целые штуки и расчёт в копейках, включая отсутствие подтверждённой цены',()=>{
  const dom=new Map();
  const el=key=>{
    if(!dom.has(key))dom.set(key,{setAttribute(){}});
    return dom.get(key);
  };
  const ctx={qty:el('quantity'),$:el,all:()=>[el('buy')]};
  const calc=vm.runInNewContext(src.slice(src.indexOf('const money='),src.indexOf('const byID='))+
    src.slice(src.indexOf('function calculate(){'),src.indexOf('qty.oninput=calculate'))+';calculate',ctx);
  for(const p of products){
    const cents=p.publicPrice>0?Math.round(p.publicPrice*100):null;
    ctx.current={cents};
    for(const n of [1,3,11]){
      ctx.qty.value=String(n);
      const q=calc();
      assert.equal(q.n,n);
      assert.equal(el('buy').disabled,false);
      if(!cents)assert.equal(q.total,'По запросу');
      else assert.equal(Math.round(Number(q.total.replace(/[\s₽]/g,'').replace(',','.'))*100),cents*n,p.id);
    }
  }
  for(const n of ['0','-1','1.5','2,5','1e3','100000001','']){
    ctx.qty.value=n;
    assert.equal(calc(),null);
    assert.equal(el('buy').disabled,true);
  }
});
