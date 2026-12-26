'use strict';
for(const link of document.querySelectorAll('a[data-r3-print]')){
 if(link.dataset.bound) continue;
 link.dataset.bound='1';
 link.addEventListener('click',event=>{
  if(event.defaultPrevented||event.button!==0||event.altKey||event.metaKey||event.ctrlKey||event.shiftKey)return;
  const tpl=link.nextElementSibling;
  if(!tpl?.content)return;
  const page=window.open('','_blank');
  if(!page)return;
  event.preventDefault();
  try{
   page.opener=null;
   page.document.title='Лист замера';
   page.document.body.appendChild(tpl.content.cloneNode(true));
   page.focus();
   page.print();
  }catch{page.close();location.assign(link.href)}
 });
}
