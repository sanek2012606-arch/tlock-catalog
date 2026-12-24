// node --test tests/interior-options.test.cjs
'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const env={window:{}};
const read=file=>fs.readFileSync(path.join(__dirname,'../catalogs',file),'utf8');
vm.runInNewContext(read('interior-shared/options.js'),env);
const {index}=env.window.MDPInteriorOptions;
for(const brand of ['albero','utdoors']){
  vm.runInNewContext(read(brand+'/calculator.js'),env);
  const data=JSON.parse(read(brand+'/products.json')),al=brand==='albero';
  const key=al?'key':'id';
  const calc=al?env.window.AlberoCalc:env.window.UTCalc;
  const graph=index(data,brand);
  const {byId,options,similar}=graph;
  const variants=[...byId.values()];
  test(brand+' · каждый вариант имеет отдельный артикул, фото и достижим из своей группы',()=>{
    assert.ok(data.length>0);
    assert.equal(byId.size,data.length);
    assert.equal(new Set(variants.map(x=>x.sku)).size,data.length);
    assert.throws(()=>index([...data,data[0]],brand));
    for(const p of data){
      const id=p[key],x=byId.get(id);
      assert.equal(x.image,p.i,id);
      assert.equal(x.price,p.p,id);
      assert.equal(x.sku,(al?'ALB-':'UTD-')+id.toUpperCase());
      const {colors,designs}=options(id);
      const family=variants.filter(v=>v.group===x.group);
      assert.equal(colors.length,new Set(family.map(v=>v.color)).size);
      assert.equal(designs.length,new Set(designs.map(v=>v.design)).size);
      assert.ok(colors.some(v=>v.id===id)&&designs.some(v=>v.id===id));
      const reachable=new Set();
      for(const color of colors){
        assert.equal(byId.get(color.id).group,x.group,id);
        const list=options(color.id).designs;
        if(list.some(y=>y.design===x.design))assert.equal(color.design,x.design,id);
        for(const option of list){
          const target=byId.get(option.id);
          assert.equal(target.group,x.group,id);
          assert.equal(target.color,color.color,id);
          reachable.add(target.id);
        }
      }
      assert.deepEqual([...reachable].sort(),family.map(v=>v.id).sort());
      const hits=similar(id);
      assert.ok(hits.every(v=>v.group!==x.group&&v.series===x.series&&v.id!==id),id);
      assert.equal(new Set(hits.map(v=>v.group)).size,hits.length);
      assert.ok(hits.length<=3);
    }
  });
  test(brand+' · расчёт для каждого размера, артикул и цена в корзине, отказ при неизвестной цене',()=>{
    for(const p of data){
      const id=p[key],v=byId.get(id);
      const info=calc.info(p);
      for(const w of info.widths.length?info.widths:[null]){
        const door=al?{w,wall:100,sides:2}:{width:w,wall:100,sides:2};
        const result=calc.calculate(p,{doors:[door]});
        if(info.hidden||!p.p){
          assert.ok(!result.ok&&!result.cartItem&&result.total==null,id);
          continue;
        }
        assert.equal(result.ok,true,id);
        const row=result.cartItem;
        assert.equal(row.sku,v.sku);
        assert.equal(row.image,p.i);
        assert.equal(row.price,result.total);
        assert.equal(result.doors[0].leafPrice,al?info.prices[w]:p.p);
        assert.ok(row.price>0&&Number.isFinite(row.price));
        const two=calc.calculate(p,{doors:[door,door]});
        assert.ok(two.ok&&two.total>row.price&&two.cartItem.id!==row.id,id);
        assert.equal(two.cartItem.sku,v.sku);
      }
      const unsupported=calc.calculate(p,{doors:[{custom:true}]});
      assert.ok(!unsupported.ok&&!unsupported.cartItem,id);
    }
  });
  test(brand+' · раздельные серии и реальные сочетания цвета и остекления',()=>{
    const find=(series,model)=>variants.filter(v=>v.series===series&&v.model===model);
    const hidden=variants.filter(v=>v.series==='Скрытые двери');
    assert.equal(new Set(hidden.map(v=>v.group)).size,2);
    for(const x of hidden)assert.ok(options(x.id).designs.every(v=>v.model===x.model));
    if(al){
      const classic=find('Классика','Классика 2');
      const baguette=find('Классика в багете','Классика 2');
      assert.notEqual(classic[0].group,baguette[0].group);
      assert.ok(classic.some(x=>x.design==='Стекло · Прованс'));
      assert.ok(classic.some(x=>x.design==='Глухое'));
      assert.ok(baguette.every(x=>!x.design.includes('Прованс')));
      const sample=data.find(p=>p.key==='5386245a');
      assert.equal(calc.calculate(sample).total,32267.68);
    }else{
      const classic=find('Серия Классик ПП','Классик 241');
      const grey=classic.find(v=>v.color==='Серый'&&v.kind==='glass');
      assert.ok(grey);
      assert.equal(options(grey.id).designs.length,2);
      for(const color of options(grey.id).colors.filter(v=>v.color!=='Серый'))
        assert.deepEqual(Array.from(options(color.id).designs,v=>v.design),['Глухое']);
      assert.equal(calc.calculate(data[0]).total,19050);
      assert.ok(data.some(p=>p.p==null&&!p.hidden));
    }
  });
}
