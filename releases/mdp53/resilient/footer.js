(()=>{'use strict';
const seller = {
  name:'ИП Шалимов Александр Алексеевич',
  inn:'503406879600', ogrn:'326508100218236',
  phone:'+7 (916) 837-19-59', tel:'tel:+79168371959',
  email:'VanAleksandrr@yandex.ru', region:'Москва и Московская область',
  hours:'Ежедневно с 10:00 до 18:00 мск, кроме праздников'
};
const docs = {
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
function links(active){
  return Object.entries(docs).map(([key,title]) =>
    '<a href="/legal-'+key+'"'+(key===active?' aria-current="page"':'')+'>'+icon(key)+'<span>'+title+'</span>'+icon('arrow')+'</a>').join('');
}
function details(){
  return '<strong>'+seller.name+'</strong><span>'+seller.region+'<br>'+seller.hours+'</span><div>ИНН '+seller.inn+'</div><div>ОГРНИП '+seller.ogrn+'</div><a href="'+seller.tel+'">'+seller.phone+'</a><a href="mailto:'+seller.email+'">'+seller.email+'</a>';
}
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

const slot=document.getElementById('mdp-footer-slot');const sheet=document.createElement('style');sheet.textContent="@font-face{font-family: 'MDP Footer';font-style: italic;font-weight: 500;font-display: swap;src: url(https://fonts.gstatic.com/s/playfairdisplay/v40/nuFRD-vYSZviVYUb_rj3ij__anPXDTnCjmHKM4nYO7KN_pqTbtY.ttf) format('truetype');}\n@font-face{font-family: 'MDP Footer';font-style: normal;font-weight: 500;font-display: swap;src: url(https://fonts.gstatic.com/s/playfairdisplay/v40/nuFvD-vYSZviVYUb_rj3ij__anPXJzDwcbmjWBN2PKd3vUDQ.ttf) format('truetype');}\n#mdp-global-footer-root{--g:#ffda8b;--rule:1px solid #ffe4ab30;--paper:#fffaf0;--type:'MDP Footer',Georgia,serif;position:relative;text-align:left;background:#090805;color:var(--paper);font:400 15px/1.5 Arial,sans-serif;letter-spacing:normal;border-top:var(--rule);-webkit-text-size-adjust:100%}\n.gf2,.gf2 *{box-sizing:border-box}\n.gf2 [hidden],.gf2 dialog:not([open]){display:none!important}\n#mdp-global-footer-root :is(a,button){appearance:none;border:0;background:none;text-decoration:none!important;padding:0;margin:0;font:inherit;color:inherit;cursor:pointer;touch-action:manipulation;transition:background-color .2s,color .2s,border-color .2s}\n.gf2 :is(h2,h3,p){margin:0;padding:0;color:inherit}\n.gf2 :is(a,button):focus-visible{outline:2px solid #fff;outline-offset:4px}\n.gf2 svg{display:block;width:19px;height:19px;fill:none;stroke:currentColor;stroke-width:1.75;stroke-linecap:round;stroke-linejoin:round;flex:none}\n.gf2 .fg-wrap{width:min(1216px,90%);margin:auto}\n.gf2 .mdp-gf-cta{position:relative;isolation:isolate;padding:clamp(50px,5vw,84px) 0;border-bottom:var(--rule)}\n.gf2 .fg-scene,.gf2 .mdp-gf-cta:before{position:absolute;inset:0;display:block;width:100%;height:100%;z-index:-1}\n.gf2 .fg-scene{object-fit:cover;object-position:88% 54%;width:min(100%,max(68%,730px));margin-left:auto;z-index:-2}\n.gf2 .mdp-gf-cta:before{content:'';background:linear-gradient(90deg,#090805 32%,#0a0805a8 49%,transparent 77%)}\n.gf2 .fg-label,.gf2 h3{color:var(--g);font:700 11px/1.5 Arial,sans-serif;letter-spacing:.14em;text-transform:uppercase}\n.gf2 .fg-label{display:flex;align-items:center;gap:12px}\n.gf2 .fg-label:before{content:'';width:34px;height:1px;background:currentColor}\n.gf2 h2{font:500 clamp(44px,4.1vw,64px)/1.14 var(--type);letter-spacing:-.04em;margin:15px 0}\n.gf2 em{font-weight:500;color:var(--g)}\n.gf2 p{font-size:17px;line-height:1.55;max-width:435px;color:#f2eade;text-wrap:pretty}\n.gf2 .fg-row,.gf2 .fg-brand,.gf2 .fg-actions,.gf2 .fg-social,.gf2 .fg-base{display:flex;align-items:center;gap:12px}\n.gf2 .fg-actions{margin-top:27px;flex-wrap:wrap}\n#mdp-global-footer-root .fg-actions a,.gf2 .fg-social a,.gf2 .fg-up,.gf2 .fg-close{display:inline-flex;align-items:center;justify-content:center;gap:10px;border-radius:60px!important}\n#mdp-global-footer-root .fg-actions a{min-height:52px;padding:10px 22px;font:bold 15px/1.25 Arial,sans-serif;border:1px solid #fff5dc99;background:#0e0a056b}\n#mdp-global-footer-root .fg-actions a:first-child,.gf2 .fg-mark{background:linear-gradient(125deg,#fff1bc,#ffda8b 30%,#eab65b);color:#110e09;border-color:var(--g)}\n.gf2 .fg-row,.gf2 .fg-base{justify-content:space-between}\n.gf2 .fg-row{padding:35px 0;border-bottom:var(--rule)}\n.gf2 .fg-mark{border-radius:50%;width:56px;height:56px;display:grid;place-items:center;flex:none}\n.gf2 .fg-mark svg{stroke:none;width:40px;height:40px}\n.gf2 .fg-brand b{display:block;font:500 26px/1.2 var(--type);letter-spacing:-.03em}\n.gf2 .fg-brand small{display:block;color:#d4c8b4;font-size:14px;margin-top:3px}\n.gf2 .fg-social{gap:8px;flex-wrap:wrap}\n.gf2 .fg-social span{font-size:14px;color:#d4c8b4;margin-right:8px}\n#mdp-global-footer-root .fg-social a{min-height:44px;gap:8px;border:1px solid #ffda8b5c;padding:0 16px;font-size:14px;font-weight:600}\n.gf2 .fg-social svg{color:var(--g)}\n.gf2 .fg-grid{display:grid;grid-template-columns:1fr 1.03fr 1.11fr 1fr auto;gap:24px;padding:38px 0}\n.gf2 h3{margin-bottom:13px}\n.gf2 .fg-list{display:flex;align-items:start;flex-flow:column}\n#mdp-global-footer-root .fg-list a{min-height:34px;display:inline-flex;align-items:center;gap:8px;color:#e5ded2;line-height:1.35}\n#mdp-global-footer-root .fg-list .fg-phone{font:500 23px/1.2 var(--type);white-space:nowrap;color:var(--paper);letter-spacing:-.025em}\n.gf2 .fg-list svg{width:15px;height:15px;color:var(--g)}\n.gf2 .fg-base{padding:15px 0 calc(15px + env(safe-area-inset-bottom));border-top:var(--rule);color:#c3b9ab;font-size:13px}\n#mdp-global-footer-root .fg-up{min-height:44px;color:var(--g);font-size:14px}\n.gf2 .fg-up svg{width:42px;height:42px;border-radius:50%;padding:11px;border:1px solid #ffda8b70}\n.gf2 dialog{position:fixed;inset:0;padding:34px 26px 20px;width:min(438px,100% - 24px);max-width:none;max-height:90vh;max-height:90dvh;margin:auto;background:#12100c;color:var(--paper);border:1px solid #ffda8b77;border-radius:28px;overscroll-behavior:contain}\n.gf2 dialog::backdrop{background:#050401c9;backdrop-filter:blur(5px)}\nhtml:has(#fg-chat[open]){overflow:hidden}\n.gf2 dialog h2{font-size:32px;max-width:90%;margin:16px 0 24px}\n#mdp-global-footer-root .fg-close{position:absolute;top:11px;right:11px;width:44px;height:44px;color:var(--g)}\n#mdp-global-footer-root dialog a{display:flex;align-items:center;gap:14px;min-height:66px;font-size:17px;border-top:var(--rule)}\n.gf2 dialog svg{color:var(--g)}\n.gf2 dialog a svg:last-child{margin-left:auto}\n@media(hover:hover){#mdp-global-footer-root :is(.fg-list a,a.fg-brand,dialog a):hover{color:var(--g)}\n#mdp-global-footer-root :is(.fg-actions a,.fg-social a,.fg-close):hover,.gf2 .fg-up:hover svg{background-color:#ffda8b22;border-color:var(--g);filter:brightness(1.09)}\n}\n@media(max-width:1060px){.gf2 .fg-grid{grid-template-columns:repeat(4,1fr)}\n.gf2 .fg-contact{grid-column:1/-1;border-top:var(--rule);padding-top:20px}\n.gf2 .fg-contact h3{display:none}\n.gf2 .fg-contact .fg-list{display:grid;grid-template-columns:repeat(3,1fr);gap:0 14px}\n.gf2 .mdp-gf-cta:before{background:linear-gradient(90deg,#090805 32%,#0a0805eb 38%,transparent 90%)}\n}\n@media(max-width:820px){.gf2 .fg-social span{width:100%;font-size:13px;margin:0 0 2px}\n.gf2 .fg-row{flex-flow:column;align-items:start;gap:24px;padding:30px 0 24px}\n.gf2 .fg-grid{display:block;padding:0}\n.gf2 .fg-group{border-bottom:var(--rule)}\n.gf2 h3{font-size:12px;margin:0}\n.gf2 h3 button{display:flex;justify-content:space-between;align-items:center;min-height:54px;width:100%;text-align:left;text-transform:inherit;letter-spacing:inherit}\n.gf2 h3 button:after{content:'+';font:400 23px/1 Arial}\n.gf2 h3 button[aria-expanded=true]:after{content:'−'}\n.gf2 .fg-contact{border:0;padding:20px 0}\n.gf2 .fg-group .fg-list{padding-bottom:12px}\n#mdp-global-footer-root .fg-list a{min-height:44px}\n.gf2 .fg-base>span:nth-child(2){display:none}\n.gf2 .mdp-gf-cta:before{background:linear-gradient(90deg,#090805 16%,#090805c9 58%,#0908051c)}\n}\n@media(max-width:600px){.gf2 .mdp-gf-cta{padding:clamp(168px,48vw,248px) 0 35px}\n.gf2 .fg-scene,.gf2 .mdp-gf-cta:before{height:67vw}\n.gf2 .mdp-gf-cta:before{background:linear-gradient(0deg,#090805 4%,transparent 71%)}\n.gf2 h2{font-size:clamp(32px,8.65vw,44px)}\n.gf2 p{font-size:16px}\n.gf2 .fg-actions{margin-top:22px;gap:10px}\n.gf2 .fg-actions a{width:100%}\n.gf2 .fg-mark{width:46px;height:46px}\n.gf2 .fg-mark svg{width:33px;height:33px}\n.gf2 .fg-brand b{font-size:clamp(20px,5.55vw,26px)}\n.gf2 .fg-brand small{font-size:13px}\n.gf2 .fg-social{width:100%;gap:7px}\n#mdp-global-footer-root .fg-social a{flex:auto;font-size:13px;padding:0 6px;gap:6px}\n.gf2 .fg-contact .fg-list{display:flex;flex-flow:column;align-items:start}\n.gf2 .fg-base{font-size:12px}\n.gf2 .fg-base>span:first-child{text-wrap:balance}\n.gf2 dialog{padding-inline:19px}\n}\n@media(prefers-reduced-motion:reduce){.gf2 *{transition:none!important}\n}\nbody #albero .foot,body #entrance-doors-page .ed-foot,body:has(#mdp-personal-contacts,#utdoors .foot,#mdp-cooperation #mc-join) .gf2 .mdp-gf-cta{display:none!important}\nbody:has(.gf2.fg-end) :is(#albero-left-up,#utdoors-left-up){visibility:hidden!important}\n@media(min-width:1050px){body:has(.gf2.fg-end) #utdoors .mdp-promo{visibility:hidden!important}\n}\nbody:has(.mhp #mdp-personal-contacts) .gf2 .fg-contact{display:none}\n@media(min-width:821px){body:has(.mhp #mdp-personal-contacts) .gf2 .fg-grid{grid-template-columns:repeat(4,1fr)}\n}\n@media(min-width:821px) and (max-width:1060px){.gf2 .fg-social span{width:100%;text-align:right;margin:0}\n.gf2 .fg-social{justify-content:end;width:320px}\n}\n@media(min-width:601px) and (max-width:745px){.gf2 .fg-contact .fg-list{grid-template-columns:1fr 1fr}\n}\n@media(min-width:821px) and (max-width:960px){.gf2 h3{letter-spacing:.065em}\n}\n/* Shared legal panel */\nhtml:has(#fg-legal[open]){overflow:hidden}\n#mdp-global-footer-root #fg-legal-open,#mdp-global-footer-root #fg-copy,#mdp-global-footer-root #fg-legal-close{border:1px solid #ffda8b65;border-radius:32px;color:var(--g);display:inline-flex;justify-content:center;align-items:center;gap:8px;min-height:44px;padding:8px 15px;font:600 13px/1.35 Arial,sans-serif}\n#mdp-global-footer-root #fg-legal-open:hover,#mdp-global-footer-root #fg-legal-close:hover{background:#ffda8b20}\n#mdp-global-footer-root #fg-legal{padding:0;width:min(562px,100% - 24px);max-height:92vh;max-height:92dvh;background:linear-gradient(130deg,#251f16f7,#0f0d0bf5);-webkit-backdrop-filter:blur(20px);backdrop-filter:blur(20px);border-radius:24px;box-shadow:0 28px 80px #0007;overflow:auto;scrollbar-color:#b89a5c #19160e;scrollbar-width:thin;scroll-padding-top:88px}\n#fg-legal .fg-bar{display:flex;position:sticky;z-index:1;top:0;gap:10px;justify-content:space-between;align-items:center;background:#201b14fa;border-bottom:var(--rule);padding:14px 20px}\n#fg-legal h2{margin:0;font:500 clamp(21px,4.6vw,28px)/1.16 var(--type);letter-spacing:-.02em}\n#mdp-global-footer-root #fg-legal-close{width:44px;flex:none;padding:0}\n#fg-legal .fg-inner{padding:18px 22px calc(14px + env(safe-area-inset-bottom))}\n#fg-legal .fg-seller{border-radius:16px;padding:18px;border:var(--rule);background:#fffaf007;margin:0 0 22px}\n#fg-details{font:400 14px/1.55 Arial,sans-serif;color:#ded6c9;margin:10px 0 8px;overflow-wrap:anywhere}\n#fg-details strong{display:block;color:var(--paper);font:500 21px/1.29 var(--type)}\n#fg-details span{display:block;margin:4px 0 10px}\n#mdp-global-footer-root #fg-details a{display:inline-flex;min-height:44px;font-size:14px;color:var(--g);border:none;margin-right:14px}\n#mdp-global-footer-root #fg-details a:hover{text-decoration:underline!important}\n#mdp-global-footer-root #fg-copy{background:var(--g);color:#20180e;width:100%}\n#fg-copy svg{color:inherit}\n#mdp-global-footer-root #fg-copy:hover{background:#ffe5af}\n#fg-feedback:not(:empty){margin-top:9px;color:var(--g);text-align:center;font-size:14px}\n#fg-manual{padding:8px;margin-top:8px;width:100%;height:160px;font-size:16px}\n#fg-legal nav{margin-top:12px}\n#mdp-global-footer-root #fg-legal nav a{min-height:53px;padding:12px 0;gap:12px;font:400 15px/1.4 Arial,sans-serif}\n#mdp-global-footer-root #fg-legal nav a:is(:hover,[aria-current]){color:var(--g)}\n@media(max-width:1100px){.gf2 .fg-base>span:nth-child(2){display:none}}\n@media(max-width:720px){\n  .gf2 .fg-base{display:grid;grid-template-columns:1fr auto;row-gap:14px}\n  #mdp-global-footer-root #fg-legal-open{grid-area:1/1/2/-1}\n  #fg-legal .fg-bar{padding:10px 14px}\n  #fg-legal .fg-inner{padding:12px 12px calc(12px + env(safe-area-inset-bottom))}\n  #fg-legal .fg-seller{padding:14px}\n  #fg-details strong{font-size:19px}\n  #mdp-global-footer-root #fg-details a{display:flex;width:fit-content;margin-right:0}\n}\n@media(prefers-reduced-motion:no-preference){\n  #fg-legal[open]{animation:fgLegalIn .22s ease-out}\n  @keyframes fgLegalIn{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:none}}\n}\n#mdp-global-footer-root .fg-base .fg-privacy{display:flex;align-items:center;width:fit-content;min-height:32px;color:#e3c789;font-size:13px;text-underline-offset:3px}\n#mdp-global-footer-root .fg-base .fg-privacy:hover{text-decoration:underline!important;color:var(--g)}\n@media(max-width:820px){#mdp-global-footer-root .fg-base .fg-privacy{min-height:44px;font-size:12px}}\n";document.head.append(sheet);
slot.innerHTML="<div id=\"mdp-global-footer-root\" class=\"gf2\">\n<section class=\"mdp-gf-cta\" aria-labelledby=\"fg-help\">\n<img class=\"fg-scene\" loading=\"lazy\" decoding=\"async\" fetchpriority=\"low\" src=\"https://static.tildacdn.com/tila6534-3436-4562-a537-653033626230/___.png\" alt=\"\" width=\"1672\" height=\"941\">\n<div class=\"fg-wrap\"><div class=\"fg-label\">Личная консультация</div>\n<h2 id=\"fg-help\">Помочь <em>с выбором?</em></h2>\n<p>Пришлите фото комнаты или размеры проёма. Предложу варианты под ваш бюджет и рассчитаю стоимость с установкой.</p>\n<div class=\"fg-actions\"><a href=\"https://t.me/Van_Aleksandr_Z\" target=\"_blank\" rel=\"noopener noreferrer\" data-mdp-gf-open-contact><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M19 3a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H9l-6 4V5a2 2 0 0 1 2-2ZM8 9h8m-8 4h5\"/></svg>Написать Александру</a><a href=\"tel:+79168371959\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M7.5 3h-3A1.5 1.5 0 0 0 3 4.7 18 18 0 0 0 19.3 21a1.5 1.5 0 0 0 1.7-1.5v-3L16 14l-2.1 2.1A15 15 0 0 1 8 10.2L10 8 7.5 3Z\"/></svg>8 916 837-19-59</a></div>\n</div></section>\n<div class=\"fg-wrap\">\n<div class=\"fg-row\">\n<a class=\"fg-brand\" href=\"https://magazin-dveri-i-pola.ru/#mdp-home\" aria-label=\"Магазин дверей и пола. На главную\"><span class=\"fg-mark\"><svg viewBox=\"0 0 36 36\" aria-hidden=\"true\" focusable=\"false\"><path fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" d=\"M2.5 29H10V5.5h16V29h7.5M19 29h7\"/><path fill=\"currentColor\" fill-rule=\"evenodd\" d=\"M12.4 8.2 22.7 11v15l-10.3 4.7ZM19 18.7a1 1 0 1 0 2 0 1 1 0 1 0-2 0\"/></svg></span><span><b>Магазин дверей и пола</b><small>Москва и Московская область</small></span></a>\n<div class=\"fg-social\" role=\"group\" aria-label=\"Сообщества магазина\"><span>Каналы магазина</span><a href=\"https://t.me/Dveri_i_Pol\" target=\"_blank\" rel=\"noopener noreferrer\" aria-label=\"Магазин · Telegram\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M21 3 2 10.5l6.5 2.4L18 6.5l-7.5 8L17 20l4-17ZM10.5 14.5l-.5 4 2.8-2.1\"/></svg>Telegram</a><a href=\"https://vk.ru/magazin_dveri_pola\" target=\"_blank\" rel=\"noopener noreferrer\" aria-label=\"Магазин · ВКонтакте\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M1 6c1 7 5 12 11 12V6h-2.2M12 12.5c4 0 7.1-3.5 8.6-6.5M13 12.5c3.5 0 6.5 1.7 9 5.5\"/></svg>ВК</a><a href=\"https://max.ru/channel_magazin_dverei_i_pola\" target=\"_blank\" rel=\"noopener noreferrer\" aria-label=\"Магазин · MAX\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M4 20.5l.8-4A9.1 9.1 0 1 1 8 20ZM16.7 12a4.7 4.7 0 1 0-9.4 0 4.7 4.7 0 0 0 9.4 0Z\"/></svg>MAX</a></div>\n</div>\n<nav class=\"fg-grid\" aria-label=\"Разделы и контакты магазина\">\n<div class=\"fg-group\"><h3>Магазин</h3><div id=\"fg-menu-0\" class=\"fg-list\"><a href=\"https://magazin-dveri-i-pola.ru/#mdp-categories\">Каталог</a><a href=\"https://magazin-dveri-i-pola.ru/#mdp-why\">Преимущества</a><a href=\"https://magazin-dveri-i-pola.ru/#mdp-process\">Как мы работаем</a><a href=\"https://magazin-dveri-i-pola.ru/#mdp-gallery\">Идеи для интерьера</a><a href=\"https://magazin-dveri-i-pola.ru/mezhkomnatnye-dveri\">Межкомнатные двери</a><a href=\"https://magazin-dveri-i-pola.ru/dveri-na-kvartiru\">Проект квартиры</a><a href=\"https://magazin-dveri-i-pola.ru/sovety\">Советы</a><a href=\"https://magazin-dveri-i-pola.ru/cooperation\">Сотрудничество</a></div></div>\n<div class=\"fg-group\"><h3>Входные двери</h3><div id=\"fg-menu-1\" class=\"fg-list\"><a href=\"https://magazin-dveri-i-pola.ru/vhodnye-dveri\">Все модели</a><a href=\"https://magazin-dveri-i-pola.ru/vh-utdoors\">UTDOORS</a><a href=\"https://magazin-dveri-i-pola.ru/cmdoors\">COMMAND DOORS</a><a href=\"https://magazin-dveri-i-pola.ru/vandraft\">VANDRAFT</a></div></div>\n<div class=\"fg-group\"><h3>Межкомнатные двери</h3><div id=\"fg-menu-2\" class=\"fg-list\"><a href=\"https://magazin-dveri-i-pola.ru/albero\">ALBERO</a><a href=\"https://magazin-dveri-i-pola.ru/utdoors\">UTDOORS</a><a href=\"https://magazin-dveri-i-pola.ru/vfd\">ВФД</a></div></div>\n<div class=\"fg-group\"><h3>Пол и фурнитура</h3><div id=\"fg-menu-3\" class=\"fg-list\"><a href=\"https://magazin-dveri-i-pola.ru/laminat\">Ламинат</a><a href=\"https://magazin-dveri-i-pola.ru/linoleum\">Линолеум</a><a href=\"https://magazin-dveri-i-pola.ru/furnitura\">Фурнитура</a></div></div>\n<div class=\"fg-contact\"><h3>Контакты</h3><div class=\"fg-list\">\n<a href=\"tel:+79168371959\" class=\"fg-phone\">8 916 837-19-59</a>\n<a href=\"mailto:VanAleksandrr@yandex.ru\">VanAleksandrr@yandex.ru</a>\n<a href=\"https://t.me/Van_Aleksandr_Z\" target=\"_blank\" rel=\"noopener noreferrer\" data-mdp-gf-open-contact>Написать лично<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M19 3a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H9l-6 4V5a2 2 0 0 1 2-2ZM8 9h8m-8 4h5\"/></svg></a>\n<a href=\"https://magazin-dveri-i-pola.ru/contacts\">Все контакты<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M5 19 19 5M5 5h14v14\"/></svg></a>\n<a href=\"https://yandex.ru/maps/org/52869515102/reviews/\" target=\"_blank\" rel=\"noopener noreferrer\">Отзывы на Яндексе<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M5 19 19 5M5 5h14v14\"/></svg></a>\n</div></div></nav>\n<div class=\"fg-base\"><span>© <span id=\"mdp-gf-year\">2026</span> Магазин дверей и пола<a class=\"fg-privacy\" href=\"/legal-privacy\">Политика обработки данных</a></span><span>Подбор · Замер · Доставка · Монтаж · Гарантия</span><button type=\"button\" id=\"fg-legal-open\" aria-haspopup=\"dialog\" aria-controls=\"fg-legal\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M5 2h10l4 4v16H5zM14 2v5h5M9 12h6m-6 4h4\"/></svg>Юридическая информация</button><button type=\"button\" class=\"fg-up\" hidden>Наверх<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M12 20V4m-7 7 7-7 7 7\"/></svg></button></div>\n</div>\n<dialog class=\"fg-dialog\" id=\"fg-chat\" aria-labelledby=\"fg-who\"><button class=\"fg-close\" type=\"button\" aria-label=\"Закрыть\" autofocus><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M5 5l14 14M19 5 5 19\"/></svg></button>\n<div class=\"fg-label\">Личный чат</div><h2 id=\"fg-who\">Написать <em>Александру</em></h2>\n<a href=\"https://t.me/Van_Aleksandr_Z\" target=\"_blank\" rel=\"noopener noreferrer\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M21 3 2 10.5l6.5 2.4L18 6.5l-7.5 8L17 20l4-17ZM10.5 14.5l-.5 4 2.8-2.1\"/></svg>Telegram<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M5 19 19 5M5 5h14v14\"/></svg></a><a href=\"https://vk.ru/van.aleksandr\" target=\"_blank\" rel=\"noopener noreferrer\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M1 6c1 7 5 12 11 12V6h-2.2M12 12.5c4 0 7.1-3.5 8.6-6.5M13 12.5c3.5 0 6.5 1.7 9 5.5\"/></svg>ВКонтакте<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M5 19 19 5M5 5h14v14\"/></svg></a><a href=\"https://max.ru/u/f9LHodD0cOJnULMDpP8cQ94MxKoKKh0OWurhBWiEcGwXCg6Bmn4XB3pjXRQ\" target=\"_blank\" rel=\"noopener noreferrer\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M4 20.5l.8-4A9.1 9.1 0 1 1 8 20ZM16.7 12a4.7 4.7 0 1 0-9.4 0 4.7 4.7 0 0 0 9.4 0Z\"/></svg>MAX<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M5 19 19 5M5 5h14v14\"/></svg></a></dialog>\n<dialog class=\"fg-dialog\" id=\"fg-legal\" aria-labelledby=\"fg-legal-title\">\n  <div class=\"fg-bar\">\n    <h2 id=\"fg-legal-title\">Юридическая информация</h2>\n    <button id=\"fg-legal-close\" type=\"button\" aria-label=\"Закрыть\" autofocus><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M5 5l14 14M19 5 5 19\"/></svg></button>\n  </div>\n  <div class=\"fg-inner\">\n    <div class=\"fg-seller\">\n      <div class=\"fg-label\">Продавец</div>\n      <div id=\"fg-details\"></div>\n      <button id=\"fg-copy\" type=\"button\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M9 8h12v13H9zM5 16H3V3h12v2\"/></svg>Скопировать реквизиты</button>\n      <textarea id=\"fg-manual\" aria-label=\"Реквизиты для копирования\" readonly hidden></textarea>\n      <div id=\"fg-feedback\" role=\"status\" aria-live=\"polite\"></div>\n    </div>\n    <div class=\"fg-label\">Документы</div>\n    <nav aria-label=\"Юридические документы\"></nav>\n  </div>\n</dialog>\n</div>\n";const root=slot.querySelector('#mdp-global-footer-root');setup(root);root.dataset.fgReady='1';
})();
