export const seller = {
  name:'ИП Шалимов Александр Алексеевич',
  inn:'503406879600', ogrn:'326508100218236',
  phone:'+7 (916) 837-19-59', tel:'tel:+79168371959',
  email:'VanAleksandrr@yandex.ru', region:'Москва и Московская область',
  hours:'Ежедневно с 10:00 до 18:00 мск, кроме праздников'
};
export const docs = {
  seller:'Сведения о продавце',
  order:'Условия заказа и продажи',
  service:'Доставка, монтаж, возврат и гарантия',
  privacy:'Политика обработки персональных данных',
  consent:'Согласие на веб-аналитику'
};
const icons = {
  seller:'M3 9l2-6h14l2 6M3 9a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 6 0M5 12v9h14v-9M9 21v-6h6v6',
  order:'M7 5H4v16h16V5h-3M8 3h8v4H8zM8 12h8m-8 4h5',
  service:'M2 17V5h12v12H9m5-9h4l4 5v4h-1M4 17a2.5 2.5 0 1 0 5 0 2.5 2.5 0 1 0-5 0m12 0a2.5 2.5 0 1 0 5 0 2.5 2.5 0 1 0-5 0',
  privacy:'M12 2l8 3v6q0 7-8 11-8-4-8-11V5zM8.5 11.5l2.5 2.5 5-5',
  consent:'M3 3v18h18M8 16v-4m5 4V6m5 10V9',
  arrow:'M4 12h15m-6-6 6 6-6 6'
};
const icon = key => '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+icons[key]+'"/></svg>';
export function links(active){
  return Object.entries(docs).map(([key,title]) =>
    '<a href="/legal-'+key+'"'+(key===active?' aria-current="page"':'')+'>'+icon(key)+'<span>'+title+'</span>'+icon('arrow')+'</a>').join('');
}
export function details(){
  return '<strong>'+seller.name+'</strong><span>'+seller.region+'<br>'+seller.hours+'</span><div>ИНН '+seller.inn+'</div><div>ОГРНИП '+seller.ogrn+'</div><a href="'+seller.tel+'">'+seller.phone+'</a><a href="mailto:'+seller.email+'">'+seller.email+'</a>';
}
export function style(file){
  const sheet=document.createElement('link');
  sheet.rel='stylesheet';
  sheet.href=new URL(file,import.meta.url).href;
  return new Promise((ok,fail)=>{
    sheet.onload=ok;
    sheet.onerror=fail;
    document.head.append(sheet);
  });
}
export async function resource(file){
  const r=await fetch(new URL(file,import.meta.url),{credentials:'omit'});
  if(!r.ok) throw new Error('MDP '+file+' '+r.status);
  return r.text();
}
