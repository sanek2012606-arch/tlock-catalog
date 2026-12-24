'use strict';
// node --test tests/vfd-*.test.cjs
const assert=require('node:assert/strict');
const path=require('node:path');
const fs=require('node:fs');
const vm=require('node:vm');
const test=require('node:test');
const read=f=>fs.readFileSync(path.join(__dirname,'../catalogs/vfd',f),'utf8');
const env={window:{}};
vm.runInNewContext(read('calculator.js'),env);
const {info,calculate}=env.window.VFDCalc;
const source=read('catalog.js');
const check=vm.runInNewContext(source.slice(source.indexOf('const dealerPhoto='),source.indexOf('function render(root,'))+';checkCatalog');
const dataset=()=>JSON.parse(read('products.json'));
const products=check(dataset());
const onyx=products.filter(p=>p.fullName.split('|')[1].trim()==='Эмалекс графит');
const find=code=>onyx.find(p=>p.modelCode===code);
const er1=find('ER1 Onyx');
const quote=(p,mode,door)=>calculate(p,{mode,doors:[{wall:80,...door}]});

test('Загрузка зависит от целостности, а не количества строк',()=>{
 const sample=Object.fromEntries(Object.entries(dataset()).map(([k,[values,index]])=>[k,[[values[index?index[0]:0]]]]));
 assert.equal(check(sample).length,1);
 for(const id of [null,'','  ']){
  const broken=dataset();
  broken.id[0][0]=id;
  assert.throws(()=>check(broken));
 }
 const duplicate=dataset();
 duplicate.id[0][0]=duplicate.id[0][1];
 assert.throws(()=>check(duplicate));
 const truncated=dataset();
 truncated.id[0].pop();
 assert.throws(()=>check(truncated));
 const dupSize=dataset();
 dupSize.priceBySize[0][0][1].size=dupSize.priceBySize[0][0][0].size;
 assert.throws(()=>check(dupSize));
});

test('Onyx · реальные исполнения, размеры, погонаж и корзина',()=>{
 for(const [code,kind,unit,total] of [
  ['ER1 Onyx','Сатин графит',9590,14540],['ER2 Onyx','Глухое',9590,14540],
  ['Элегант 1 Флай Onyx','Сатинато графит',15225,20175]
 ]){
  const p=find(code);
  assert.ok(p,code);
  assert.equal(p.specifications['Стекло'],kind==='Глухое'?'Без стекла':kind);
  assert.ok(p.image.includes('onyx')&&!p.image.includes('steel'));
  assert.ok(p.accessories.every(x=>x.name.includes('Эмалекс графит')));
  assert.deepEqual(Array.from(p.accessories,x=>x.price),[900,540,705,930,1120]);
  const m=info(p);
  assert.equal(m.sizes[m.defaultSize].size,'800*2000');
  assert.equal(m.hasKit,true);
  for(const s of m.sizes){
   const regular=[600,700,800,900].includes(s.w)&&s.h===2000;
   for(const mode of ['kit','leaf']){
    const r=quote(p,mode,{sizeIndex:s.index});
    assert.equal(r.ok,regular,s.size);
    if(!regular){assert.equal(r.total,null);assert.equal(r.cartItem,null);continue}
    assert.equal(r.doors[0].leafPrice,unit);
    assert.equal(r.total,mode==='kit'?total:unit+900*3+540*5);
    assert.equal(r.cartItem.price,r.total);
    assert.equal(r.cartItem.pricePending,false);
    assert.equal(r.cartItem.image,p.image);
    assert.ok(r.cartItem.title.includes(p.fullName)&&r.summary.includes(p.fullName));
   }
  }
  for(const [wall,fee] of [[100,705],[180,705],[181,930],[230,930],[231,1120],[280,1120]]){
   assert.equal(quote(p,'kit',{wall}).total,total+3*fee);
  }
  for(const d of [{wall:281},{custom:true},{sizeIndex:-1}])assert.equal(quote(p,'kit',d).cartItem,null);
 }
});

test('ER1 · две створки только для складного комплекта, механизм уточняется',()=>{
 assert.equal(onyx.filter(p=>p.modelCode==='ER1 Onyx').length,1);
 const m=info(er1),half=m.sizes.find(s=>s.size==='400*2000');
 const r=quote(er1,'folding',{sizeIndex:half.index});
 assert.equal(r.leafCount,2);
 assert.equal(r.total,23230);
 assert.equal(r.doors[0].leafPrice,9140);
 assert.equal(r.cartItem.pricePending,true);
 assert.match(r.cartItem.title,/складная/);
 assert.match(r.summary,/механизм/);
 assert.equal(r.cartItem.image,er1.folding.image);
 assert.equal(quote(er1,'folding',{wall:100}).total,23230+3*705);
 assert.equal(quote(er1,'kit',{sizeIndex:half.index}).cartItem,null);
 assert.equal(quote(er1,'folding',{sizeIndex:m.defaultSize}).cartItem,null);
 assert.equal(quote(er1,'folding',{custom:true}).cartItem,null);
 assert.equal(quote(find('ER2 Onyx'),'folding',{}).cartItem,null);
});
