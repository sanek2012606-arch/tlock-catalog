import {style,resource,links,docs,seller} from './common.js';

function anchor(id){
  const node=document.getElementById(id);
  if(!node||!node.classList.contains('ml-section'))return;
  node.focus({preventScroll:true});
  node.scrollIntoView({block:'start',behavior:'instant'});
}
function paragraph(value){
  const p=document.createElement('p');
  const chunks=value.split(/(VanAleksandrr@yandex\.ru|\+7 \(916\) 837-19-59)/g);
  for(const s of chunks){
    if(s===seller.phone||s===seller.email){
      const a=document.createElement('a');
      a.href=s===seller.phone?seller.tel:'mailto:'+seller.email;
      a.textContent=s;
      p.append(a);
    }else p.append(s);
  }
  return p;
}

async function setup(root){
  if(!root||root.dataset.ready)return;
  const key=root.dataset.doc;
  if(!Object.prototype.hasOwnProperty.call(docs,key))return;
  // T972 binds links once after DOMContentLoaded. Register the node before
  // loading JSON and styles, then move that same node with its native listener.
  let settings=null;
  if((key==='privacy'||key==='consent')&&document.querySelector('.t972,[data-record-type="972"]')){
    settings=document.createElement('a');
    settings.href='#opencookiebanner';
    settings.textContent='Изменить настройки cookie';
    root.append(settings);
  }
  root.setAttribute('aria-busy','true');
  try{
    const [json]=await Promise.all([resource(key+'.json'),style('document.css')]);
    const doc=JSON.parse(json);
    if(!doc.title||!doc.sections?.length)throw new Error('MDP document');
    root.innerHTML=`
      <div class="ml-banner">
        <div class="ml-width">
          <div class="ml-lab"><a href="/">Магазин дверей и пола</a><span> / </span> Документы</div>
          <h1></h1>
          <p></p>
          <div class="ml-tools">
            <span>Проект · 24 декабря 2026 г.</span>
            <button type="button" class="ml-print"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M6 9V3h12v6M6 17H2V9h20v8h-4M6 14h12v7H6zM17 11.6h1"/></svg>Печать</button>
          </div>
        </div>
      </div>
      <div class="ml-body ml-width">
        <aside>
          <details class="ml-menu"><summary>Документы</summary><nav aria-label="Все документы"></nav></details>
        </aside>
        <article>
          <nav class="ml-toc" aria-label="Содержание"><strong>На этой странице</strong></nav>
          <div class="ml-content"></div>
          <div class="ml-help">
            <h2>Остались вопросы?</h2>
            <div><a href="${seller.tel}">${seller.phone}</a><a href="mailto:${seller.email}">${seller.email}</a></div>
          </div>
        </article>
      </div>`;
    const q=s=>root.querySelector(s);
    q('h1').textContent=doc.title;
    q('.ml-banner p').textContent=doc.lead;
    q('.ml-print').onclick=()=>window.print();
    q('.ml-menu nav').innerHTML=links(key);
    const wide=matchMedia('(min-width:961px)');
    function adjust(){q('details').open=wide.matches}
    adjust();
    if(wide.addEventListener)wide.addEventListener('change',adjust);
    else wide.addListener(adjust);
    doc.sections.forEach(({title,paragraphs},i)=>{
      const section=document.createElement('section');
      section.className='ml-section';
      section.id='mdp-'+key+'-'+(i+1);
      section.tabIndex=-1;
      const link=document.createElement('a');
      link.href='#'+section.id;
      link.textContent=title;
      q('.ml-toc').append(link);
      const h=document.createElement('h2');
      h.textContent=title;
      section.append(h,...paragraphs.map(paragraph));
      q('.ml-content').append(section);
    });
    if(key==='privacy'||key==='consent'){
      const related=document.createElement('a');
      const other=key==='privacy'?'consent':'privacy';
      related.href='/legal-'+other;
      related.textContent=docs[other]+' →';
      q('.ml-content').append(related);
      if(settings)q('.ml-content').append(settings);
    }
    root.dataset.ready='1';
    if(location.hash.startsWith('#mdp-'+key+'-')){
      await document.fonts.ready;
      anchor(location.hash.slice(1));
    }
  }catch(error){
    console.error(error);
    root.innerHTML='<p>Документ не загрузился. <a href="/legal-'+key+'">Обновить страницу</a> или <a href="mailto:'+seller.email+'">запросить документ по почте</a>.</p>';
    if(settings)root.append(settings);
  }finally{root.removeAttribute('aria-busy')}
}
setup(document.getElementById('mdp-legal-page'));
