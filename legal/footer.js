import {style,resource,details,links,seller} from './common.js';

function setup(root){
  const one=selector=>root.querySelector(selector);
  one('#mdp-gf-year').textContent=new Date().getFullYear();
  const top=one('.fg-up');
  top.hidden=false;
  top.onclick=()=>{
    document.querySelector('#mdp-global-header-root .mdp-gh-logo')?.focus({preventScroll:true});
    window.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
  };
  const small=matchMedia('(max-width:820px)');
  function menus(){
    root.querySelectorAll('.fg-group h3').forEach(title=>{
      const list=title.nextElementSibling;
      title.textContent=title.textContent;
      list.hidden=small.matches;
      if(!small.matches)return;
      const btn=document.createElement('button');
      btn.type='button';
      btn.textContent=title.textContent;
      btn.setAttribute('aria-controls',list.id);
      btn.setAttribute('aria-expanded','false');
      btn.onclick=()=>{
        list.hidden=!list.hidden;
        btn.setAttribute('aria-expanded',String(!list.hidden));
      };
      title.replaceChildren(btn);
    });
  }
  menus();
  if(small.addEventListener) small.addEventListener('change',menus);
  else small.addListener(menus);
  function end(){
    root.classList.toggle('fg-end',root.getBoundingClientRect().top<innerHeight/2+105);
  }
  window.addEventListener('scroll',end,{passive:true});
  window.addEventListener('resize',end);
  end();

  const chat=one('#fg-chat'), panel=one('#fg-legal'), opener=one('#fg-legal-open');
  const feedback=one('#fg-feedback'), manual=one('#fg-manual');
  one('#fg-details').innerHTML=details();
  one('#fg-legal nav').innerHTML=links(location.pathname.match(/^\/legal-([a-z]+)\/?$/)?.[1]);
  if(!panel.showModal){
    opener.onclick=()=>location.assign('/legal-seller');
    return;
  }
  function syncHeader(){
    document.dispatchEvent(new CustomEvent('mdp:cart:visibility',{
      detail:{open:Boolean(document.querySelector('[data-mdp-cart-modal].open'))}
    }));
  }
  function bind(dialog,button){
    button.onclick=()=>dialog.close();
    dialog.addEventListener('close',syncHeader);
    dialog.onclick=e=>{
      if(e.target!==dialog)return;
      const b=dialog.getBoundingClientRect();
      if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)dialog.close();
    };
    window.addEventListener('pagehide',()=>{if(dialog.open)dialog.close()});
    return ()=>{
      if(dialog.open||document.querySelector('dialog[open],[data-mdp-cart-modal].open'))return;
      dialog.showModal();
      dialog.scrollTop=0;
      syncHeader();
    };
  }
  const openChat=bind(chat,one('.fg-close'));
  const openPanel=bind(panel,one('#fg-legal-close'));
  root.querySelectorAll('[data-mdp-gf-open-contact]').forEach(a=>{
    a.setAttribute('aria-haspopup','dialog');
    a.onclick=e=>{
      if(e.ctrlKey||e.shiftKey||e.altKey||e.metaKey||e.button)return;
      e.preventDefault();
      openChat();
    };
  });
  opener.onclick=()=>{
    feedback.textContent='';
    manual.hidden=true;
    openPanel();
  };
  const copy=one('#fg-copy');
  copy.onclick=async()=>{
    const value=[seller.name,'ИНН '+seller.inn,'ОГРНИП '+seller.ogrn,seller.phone,seller.email,seller.region].join('\n');
    feedback.textContent='';
    let done=false;
    try{await navigator.clipboard.writeText(value);done=true}catch{}
    if(!panel.open)return;
    if(!done){
      manual.value=value;
      manual.hidden=false;
      manual.focus();
      manual.select();
      try{done=document.execCommand('copy')}catch{}
      if(done)copy.focus({preventScroll:true});
    }
    manual.hidden=done;
    feedback.textContent=done?'Реквизиты скопированы':'Выделите текст выше и выберите «Скопировать».';
  };
}

async function mount(slot){
  if(!slot||slot.dataset.loading||document.getElementById('mdp-global-footer-root'))return;
  slot.dataset.loading='1';
  slot.setAttribute('aria-busy','true');
  try{
    const [html]=await Promise.all([resource('footer.html'),style('footer.css')]);
    if(document.getElementById('mdp-global-footer-root'))return;
    const template=document.createElement('template');
    template.innerHTML=html;
    const root=template.content.querySelector('#mdp-global-footer-root');
    if(!root)throw new Error('MDP footer');
    slot.replaceChildren(root);
    setup(root);
    root.dataset.fgReady='1';
  }catch(error){
    console.error(error);
    slot.innerHTML='<a href="/legal-seller">Юридическая информация</a> · <a href="/legal-privacy">Политика обработки персональных данных</a> · <a href="'+seller.tel+'">'+seller.phone+'</a>';
  }finally{slot.removeAttribute('aria-busy')}
}
mount(document.getElementById('mdp-footer-slot'));
