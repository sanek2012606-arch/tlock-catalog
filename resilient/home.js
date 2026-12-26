'use strict';
MDP2.register('home',async(api,root)=>{
const base=new URL("https://cdn.jsdelivr.net/gh/sanek2012606-arch/tlock-catalog@18fc1bf93253e81487aff106754ea1615326cf78/home/");
 const path=file=>new URL(file,base).href;
 const site='https://magazin-dveri-i-pola.ru/';
 const $=s=>root.querySelector(s),all=s=>Array.from(root.querySelectorAll(s));
 const mobile=()=>window.matchMedia('(max-width:700px)').matches;
const dictionariesByFile={"saved/albero.json":["18fc1bf93253e81487aff106754ea1615326cf78","home/saved/albero.json","haxFi9bp22/IImKcS4/lRp0BWX4BQsFKVcRQiF2jWOE="],"saved/cmdoors.json":["18fc1bf93253e81487aff106754ea1615326cf78","home/saved/cmdoors.json","yBwN1Oq6gfIBTvepjMe4PE/zZ4RBNSmmMftomGykyfo="],"saved/furnitura.json":["18fc1bf93253e81487aff106754ea1615326cf78","home/saved/furnitura.json","S70+eF202IQ520z0La3J0f3l1v53xZ4X0pigZglDe9E="],"saved/laminat.json":["18fc1bf93253e81487aff106754ea1615326cf78","home/saved/laminat.json","GsPD23JCHUIwbQmDDFSgSucKl4qZWBa+EJWYUiCrBxI="],"saved/linoleum.json":["18fc1bf93253e81487aff106754ea1615326cf78","home/saved/linoleum.json","ERKACTe2lFzJDftGXMAwblZIe5guMnPbgjz4iRuxdXs="],"saved/utdoors.json":["18fc1bf93253e81487aff106754ea1615326cf78","home/saved/utdoors.json","m2lWvvzOcRZq13kOLBY8kfUKVsPzcVRws44j2EGwyBo="],"saved/vandraft.json":["18fc1bf93253e81487aff106754ea1615326cf78","home/saved/vandraft.json","W6EFjKdTEh9bpqy/mG/ml/JXzzq86SD1kUMDXbwzQi0="],"saved/vfd.json":["18fc1bf93253e81487aff106754ea1615326cf78","home/saved/vfd.json","tLkcY8IwJfyyEJ1Iy5c7l/EOagrZR3rk+PMebIXjg0I="],"saved/vh-utdoors.json":["18fc1bf93253e81487aff106754ea1615326cf78","home/saved/vh-utdoors.json","YKUefqOxE9OpZn+5rwZfQAlZ97anYJw1lA+Mxt2fDVk="],"saved/vhodnye-dveri.json":["18fc1bf93253e81487aff106754ea1615326cf78","home/saved/vhodnye-dveri.json","rY2Zs2uymxCaa965NEp8HwGwUqcVs/abpC07y/poffY="]};
async function read(file){return (await api.rows([dictionariesByFile[file]]))[0]}
const sheet=document.createElement("style");sheet.textContent="/* Главная. Цвета и ширина контента согласованы с каталогами. */\n@font-face{font-family:\"MDP Home\";font-style:normal;font-weight:500;font-display:swap;src:url(https://fonts.gstatic.com/s/playfairdisplay/v40/nuFvD-vYSZviVYUb_rj3ij__anPXJzDwcbmjWBN2PKd3vUDQ.ttf) format(\"truetype\")}\n@font-face{font-family:\"MDP Home\";font-style:italic;font-weight:500;font-display:swap;src:url(https://fonts.gstatic.com/s/playfairdisplay/v40/nuFRD-vYSZviVYUb_rj3ij__anPXDTnCjmHKM4nYO7KN_pqTbtY.ttf) format(\"truetype\")}\n#mdp-front{--ink:#110e09;--muted:#655b50;--paper:#fffbf4;--gold:#ffda8b;--bronze:#80530e;--edge:#dbceb9;--heading:\"MDP Home\",Georgia,serif;--gap:clamp(16px,1.55vw,24px);--outer:max(5%,32px);--pad:clamp(64px,6.2vw,102px);font:16px/1.5 Arial,Helvetica,sans-serif;letter-spacing:normal;color:var(--ink);background:var(--paper);text-align:left;overflow-wrap:anywhere;-webkit-text-size-adjust:100%}\n#mdp-front,#mdp-front *,#mdp-front *:before,#mdp-front *:after{box-sizing:border-box}\n#mdp-front [hidden],#mdp-front dialog:not([open]){display:none!important}\n#mdp-front :is(h1,h2,h3,p,button,summary,details,figure,nav){margin:0;padding:0}\n#mdp-front :is(a,button,summary){font:inherit;text-decoration:none!important;color:inherit;touch-action:manipulation;cursor:pointer;-webkit-tap-highlight-color:transparent}\n#mdp-front button{outline-offset:3px;appearance:none;background:none;border:0;text-align:inherit}\n#mdp-front :focus-visible{outline:3px solid #aa6700;outline-offset:3px;box-shadow:0 0 0 4px #fff}\n#mdp-front img{display:block;width:100%;height:100%;object-fit:cover}\n#mdp-front svg{display:block;width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:1.75;stroke-linecap:round;stroke-linejoin:round;flex:none}\n#mdp-front .hp-defs{position:absolute;width:0;height:0;pointer-events:none}\n#mdp-front :is(section,.hp-tile,.hp-shelf){scroll-margin-top:calc(var(--mdp-header-height,88px) + 10px)}\n#mdp-front .hp-width{width:min(1216px,100% - var(--outer)*2);margin-inline:auto}\n#mdp-front .hp-section{padding-block:var(--pad)}\n#mdp-front :is(h1,h2,h3,.hp-tile strong){font:500 clamp(42px,4.2vw,66px)/1.1 var(--heading);letter-spacing:-.043em;text-wrap:balance;color:inherit}\n#mdp-front em{font:italic 500 1em/1.1 var(--heading);color:var(--bronze);letter-spacing:-.042em}\n#mdp-front p{font-size:clamp(16px,1.3vw,19px);line-height:1.58;color:var(--muted);max-width:49ch}\n#mdp-front .hp-kicker{display:flex;align-items:center;gap:12px;color:var(--bronze);font:700 11px/1.5 Arial,sans-serif;letter-spacing:.16em;text-transform:uppercase;margin-bottom:14px}\n#mdp-front .hp-kicker:before{content:\"\";height:1px;width:34px;background:currentColor;flex:none}\n#mdp-front .hp-actions{display:flex;gap:12px;flex-wrap:wrap;align-items:center;margin-top:30px}\n#mdp-front :is(.hp-btn,.hp-round,.hp-link){display:inline-flex;align-items:center;justify-content:center;gap:14px;min-height:44px;font:600 16px/1.28 Arial,sans-serif;transition:background .22s,transform .22s,border-color .22s,filter .22s}\n#mdp-front .hp-btn{padding:12px 24px;text-align:center;border-radius:48px;min-height:54px;border:1px solid transparent}\n#mdp-front .hp-link{gap:9px;color:var(--bronze);font-size:15px}\n#mdp-front .hp-light{border-color:var(--edge);background:#fff;font-size:15px;min-height:48px;padding:8px 17px;gap:8px}\n#mdp-front .hp-gold{background:linear-gradient(115deg,#ffe8a8,#f0bf65 78%,#f8d683);color:#110e09;box-shadow:inset 0 1px #fff5}\n#mdp-front .hp-dark{background:var(--ink);color:var(--gold)}\n#mdp-front .hp-outline,#mdp-front .hp-round{background:#160f0947;color:#fff9ed;border:1px solid #fff3da85;backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px)}\n#mdp-front .hp-round{border-radius:50%;width:46px;height:46px;flex:none}\n#mdp-front :is(#mdp-home,.hp-calc,#mdp-personal-contacts){background:#100e0b;color:#fffbf5}\n#mdp-front :is(#mdp-home,.hp-calc,#mdp-personal-contacts) :is(.hp-kicker,em){color:var(--gold)}\n#mdp-front :is(#mdp-home,.hp-calc,#mdp-personal-contacts) p{color:#f3ede3}\n#mdp-front #mdp-home{position:relative;isolation:isolate;overflow:hidden}\n#mdp-front :is(.hp-scenes,.hp-scenes picture,.hp-scenes>img),#mdp-front .hp-scenes:after{position:absolute;inset:0}\n#mdp-front .hp-scenes{z-index:-1;background:#39261c}\n#mdp-front .hp-scenes > :is(picture,img){opacity:0;transition:opacity .5s ease}\n#mdp-front .hp-scenes .hp-active{opacity:1}\n#mdp-front .hp-scenes img{object-position:70% 50%}\n#mdp-front .hp-scenes:after{content:\"\";background:linear-gradient(90deg,rgba(10,7,3,.88),rgba(12,7,2,.66) 32%,rgba(13,9,3,.22) 62%,transparent 84%),linear-gradient(0deg,#0b0602eb,transparent 26%,transparent 75%,#140d0533)}\n#mdp-front .hp-hero{position:relative;display:flex;flex-direction:column;justify-content:center;min-height:clamp(665px,86vh,935px);min-height:clamp(665px,86svh,935px);padding-top:calc(var(--mdp-header-height,88px) + 58px)}\n#mdp-front .hp-lead{margin-block:auto;padding-bottom:58px;max-width:62%}\n#mdp-front .hp-lead .hp-kicker{margin-bottom:20px}\n#mdp-front h1{font-size:clamp(61px,6.65vw,105px);line-height:1.015;letter-spacing:-.047em;text-shadow:0 3px 20px #0001}\n#mdp-front h1 span{display:block;white-space:nowrap}\n#mdp-front .hp-lead p{margin-top:24px;font-size:clamp(17px,1.4vw,21px);line-height:1.5;max-width:41ch;text-wrap:pretty}\n#mdp-front .hp-pin{position:absolute;right:5.7%;bottom:27%;padding:7px 17px 7px 8px;display:inline-flex;align-items:center;gap:10px;font-size:14px;font-weight:600;line-height:1.25;border-radius:40px;border:1px solid #fff8;background:#100b057d;backdrop-filter:blur(15px);-webkit-backdrop-filter:blur(15px);color:#fffcf6;box-shadow:0 5px 25px #0f060322}\n#mdp-front .hp-pin i{display:grid;place-items:center;background:var(--gold);color:var(--ink);width:30px;height:30px;border-radius:50%;transition:transform .26s}\n#mdp-front :is(.hp-bar,.hp-intro,.hp-toolbar){display:flex;justify-content:space-between;align-items:center;gap:16px}\n#mdp-front .hp-bar{border-top:1px solid #fff4d947;min-height:98px}\n#mdp-front .hp-special{display:inline-flex;align-items:center;gap:12px;min-height:48px;color:var(--gold)}\n#mdp-front .hp-special span{color:white;font-size:17px;font-weight:600;letter-spacing:-.02em}\n#mdp-front .hp-special small{margin-left:8px;font-size:14px}\n#mdp-front .hp-special svg:first-child{width:26px;height:26px}\n#mdp-front .hp-special svg:last-child{width:16px}\n#mdp-front :is(.hp-control,.hp-meter){display:flex;align-items:center;gap:10px}\n#mdp-front .hp-meter{font-size:13px;font-variant-numeric:tabular-nums;margin-right:16px;color:#fffb}\n#mdp-front .hp-meter b{color:#fff}\n#mdp-front .hp-meter i{width:90px;height:2px;background:#fff4}\n#mdp-front .hp-meter i:after{display:block;content:\"\";height:100%;background:var(--gold);width:33.333%;transform:translateX(var(--pos,0%));transition:transform .32s ease}\n/* Категории */\n#mdp-front #mdp-categories{padding-top:clamp(44px,4.2vw,66px)}\n#mdp-front .hp-intro{margin-bottom:30px;align-items:flex-end}\n#mdp-front #hp-saved b{font-variant-numeric:tabular-nums}\n#mdp-front #hp-saved.has-items svg{fill:#946001;color:#946001}\n#mdp-front :is(.hp-topgrid,.hp-shelf){display:grid;gap:var(--gap);grid-template-columns:repeat(2,minmax(0,1fr))}\n#mdp-front .hp-shelf{grid-template-columns:repeat(3,minmax(0,1fr));margin-top:var(--gap)}\n#mdp-front :is(.hp-tile,.hp-shot,.hp-example){display:block;position:relative;isolation:isolate;overflow:hidden;border-radius:24px;background:#2c1e12;color:white}\n#mdp-front .hp-tile{min-height:clamp(340px,29vw,425px);display:flex;flex-direction:column;justify-content:flex-end}\n#mdp-front .hp-category{display:flex;align-items:flex-end;flex:1;padding:30px;border-radius:inherit}\n#mdp-front :is(.hp-category,.hp-shot) img{position:absolute;inset:0;z-index:-2;transition:transform .6s cubic-bezier(.15,.55,.3,1)}\n#mdp-front .hp-category:before{content:\"\";position:absolute;inset:0;z-index:-1;background:linear-gradient(0deg,#0a0603f2,#100a05aa 25%,#11090526 60%,transparent 83%)}\n#mdp-front .hp-topgrid .hp-category{padding-bottom:10px}\n#mdp-front .hp-tilelabel{display:flex;justify-content:space-between;align-items:center;gap:12px;width:100%}\n#mdp-front .hp-tile strong{display:block;font-size:clamp(30px,2.77vw,45px);line-height:1.08;letter-spacing:-.037em}\n#mdp-front .hp-tile small{display:block;margin-top:10px;font-size:15px;line-height:1.35;color:#fff5e3}\n#mdp-front :is(.hp-category,.hp-shot) i{display:grid;place-items:center;border:1px solid #fff9;border-radius:50%;width:46px;height:46px;flex:none;background:#120d062e;color:#fff7dd;transition:background .25s,color .25s}\n#mdp-front .hp-brands{display:flex;align-items:center;gap:20px;padding:0 30px 17px}\n#mdp-front .hp-brands a{min-height:44px;display:flex;align-items:center;color:var(--gold);font-size:12px;letter-spacing:.035em;font-weight:700}\n#mdp-front .hp-shelf .hp-tile{min-height:clamp(260px,21vw,338px)}\n#mdp-front .hp-shelf .hp-category{padding:24px}\n#mdp-front .hp-shelf strong{font-size:clamp(28px,2.3vw,40px)}\n#mdp-front .hp-calc{position:relative;display:grid;grid-template-columns:.94fr 1.06fr;gap:6%;padding:clamp(40px,4.2vw,68px);align-items:center;border-radius:28px;background:radial-gradient(ellipse at 2% 5%,#382814,#17120c 52%,#100e0b);box-shadow:inset 0 0 0 1px #73502947}\n#mdp-front .hp-calc h2{font-size:clamp(40px,3.8vw,60px)}\n#mdp-front :is(.hp-calc,.hp-matchcopy) h2 em{display:block}\n#mdp-front .hp-calc .hp-btn{padding-inline:19px;gap:10px;font-size:15px}\n#mdp-front :is(.hp-match,.hp-process,.hp-contact){display:grid;grid-template-columns:.93fr 1.07fr;gap:6%;align-items:center}\n#mdp-front .hp-match{grid-template-columns:1fr 1.08fr}\n#mdp-front .hp-matchcopy>p,#mdp-front .hp-contact p{margin-top:20px}\n#mdp-front .hp-example{height:clamp(420px,39vw,550px)}\n#mdp-front .hp-example img{object-position:47% center}\n#mdp-front .hp-example[data-mood=walnut] img{object-position:78% center}\n#mdp-front .hp-example[data-mood=graphite] img{object-position:92% center}\n#mdp-front .hp-tones{display:flex;gap:8px;margin-top:22px;flex-wrap:wrap}\n#mdp-front [data-tone]{display:flex;align-items:center;gap:7px;font-size:14px;font-weight:600;line-height:1.2;border:1px solid var(--edge);background:#fffdf9;border-radius:40px;min-height:46px;padding:6px 15px 6px 9px}\n#mdp-front [data-tone] i{width:28px;height:28px;background:#eadcc7;border-radius:50%;box-shadow:inset 0 0 0 1px #110c031a;flex:none}\n#mdp-front [data-tone=walnut] i{background:#835030}\n#mdp-front [data-tone=graphite] i{background:#353331}\n#mdp-front [data-tone][aria-pressed=true]{border-color:#9c6d24;background:#fff1cd;box-shadow:0 0 0 1px #9c6d24}\n#mdp-front #hp-caption{font-size:15px;margin-top:17px;min-height:3.2em}\n#mdp-front .hp-match .hp-btn{margin-top:20px}\n#mdp-front .hp-process{align-items:start;border-top:1px solid var(--edge)}\n#mdp-front .hp-process h2{max-width:8.5em}\n#mdp-front .hp-process .hp-link{margin-top:20px}\n#mdp-front details{border-top:1px solid var(--edge)}\n#mdp-front details:last-child{border-bottom:1px solid var(--edge)}\n#mdp-front summary{list-style:none;display:flex;align-items:center;gap:18px;padding:23px 0;font-size:clamp(18px,1.52vw,23px);line-height:1.32;letter-spacing:-.022em}\n#mdp-front summary::-webkit-details-marker{display:none}\n#mdp-front summary span{flex:none;color:var(--bronze);font:italic 500 21px/1 var(--heading);min-width:28px}\n#mdp-front summary svg{margin-left:auto;color:var(--bronze);transition:transform .22s}\n#mdp-front details[open] svg{transform:rotate(45deg)}\n#mdp-front details p{font-size:16px;margin:-6px 30px 23px 46px;line-height:1.62}\n#mdp-front #mdp-gallery{padding-top:0}\n#mdp-front .hp-wall{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));grid-auto-rows:clamp(110px,10.5vw,154px);gap:var(--gap)}\n#mdp-front .hp-shot{grid-column:span 2;grid-row:span 2;border-radius:20px}\n#mdp-front .hp-shot:is(:first-child,:last-child){grid-column:span 3}\n#mdp-front .hp-shot i{position:absolute;bottom:14px;right:14px;width:38px;height:38px;background:#100b056e}\n#mdp-front .hp-shot svg{width:18px;height:18px}\n#mdp-front .hp-contact{align-items:start}\n#mdp-front .hp-contact .hp-btn{gap:11px;padding-inline:20px;font-size:15px}\n#mdp-front .hp-direct{display:flex;justify-content:space-between;align-items:center;gap:12px;min-height:58px;border-bottom:1px solid #86796066;font-size:17px;color:inherit}\n#mdp-front .hp-address .hp-direct svg{color:var(--gold)}\n#mdp-front .hp-address .hp-number{font:500 clamp(30px,3vw,43px)/1.2 var(--heading);letter-spacing:-.04em;padding-bottom:18px}\n#mdp-front .hp-rating{display:flex;align-items:center;gap:10px;justify-content:space-between;flex-wrap:wrap;margin-top:12px}\n#mdp-front .hp-rating .hp-direct{border:0}\n#mdp-front iframe{border:0;background:#fff;border-radius:10px}\n\n/* Навигация и окна */\n#mdp-front #mdp-side-navigation{position:fixed;top:50%;right:12px;transform:translateY(-50%);z-index:101;display:flex;flex-direction:column;align-items:center;padding:10px 0;width:31px;background:#100b05b8;border:1px solid #e8ba5a66;border-radius:30px;backdrop-filter:blur(8px)}\n#mdp-front #mdp-side-navigation a{display:grid;place-items:center;position:relative;width:32px;height:26px}\n#mdp-front #mdp-side-navigation a:before{content:\"\";width:6px;height:6px;border-radius:50%;background:#fffbf491;transition:background .22s}\n#mdp-front #mdp-side-navigation a[aria-current]:before{background:var(--gold);box-shadow:0 0 0 4px #ffda8b2b}\n#mdp-front #mdp-side-navigation a span{position:absolute;right:36px;border-radius:22px;white-space:nowrap;pointer-events:none;background:#100e0b;color:var(--gold);font-size:13px;font-weight:600;padding:7px 12px;opacity:0}\n#mdp-front #mdp-side-navigation a:is(:hover,:focus-visible) span{opacity:1}\n#mdp-front #hp-backtop{position:fixed;z-index:100;top:50%;left:0;transform:translateY(-50%);display:grid;place-items:center;width:34px;height:70px;color:var(--gold);background:#130e08cc;border:1px solid #f3cb874d;border-left:0;border-radius:0 18px 18px 0;backdrop-filter:blur(8px)}\nhtml:has(#mdp-front dialog[open]){overflow:hidden!important}\nbody:has(dialog[open],[data-mdp-cart-modal].open,.t-popup_show,#mdp-gh-mobile-panel[aria-hidden=false],#mdp-global-header-root [data-mdp-modal][aria-hidden=false]) #mdp-front :is(#hp-backtop,#mdp-side-navigation){visibility:hidden}\n#mdp-front dialog{position:fixed;inset:0;margin:auto;padding:0 30px 28px;width:min(540px,94%);max-width:none;max-height:92vh;max-height:92dvh;border:0;border-radius:28px;overscroll-behavior:contain;background:var(--paper);color:var(--ink);scrollbar-width:thin;scroll-padding-top:85px}\n#mdp-front dialog::backdrop{background:#0b0804bf;backdrop-filter:blur(6px)}\n#mdp-front .hp-cap{position:sticky;top:0;z-index:1;display:flex;align-items:center;justify-content:space-between;gap:14px;background:var(--paper);padding:18px 0}\n#mdp-front .hp-cap h3{font-size:clamp(25px,2.4vw,36px);line-height:1.16}\n#mdp-front .hp-x{order:1;background:var(--ink);color:#fff;border:0;width:44px;height:44px}\n#mdp-front .hp-tabs{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:4px;padding:5px;border-radius:26px;background:#f4ede0}\n#mdp-front .hp-tabs button{min-height:44px;border-radius:32px;text-align:center;padding:6px 9px;font-size:15px;font-weight:600}\n#mdp-front .hp-tabs [aria-pressed=true]{color:var(--gold);background:var(--ink)}\n#mdp-front dialog p{font-size:15px;line-height:1.5;margin:0 0 9px}\n#mdp-front .hp-hint{margin:18px 0 10px}\n#mdp-front .hp-choices{margin:12px 0 22px}\n#mdp-front .hp-choices a{min-height:66px;display:flex;align-items:center;justify-content:space-between;gap:16px;border-bottom:1px solid var(--edge);padding:12px 0}\n#mdp-front .hp-choices b{font-size:16px;line-height:1.3}\n#mdp-front .hp-choices svg{color:var(--bronze)}\n#mdp-front .hp-choices small{display:block;color:var(--muted);font-size:14px;margin-top:3px;line-height:1.36}\n#mdp-front [data-saved-count]{font:600 16px/1 Arial,sans-serif;color:var(--bronze);letter-spacing:normal;font-variant-numeric:tabular-nums}\n#mdp-front .hp-saved-row{display:grid;grid-template-columns:minmax(0,1fr) 44px;align-items:center;gap:14px;border-bottom:1px solid var(--edge)}\n#mdp-front .hp-saved-row a{border:0;gap:8px}\n#mdp-front .hp-remove{min-width:44px;width:44px;height:44px;color:var(--bronze);background:#fff;border-color:var(--edge);backdrop-filter:none;-webkit-backdrop-filter:none}\n#mdp-front .hp-remove svg{color:inherit;width:18px;height:18px}\n#mdp-front dialog .hp-btn{width:100%}\n#mdp-front textarea{display:block;border-radius:15px;border:1px solid var(--edge);background:white;width:100%;margin-top:15px;padding:14px;resize:vertical;font:16px/1.45 Arial,sans-serif;color:var(--ink)}\n#mdp-front #hp-photo{padding:0;background:#100e0b;color:white;width:min(1140px,94%);overflow:auto;border-radius:22px}\n#mdp-front #hp-photo img{width:100%;height:auto;max-height:calc(90vh - 106px);max-height:calc(90dvh - 106px);object-fit:contain;min-height:120px}\n#mdp-front #hp-photo .hp-x{position:absolute;top:14px;right:14px}\n#mdp-front #hp-photo .hp-toolbar{padding:14px 20px;gap:10px}\n#mdp-front .hp-description{display:flex;flex-direction:column;align-items:center;text-align:center;font-size:15px}\n#mdp-front .hp-description a{display:inline-flex;align-items:center;gap:6px;min-height:44px;color:var(--gold);font-weight:600}\n#mdp-front .hp-description a svg{width:16px;height:16px}\n#mdp-front [data-photo=\"-1\"]{order:-1}\n@media(hover:hover){\n #mdp-front .hp-btn:hover{transform:translateY(-2px);filter:brightness(1.055)}\n #mdp-front :is(.hp-round,.hp-outline):hover{background:#473723;color:#ffdd94;border-color:var(--gold)}\n #mdp-front .hp-special:hover small,#mdp-front .hp-brands a:hover{text-decoration:underline!important;text-underline-offset:5px}\n #mdp-front .hp-pin:hover i{transform:rotate(90deg)}\n #mdp-front .hp-category:hover img,#mdp-front .hp-shot:hover img{transform:scale(1.038)}\n #mdp-front .hp-category:hover i,#mdp-front .hp-shot:hover i{background:var(--gold);color:var(--ink);border-color:var(--gold)}\n #mdp-front .hp-link:hover,#mdp-front .hp-choices a:hover,#mdp-front .hp-dialog .hp-direct:hover{color:#995e09}\n #mdp-front .hp-address a:hover{color:var(--gold)}\n #mdp-front .hp-tabs button[aria-pressed=false]:hover{background:#ffe5a7}\n #mdp-front [data-tone]:hover{border-color:var(--bronze)}\n}\n@media(prefers-reduced-motion:no-preference){\n @keyframes hp-enter{from{opacity:.55;transform:translateY(7px)}to{opacity:1;transform:none}}\n #mdp-front dialog[open],#mdp-front .hp-example img{animation:hp-enter .22s ease-out}\n}\n@media(prefers-reduced-motion:reduce){#mdp-front *{transition:none!important}}\n@media(max-width:1150px){\n #mdp-front #mdp-side-navigation{display:none}\n #mdp-front .hp-lead{max-width:70%}\n #mdp-front .hp-btn{padding-inline:19px;font-size:15px;gap:10px}\n #mdp-front .hp-shelf .hp-category{padding:20px}\n #mdp-front .hp-category{padding:22px}\n #mdp-front .hp-brands{padding-inline:22px;gap:14px}\n #mdp-front .hp-topgrid .hp-tile{min-height:305px}\n #mdp-front .hp-calc{gap:4%;padding:38px}\n #mdp-front .hp-calc .hp-btn{padding-inline:14px;font-size:14px}\n #mdp-front :is(.hp-match,.hp-process,.hp-contact){gap:4%}\n #mdp-front [data-tone]{padding:6px 10px 6px 7px;font-size:13px}\n #mdp-front [data-tone] i{width:24px;height:24px}\n}\n@media(max-width:940px){\n #mdp-front{--outer:36px;--pad:54px}\n #mdp-front h1{font-size:clamp(52px,7vw,64px)}\n #mdp-front .hp-lead{max-width:77%}\n #mdp-front .hp-lead p{max-width:34ch}\n #mdp-front .hp-pin{right:1%;bottom:36%}\n #mdp-front .hp-topgrid .hp-tile{min-height:270px}\n #mdp-front .hp-brands a{font-size:11px;letter-spacing:0}\n #mdp-front .hp-tile strong{font-size:27px}\n #mdp-front .hp-tile small{font-size:14px}\n #mdp-front .hp-shelf .hp-tile{min-height:225px}\n #mdp-front .hp-shelf .hp-tilelabel{flex-direction:column-reverse;align-items:flex-start}\n #mdp-front .hp-shelf .hp-tilelabel i{position:absolute;top:14px;right:14px}\n #mdp-front .hp-shelf strong{font-size:25px}\n #mdp-front :is(.hp-calc,.hp-match,.hp-process,.hp-contact){grid-template-columns:1fr;gap:24px}\n #mdp-front :is(.hp-matchcopy,.hp-calc) h2 em{display:inline}\n #mdp-front :is(.hp-calc,.hp-matchcopy,.hp-contact) p{max-width:59ch}\n #mdp-front #hp-caption{min-height:0}\n #mdp-front .hp-process h2{max-width:none}\n #mdp-front .hp-process .hp-link{margin-top:8px}\n #mdp-front .hp-wall{grid-template-columns:repeat(2,1fr)}\n #mdp-front .hp-wall .hp-shot{grid-column:span 1}\n #mdp-front .hp-example{height:auto;aspect-ratio:1.65}\n #mdp-front .hp-meter i{width:55px}\n #mdp-front .hp-special small{display:none}\n #mdp-front #hp-backtop{width:26px;height:52px}\n}\n@media(min-width:701px) and (max-width:780px){\n #mdp-front .hp-lead :is(h1,.hp-kicker,p){max-width:395px}\n #mdp-front .hp-pin{bottom:51%;font-size:12px}\n}\n@media(max-width:700px){\n #mdp-front{--outer:24px;--pad:46px;--gap:13px}\n #mdp-front .hp-hero{min-height:clamp(650px,89svh,840px);padding-top:calc(var(--mdp-header-height,76px) + 205px);justify-content:flex-end}\n #mdp-front .hp-scenes:after{background:linear-gradient(180deg,#1009035e,transparent 23%,#110b0422 28%,#0d08049c 44%,#0b0703ce 62%,#070503f5 93%)}\n #mdp-front .hp-scenes img{object-position:77% center}\n #mdp-front .hp-lead{max-width:100%;padding-bottom:26px;margin:0}\n #mdp-front .hp-pin{font-size:12px;line-height:1.18;gap:8px;padding:5px 12px 5px 6px;min-height:43px;right:0;top:calc(var(--mdp-header-height,76px) + 119px);bottom:auto}\n #mdp-front .hp-pin i{width:26px;height:26px}\n #mdp-front .hp-pin svg{width:16px;height:16px}\n #mdp-front .hp-lead .hp-kicker{margin-bottom:13px;text-shadow:0 1px 5px #140b00}\n #mdp-front .hp-kicker{font-size:10px;letter-spacing:.13em;gap:9px;margin-bottom:10px}\n #mdp-front .hp-kicker:before{width:24px}\n #mdp-front h1{font-size:clamp(42px,11.65vw,66px);line-height:1.04}\n #mdp-front h2{font-size:clamp(33px,8.5vw,47px);line-height:1.12}\n #mdp-front .hp-lead p{font-size:16px;margin-top:16px;max-width:37ch;line-height:1.43}\n #mdp-front .hp-actions{gap:9px;margin-top:22px}\n #mdp-front .hp-lead .hp-actions{display:grid;grid-template-columns:1fr}\n #mdp-front .hp-btn{min-height:50px}\n #mdp-front .hp-bar{min-height:76px;gap:8px}\n #mdp-front .hp-round{width:43px;height:43px}\n #mdp-front .hp-control{gap:6px}\n #mdp-front .hp-meter{display:none}\n #mdp-front .hp-special{font-size:13px;gap:7px;line-height:1.28}\n #mdp-front .hp-special span{font-size:14px}\n #mdp-front .hp-special svg:first-child{width:20px;height:20px}\n #mdp-front .hp-special svg:last-child{width:14px}\n #mdp-front .hp-intro{margin-bottom:22px;gap:12px;align-items:center}\n #mdp-front .hp-intro h2{text-wrap:initial}\n #mdp-front #hp-saved{font-size:0;gap:0;flex:none;padding:6px 12px;min-height:44px;align-self:flex-end}\n #mdp-front #hp-saved b{font-size:14px;margin-left:6px}\n #mdp-front :is(.hp-topgrid,.hp-shelf){grid-template-columns:1fr}\n #mdp-front :is(.hp-tile,.hp-example){border-radius:20px}\n #mdp-front .hp-topgrid .hp-tile{min-height:clamp(226px,63vw,330px)}\n #mdp-front .hp-shelf .hp-tile{min-height:clamp(172px,46vw,256px)}\n #mdp-front .hp-tile strong,#mdp-front .hp-shelf strong{font-size:clamp(23px,6.6vw,35px)}\n #mdp-front .hp-tile small{font-size:13px;margin-top:7px}\n #mdp-front .hp-category,#mdp-front .hp-shelf .hp-category{padding:18px}\n #mdp-front .hp-tilelabel{gap:8px}\n #mdp-front .hp-topgrid .hp-category{padding-bottom:3px}\n #mdp-front .hp-brands{gap:16px;padding:0 18px 7px}\n #mdp-front .hp-brands a{font-size:11px}\n #mdp-front .hp-shelf .hp-tilelabel{flex-direction:row;align-items:center}\n #mdp-front .hp-shelf .hp-tilelabel i{position:static}\n #mdp-front .hp-category i{width:38px;height:38px}\n #mdp-front .hp-calc{padding:30px 22px;gap:16px;border-radius:21px}\n #mdp-front .hp-calc h2{font-size:clamp(33px,8.3vw,42px)}\n #mdp-front .hp-calc .hp-actions{display:grid;grid-template-columns:1fr}\n #mdp-front p,#mdp-front .hp-calc p{font-size:15px;line-height:1.55}\n #mdp-front .hp-match{display:flex;flex-direction:column;align-items:stretch;gap:18px}\n #mdp-front .hp-matchcopy{display:contents}\n #mdp-front .hp-matchcopy .hp-kicker{margin-bottom:-10px}\n #mdp-front .hp-matchcopy>p{margin-top:0}\n #mdp-front .hp-tones{gap:6px;flex-wrap:nowrap;margin-top:0}\n #mdp-front [data-tone]{flex:1;justify-content:center;gap:6px;font-size:13px;padding:6px 5px;min-height:44px}\n #mdp-front [data-tone] i{width:20px;height:20px}\n #mdp-front .hp-example{aspect-ratio:1.13}\n #mdp-front #hp-caption{margin-top:0;order:1}\n #mdp-front .hp-matchcopy .hp-btn{margin:0;order:2}\n #mdp-front .hp-process{gap:14px}\n #mdp-front summary{gap:10px;padding:19px 0;font-size:17px}\n #mdp-front details p{font-size:15px;margin-left:38px;margin-right:4px}\n #mdp-front #mdp-gallery .hp-intro{align-items:flex-start;flex-direction:column;gap:6px;margin-bottom:14px}\n #mdp-front .hp-wall{grid-auto-rows:clamp(70px,16vw,110px);gap:10px}\n #mdp-front .hp-shot{border-radius:16px}\n #mdp-front .hp-shot i{width:32px;height:32px;right:9px;bottom:9px}\n #mdp-front .hp-shot svg{width:15px;height:15px}\n #mdp-front .hp-contact .hp-btn{font-size:14px;gap:8px;padding:10px 15px}\n #mdp-front .hp-address .hp-direct{font-size:16px}\n #mdp-front .hp-address .hp-number{font-size:30px}\n #mdp-front .hp-rating{gap:2px}\n #mdp-front .hp-rating .hp-direct{font-size:14px;gap:4px}\n #mdp-front .hp-rating .hp-direct svg{width:16px}\n #mdp-front #hp-backtop{width:22px;height:52px}\n #mdp-front dialog{padding:0 18px 20px;border-radius:22px}\n #mdp-front .hp-cap{padding:13px 0;gap:5px}\n #mdp-front .hp-cap h3{font-size:clamp(24px,6.5vw,32px)}\n #mdp-front .hp-tabs button{font-size:13px;padding:7px 2px}\n #mdp-front .hp-choices b{font-size:15px}\n #mdp-front .hp-choices small{font-size:13px}\n #mdp-front #hp-photo .hp-x{top:8px;right:8px}\n #mdp-front #hp-photo .hp-toolbar{padding:12px 8px;gap:6px}\n #mdp-front .hp-description{font-size:13px;line-height:1.34}\n #mdp-front .hp-description a{font-size:13px;gap:5px}\n #mdp-front .hp-description a svg{display:none}\n #mdp-front #hp-photo img{max-height:calc(89dvh - 155px)}\n}\n@media(min-width:535px) and (max-width:700px){\n #mdp-front .hp-lead .hp-actions{grid-template-columns:auto auto;justify-content:start}\n #mdp-front .hp-calc .hp-actions{grid-template-columns:auto auto;justify-content:start}\n}\n@media(max-width:404px){\n #mdp-front .hp-contact .hp-actions{display:grid;grid-template-columns:1fr}\n #mdp-front .hp-brands{gap:13px}\n #mdp-front .hp-brands a{font-size:10px}\n #mdp-front .hp-special svg:last-child{display:none}\n #mdp-front .hp-special span{font-size:13px}\n #mdp-front .hp-intro h2{font-size:clamp(27px,7.8vw,33px)}\n #mdp-front [data-tone]{font-size:12px;gap:4px}\n #mdp-front [data-tone] i{width:16px;height:16px}\n}\n@media(max-width:355px){\n #mdp-front{--outer:19px}\n #mdp-front #hp-saved{padding-inline:10px}\n #mdp-front .hp-brands{gap:10px;padding-inline:13px}\n #mdp-front .hp-tabs button{font-size:12px}\n #mdp-front .hp-special span{font-size:12px}\n #mdp-front #hp-backtop{width:18px}\n #mdp-front .hp-category{padding-inline:13px}\n}\n\n\n#mdp-front dialog .hp-x{width:44px;height:44px;min-height:44px;display:grid;place-items:center}\n#mdp-front .hp-btn{font-size:15px}\n@media(max-width:820px){#mdp-front dialog{border-radius:22px}}\n@media(max-width:720px){#mdp-front .hp-btn{min-height:48px;font-size:14px}}\n";document.head.append(sheet);
const markup="\n<section class=\"hp-width hp-section\" id=\"mdp-categories\" aria-labelledby=\"mdp-title-c\">\n <div class=\"hp-intro\"><div><div class=\"hp-kicker\">Каталог</div><h2 id=\"mdp-title-c\">Выберите раздел</h2></div>\n <button type=\"button\" id=\"hp-saved\" aria-label=\"Избранное\" class=\"hp-btn hp-light\"><svg aria-hidden=\"true\" focusable=\"false\"><use href=\"#hp-i-heart\"/></svg>Избранное <b>0</b></button></div>\n <div class=\"hp-topgrid\"><article class=\"hp-tile\" id=\"mdp-interior-picker\">\n  <a class=\"hp-category\" href=\"https://magazin-dveri-i-pola.ru/mezhkomnatnye-dveri\"><img data-home-src=\"@asset/interior.webp\" sizes=\"(max-width:700px) 90vw, min(46vw, 600px)\" data-home-set=\"@asset/interior-small.webp 600w, @asset/interior.webp 1024w\" data-origin=\"https://static.tildacdn.com/tila3237-3238-4864-a233-303338653037/____.png\" alt=\"Светлые двери в современном интерьере\" loading=\"lazy\" decoding=\"async\" width=\"800\" height=\"450\">\n   <span class=\"hp-tilelabel\"><span><strong>Межкомнатные двери</strong><small>Модели, цвета и расчёт комплекта</small></span><i><svg aria-hidden=\"true\" focusable=\"false\"><use href=\"#hp-i-out\"/></svg></i></span>\n  </a><div class=\"hp-brands\"><a href=\"https://magazin-dveri-i-pola.ru/albero\">ALBERO</a><a href=\"https://magazin-dveri-i-pola.ru/utdoors\">UTDOORS</a><a href=\"https://magazin-dveri-i-pola.ru/vfd\">ВФД</a></div>\n </article><article class=\"hp-tile\" id=\"mdp-entrance-picker\">\n  <a class=\"hp-category\" href=\"https://magazin-dveri-i-pola.ru/vhodnye-dveri\"><img data-home-src=\"@asset/entrance.webp\" sizes=\"(max-width:700px) 90vw, min(46vw, 600px)\" data-home-set=\"@asset/entrance-small.webp 800w, @asset/entrance.webp 1672w\" data-origin=\"https://static.tildacdn.com/tila6430-3765-4566-b132-323430613038/9b1d2291-b35b-4cb6-9.png\" alt=\"Входная дверь в загородном доме\" loading=\"lazy\" decoding=\"async\" width=\"800\" height=\"450\">\n   <span class=\"hp-tilelabel\"><span><strong>Входные двери</strong><small>Готовые двери и конструкторы</small></span><i><svg aria-hidden=\"true\" focusable=\"false\"><use href=\"#hp-i-out\"/></svg></i></span>\n  </a><div class=\"hp-brands\"><a href=\"https://magazin-dveri-i-pola.ru/vh-utdoors\">UTDOORS</a><a href=\"https://magazin-dveri-i-pola.ru/cmdoors\">COMMAND DOORS</a><a href=\"https://magazin-dveri-i-pola.ru/vandraft\">VANDRAFT</a></div>\n </article></div>\n <div class=\"hp-shelf\" id=\"mdp-flooring\"><article class=\"hp-tile\" id=\"mdp-flooring-picker\">\n  <a class=\"hp-category\" href=\"https://magazin-dveri-i-pola.ru/laminat\"><img data-home-src=\"@asset/laminate.webp\" sizes=\"(max-width:700px) 90vw, min(30vw, 390px)\" data-home-set=\"@asset/laminate-small.webp 800w, @asset/laminate.webp 1672w\" data-origin=\"https://static.tildacdn.com/tila3631-3830-4464-b530-366431396162/____.png\" alt=\"Дубовый оттенок ламината в гостиной\" loading=\"lazy\" decoding=\"async\" width=\"800\" height=\"450\">\n   <span class=\"hp-tilelabel\"><span><strong>Ламинат</strong><small>Расчёт пачек и подложки</small></span><i><svg aria-hidden=\"true\" focusable=\"false\"><use href=\"#hp-i-out\"/></svg></i></span>\n  </a>\n </article><article class=\"hp-tile\" id=\"mdp-linoleum\">\n  <a class=\"hp-category\" href=\"https://magazin-dveri-i-pola.ru/linoleum\"><img data-home-src=\"@asset/linoleum.webp\" sizes=\"(max-width:700px) 90vw, min(30vw, 390px)\" data-home-set=\"@asset/linoleum-small.webp 600w, @asset/linoleum.webp 1024w\" data-origin=\"https://static.tildacdn.com/tila3866-3133-4563-a562-336238393335/____.png\" alt=\"Светлый линолеум под дерево\" loading=\"lazy\" decoding=\"async\" width=\"800\" height=\"450\">\n   <span class=\"hp-tilelabel\"><span><strong>Линолеум</strong><small>Выбор ширины рулона</small></span><i><svg aria-hidden=\"true\" focusable=\"false\"><use href=\"#hp-i-out\"/></svg></i></span>\n  </a>\n </article><article class=\"hp-tile\" id=\"mdp-furnitura\">\n  <a class=\"hp-category\" href=\"https://magazin-dveri-i-pola.ru/furnitura\"><img data-home-src=\"@asset/hardware.webp\" sizes=\"(max-width:700px) 90vw, min(30vw, 390px)\" data-home-set=\"@asset/hardware-small.webp 600w, @asset/hardware.webp 1024w\" data-origin=\"https://static.tildacdn.com/tila3864-6234-4333-a439-396363343764/_____.png\" alt=\"Дверные ручки из металла\" loading=\"lazy\" decoding=\"async\" width=\"800\" height=\"450\">\n   <span class=\"hp-tilelabel\"><span><strong>Фурнитура</strong><small>Ручки, петли и замки</small></span><i><svg aria-hidden=\"true\" focusable=\"false\"><use href=\"#hp-i-out\"/></svg></i></span>\n  </a>\n </article></div>\n</section>\n<section id=\"mdp-estimate\" class=\"hp-width hp-calc\" aria-labelledby=\"hp-quote\">\n <div><div class=\"hp-kicker\">Расчёт стоимости</div><h2 id=\"hp-quote\">Сколько стоит <em>комплект?</em></h2></div>\n <div><p>Выберите модель и укажите размеры в карточке. Добавьте двери, покрытие и фурнитуру в общую корзину. Оттуда можно отправить весь список Александру.</p>\n <div class=\"hp-actions\"><button type=\"button\" class=\"hp-btn hp-gold\" data-picker=\"calc\"><svg aria-hidden=\"true\" focusable=\"false\"><use href=\"#hp-i-calc\"/></svg>Рассчитать стоимость</button>\n <button type=\"button\" class=\"hp-btn hp-outline\" data-basket><svg aria-hidden=\"true\" focusable=\"false\"><use href=\"#hp-i-bag\"/></svg><span>Корзина</span></button></div></div>\n</section>\n<section class=\"hp-width hp-section hp-match\" id=\"mdp-why\" aria-labelledby=\"mdp-title-w\">\n <div class=\"hp-matchcopy\"><div class=\"hp-kicker\">Подбор по фото</div>\n <h2 id=\"mdp-title-w\">Двери и пол <em>в одном стиле</em></h2>\n <p>Выберите оттенок двери и посмотрите, как он сочетается с полом и ручками.</p>\n <div class=\"hp-tones\" role=\"group\" aria-label=\"Оттенок двери\"><button type=\"button\" data-tone=\"milk\" data-origin=\"https://static.tildacdn.com/tila3763-3632-4133-b332-316334383332/____-2.png\" data-tip=\"Светлая дверь со стеклом, пол под натуральный камень и латунные ручки.\" aria-pressed=\"true\"><i></i>Молочный</button><button type=\"button\" data-tone=\"walnut\" data-origin=\"https://static.tildacdn.com/tila3537-6336-4132-a335-666235386439/____-3.png\" data-tip=\"Дверь в оттенке ореха, светлый бежевый пол и бронзовые ручки.\" aria-pressed=\"false\"><i></i>Орех</button><button type=\"button\" data-tone=\"graphite\" data-origin=\"https://static.tildacdn.com/tila6534-3436-4562-a537-653033626230/___.png\" data-tip=\"Графитовая дверь, пол под тёплый дуб и чёрные матовые ручки.\" aria-pressed=\"false\"><i></i>Графит</button></div>\n <p id=\"hp-caption\" aria-live=\"polite\"></p>\n <a class=\"hp-btn hp-dark\" href=\"https://t.me/Van_Aleksandr_Z\" target=\"_blank\" rel=\"noopener noreferrer\" data-match>Обсудить в Telegram <svg aria-hidden=\"true\" focusable=\"false\"><use href=\"#hp-i-out\"/></svg></a>\n </div>\n <div class=\"hp-example\" data-mood=\"milk\"><img data-home-src=\"@asset/milk.webp\" data-origin=\"https://static.tildacdn.com/tila3763-3632-4133-b332-316334383332/____-2.png\" alt=\"Молочная дверь со стеклом и латунной ручкой\" loading=\"lazy\" decoding=\"async\" width=\"800\" height=\"450\"></div>\n</section>\n<section class=\"hp-width hp-section hp-process\" id=\"mdp-process\" aria-labelledby=\"mdp-title-p\">\n <div><div class=\"hp-kicker\">От замера до гарантии</div><h2 id=\"mdp-title-p\">Как мы работаем</h2>\n <a class=\"hp-link\" href=\"tel:+79168371959\">Обсудить заказ <svg aria-hidden=\"true\" focusable=\"false\"><use href=\"#hp-i-phone\"/></svg></a></div>\n <div class=\"hp-steps\"><details open><summary><span>01</span>Подбор по фото и размерам<svg aria-hidden=\"true\" focusable=\"false\"><use href=\"#hp-i-plus\"/></svg></summary><p>Пришлите фото комнаты или проёма и укажите город. Александр предложит двери, покрытие и ручки в подходящих оттенках и под ваш бюджет.</p></details>\n<details><summary><span>02</span>Замер<svg aria-hidden=\"true\" focusable=\"false\"><use href=\"#hp-i-plus\"/></svg></summary><p>Для первого расчёта достаточно примерных размеров. Если нужен точный замер, согласуем время выезда.</p></details>\n<details><summary><span>03</span>Расчёт комплекта<svg aria-hidden=\"true\" focusable=\"false\"><use href=\"#hp-i-plus\"/></svg></summary><p>К дверям подберём коробки, наличники и фурнитуру. Для пола рассчитаем количество материала с учётом раскладки. Отдельно укажем стоимость товаров, доставки и монтажа.</p></details>\n<details><summary><span>04</span>Доставка<svg aria-hidden=\"true\" focusable=\"false\"><use href=\"#hp-i-plus\"/></svg></summary><p>Согласуем стоимость и сроки, оформим заказ напрямую у фабрики и привезём по указанному адресу.</p></details>\n<details><summary><span>05</span>Монтаж и гарантия<svg aria-hidden=\"true\" focusable=\"false\"><use href=\"#hp-i-plus\"/></svg></summary><p>Если нужна установка, организуем монтаж. После приёмки заказа останемся на связи по вопросам гарантии.</p></details></div>\n</section>\n<section class=\"hp-width hp-section\" id=\"mdp-gallery\" aria-labelledby=\"mdp-title-g\">\n <div class=\"hp-intro\"><div><div class=\"hp-kicker\">Галерея</div><h2 id=\"mdp-title-g\">Идеи для интерьера</h2></div><button type=\"button\" class=\"hp-link\" data-chat=\"design\">Подобрать сочетание <svg aria-hidden=\"true\" focusable=\"false\"><use href=\"#hp-i-out\"/></svg></button></div>\n <div class=\"hp-wall\"><a class=\"hp-shot\" href=\"https://static.tildacdn.com/tila6366-3663-4035-a339-623434313036/______.png\" data-shot=\"kitchen\" aria-label=\"Увеличить фото. Кухня-гостиная в тёплых тонах\"><img data-home-src=\"@asset/kitchen-small.webp\" data-origin=\"https://static.tildacdn.com/tila6366-3663-4035-a339-623434313036/______.png\" alt=\"Кухня-гостиная в тёплых тонах\" loading=\"lazy\" decoding=\"async\" width=\"800\" height=\"450\"><i><svg aria-hidden=\"true\" focusable=\"false\"><use href=\"#hp-i-zoom\"/></svg></i></a>\n<a class=\"hp-shot\" href=\"https://static.tildacdn.com/tila6336-6364-4833-b434-653934636261/_____.png\" data-shot=\"wood\" aria-label=\"Увеличить фото. Светлое дерево и тёмная стена\"><img data-home-src=\"@asset/wood-small.webp\" data-origin=\"https://static.tildacdn.com/tila6336-6364-4833-b434-653934636261/_____.png\" alt=\"Светлое дерево и тёмная стена\" loading=\"lazy\" decoding=\"async\" width=\"800\" height=\"450\"><i><svg aria-hidden=\"true\" focusable=\"false\"><use href=\"#hp-i-zoom\"/></svg></i></a>\n<a class=\"hp-shot\" href=\"https://static.tildacdn.com/tila3265-6335-4761-b866-633539646530/____.png\" data-shot=\"bedroom\" aria-label=\"Увеличить фото. Спальня с деревянными панелями\"><img data-home-src=\"@asset/bedroom-small.webp\" data-origin=\"https://static.tildacdn.com/tila3265-6335-4761-b866-633539646530/____.png\" alt=\"Спальня с деревянными панелями\" loading=\"lazy\" decoding=\"async\" width=\"800\" height=\"450\"><i><svg aria-hidden=\"true\" focusable=\"false\"><use href=\"#hp-i-zoom\"/></svg></i></a>\n<a class=\"hp-shot\" href=\"https://static.tildacdn.com/tila3531-3265-4466-a630-313830373162/___.png\" data-shot=\"office\" aria-label=\"Увеличить фото. Светлый пол и ореховая мебель в кабинете\"><img data-home-src=\"@asset/office-small.webp\" data-origin=\"https://static.tildacdn.com/tila3531-3265-4466-a630-313830373162/___.png\" alt=\"Светлый пол и ореховая мебель в кабинете\" loading=\"lazy\" decoding=\"async\" width=\"800\" height=\"450\"><i><svg aria-hidden=\"true\" focusable=\"false\"><use href=\"#hp-i-zoom\"/></svg></i></a>\n<a class=\"hp-shot\" href=\"https://static.tildacdn.com/tila3132-3135-4131-b437-343334656234/_____.png\" data-shot=\"stone\" aria-label=\"Увеличить фото. Гостиная с отделкой под камень\"><img data-home-src=\"@asset/stone-small.webp\" data-origin=\"https://static.tildacdn.com/tila3132-3135-4131-b437-343334656234/_____.png\" alt=\"Гостиная с отделкой под камень\" loading=\"lazy\" decoding=\"async\" width=\"800\" height=\"450\"><i><svg aria-hidden=\"true\" focusable=\"false\"><use href=\"#hp-i-zoom\"/></svg></i></a>\n<a class=\"hp-shot\" href=\"https://static.tildacdn.com/tila6534-3436-4562-a537-653033626230/___.png\" data-shot=\"graphite\" aria-label=\"Увеличить фото. Контрастная дверь и тёплая подсветка\"><img data-home-src=\"@asset/graphite-small.webp\" data-origin=\"https://static.tildacdn.com/tila6534-3436-4562-a537-653033626230/___.png\" alt=\"Контрастная дверь и тёплая подсветка\" loading=\"lazy\" decoding=\"async\" width=\"800\" height=\"450\"><i><svg aria-hidden=\"true\" focusable=\"false\"><use href=\"#hp-i-zoom\"/></svg></i></a>\n</div>\n</section>\n<section id=\"mdp-personal-contacts\" aria-labelledby=\"mdp-title-t\"><div class=\"hp-width hp-section hp-contact\">\n <div><div class=\"hp-kicker\">Контакты</div><h2 id=\"mdp-title-t\">Обсудим <em>ваш проект?</em></h2>\n <p>Я Александр. Пришлите фото комнаты или размеры проёма. Предложу варианты под ваш бюджет и рассчитаю стоимость.</p>\n <div class=\"hp-actions\"><a class=\"hp-btn hp-gold\" href=\"https://t.me/Van_Aleksandr_Z\" target=\"_blank\" rel=\"noopener noreferrer\">Написать в Telegram<svg aria-hidden=\"true\" focusable=\"false\"><use href=\"#hp-i-out\"/></svg></a><a class=\"hp-btn hp-outline\" href=\"tel:+79168371959\"><svg aria-hidden=\"true\" focusable=\"false\"><use href=\"#hp-i-phone\"/></svg>Позвонить</a></div></div>\n <div class=\"hp-address\"><a class=\"hp-direct hp-number\" href=\"tel:+79168371959\">8 916 837-19-59 <svg aria-hidden=\"true\" focusable=\"false\"><use href=\"#hp-i-phone\"/></svg></a><a class=\"hp-direct\" href=\"https://max.ru/u/f9LHodD0cOJnULMDpP8cQ94MxKoKKh0OWurhBWiEcGwXCg6Bmn4XB3pjXRQ\" target=\"_blank\" rel=\"noopener noreferrer\">Написать в MAX<svg aria-hidden=\"true\" focusable=\"false\"><use href=\"#hp-i-out\"/></svg></a><a class=\"hp-direct\" href=\"https://vk.ru/van.aleksandr\" target=\"_blank\" rel=\"noopener noreferrer\">Написать во ВКонтакте<svg aria-hidden=\"true\" focusable=\"false\"><use href=\"#hp-i-out\"/></svg></a><a class=\"hp-direct\" href=\"mailto:VanAleksandrr@yandex.ru\">VanAleksandrr@yandex.ru<svg aria-hidden=\"true\" focusable=\"false\"><use href=\"#hp-i-out\"/></svg></a>\n <div class=\"hp-rating\"><a class=\"hp-direct\" href=\"https://yandex.ru/maps/org/52869515102/reviews/\" target=\"_blank\" rel=\"noopener noreferrer\">Отзывы на Яндексе<svg aria-hidden=\"true\" focusable=\"false\"><use href=\"#hp-i-out\"/></svg></a>\n <iframe src=\"https://yandex.ru/sprav/widget/rating-badge/52869515102?type=rating\" title=\"Рейтинг магазина на Яндексе\" loading=\"lazy\" width=\"150\" height=\"50\"></iframe></div></div>\n</div></section>\n<nav id=\"mdp-side-navigation\" aria-label=\"Разделы страницы\"><a href=\"#mdp-home\" aria-label=\"Главная\"><span>Главная</span></a><a href=\"#mdp-categories\" aria-label=\"Каталог\"><span>Каталог</span></a><a href=\"#mdp-estimate\" aria-label=\"Расчёт\"><span>Расчёт</span></a><a href=\"#mdp-why\" aria-label=\"Подбор по фото\"><span>Подбор по фото</span></a><a href=\"#mdp-process\" aria-label=\"Как работаем\"><span>Как работаем</span></a><a href=\"#mdp-gallery\" aria-label=\"Интерьеры\"><span>Интерьеры</span></a><a href=\"#mdp-personal-contacts\" aria-label=\"Контакты\"><span>Контакты</span></a></nav>\n<button type=\"button\" id=\"hp-backtop\" aria-label=\"Наверх\" hidden><svg aria-hidden=\"true\" focusable=\"false\"><use href=\"#hp-i-up\"/></svg></button>\n<dialog id=\"hp-select\" class=\"hp-dialog\" aria-labelledby=\"hp-choose-title\">\n <div class=\"hp-cap\"><button type=\"button\" class=\"hp-round hp-x\" data-exit autofocus aria-label=\"Закрыть выбор\"><svg aria-hidden=\"true\" focusable=\"false\"><use href=\"#hp-i-close\"/></svg></button><h3 id=\"hp-choose-title\"></h3></div>\n <div class=\"hp-tabs\" role=\"group\" aria-label=\"Категория\"></div>\n <p class=\"hp-hint\"></p><div class=\"hp-choices\"></div>\n <button type=\"button\" class=\"hp-btn hp-dark\" data-chat=\"estimate\"><svg aria-hidden=\"true\" focusable=\"false\"><use href=\"#hp-i-chat\"/></svg>Помощь с расчётом</button>\n</dialog>\n<dialog id=\"hp-chat\" class=\"hp-dialog\" aria-labelledby=\"hp-chat-title\">\n <div class=\"hp-cap\"><button type=\"button\" class=\"hp-round hp-x\" data-exit autofocus aria-label=\"Закрыть контакты\"><svg aria-hidden=\"true\" focusable=\"false\"><use href=\"#hp-i-close\"/></svg></button><h3 id=\"hp-chat-title\">Чат с Александром</h3></div>\n <p>Для MAX и ВКонтакте скопируйте сообщение и вставьте его в чат.</p>\n <textarea rows=\"3\" aria-label=\"Сообщение менеджеру\" maxlength=\"800\"></textarea>\n <button type=\"button\" class=\"hp-link\" data-clipboard><svg aria-hidden=\"true\" focusable=\"false\"><use href=\"#hp-i-copy\"/></svg><span aria-live=\"polite\">Скопировать текст</span></button>\n <a class=\"hp-direct\" href=\"https://t.me/Van_Aleksandr_Z\" target=\"_blank\" rel=\"noopener noreferrer\">Telegram<svg aria-hidden=\"true\" focusable=\"false\"><use href=\"#hp-i-out\"/></svg></a><a class=\"hp-direct\" href=\"https://max.ru/u/f9LHodD0cOJnULMDpP8cQ94MxKoKKh0OWurhBWiEcGwXCg6Bmn4XB3pjXRQ\" target=\"_blank\" rel=\"noopener noreferrer\">MAX<svg aria-hidden=\"true\" focusable=\"false\"><use href=\"#hp-i-out\"/></svg></a><a class=\"hp-direct\" href=\"https://vk.ru/van.aleksandr\" target=\"_blank\" rel=\"noopener noreferrer\">ВКонтакте<svg aria-hidden=\"true\" focusable=\"false\"><use href=\"#hp-i-out\"/></svg></a><a class=\"hp-direct\" href=\"tel:+79168371959\">8 916 837-19-59 <svg aria-hidden=\"true\" focusable=\"false\"><use href=\"#hp-i-phone\"/></svg></a>\n</dialog>\n<dialog id=\"hp-favorites\" class=\"hp-dialog\" aria-labelledby=\"hp-fav-title\">\n <div class=\"hp-cap\"><button type=\"button\" class=\"hp-round hp-x\" data-exit autofocus aria-label=\"Закрыть избранное\"><svg aria-hidden=\"true\" focusable=\"false\"><use href=\"#hp-i-close\"/></svg></button><h3 id=\"hp-fav-title\">Избранное <span data-saved-count></span></h3></div>\n <p role=\"status\"></p><div class=\"hp-choices\"></div><button type=\"button\" class=\"hp-btn hp-dark\" data-catalog>К каталогу <svg aria-hidden=\"true\" focusable=\"false\"><use href=\"#hp-i-right\"/></svg></button>\n <template id=\"hp-remove-template\"><button type=\"button\" class=\"hp-round hp-remove\" title=\"Удалить из избранного\"><svg aria-hidden=\"true\" focusable=\"false\" viewBox=\"0 0 24 24\"><path d=\"M3 6h18M9 6V3h6v3M5 6l1 14a1 1 0 0 0 1 1h10a1 1 0 0 0 1-1l1-14M10 10v7m4-7v7\"/></svg></button></template>\n</dialog>\n<dialog id=\"hp-photo\" class=\"hp-dialog\" aria-label=\"Фото интерьера\">\n <button type=\"button\" class=\"hp-round hp-x\" data-exit autofocus aria-label=\"Закрыть фото\"><svg aria-hidden=\"true\" focusable=\"false\"><use href=\"#hp-i-close\"/></svg></button><img alt=\"\">\n <div class=\"hp-toolbar\"><div class=\"hp-description\"><span aria-live=\"polite\"></span><a target=\"_blank\" rel=\"noopener noreferrer\" href=\"https://t.me/Van_Aleksandr_Z\">Хочу похожий интерьер <svg aria-hidden=\"true\" focusable=\"false\"><use href=\"#hp-i-out\"/></svg></a></div><button class=\"hp-round\" type=\"button\" data-photo=\"-1\" aria-label=\"Предыдущее фото\"><svg aria-hidden=\"true\" focusable=\"false\"><use href=\"#hp-i-left\"/></svg></button><button class=\"hp-round\" type=\"button\" data-photo=\"1\" aria-label=\"Следующее фото\"><svg aria-hidden=\"true\" focusable=\"false\"><use href=\"#hp-i-right\"/></svg></button></div>\n</dialog>\n";
   const template=document.createElement('template');
   template.innerHTML=markup.replaceAll('@asset/',path('media/'));
   root.addEventListener('error',e=>{
     const node=e.target;
     if(node.tagName!=='IMG'||node.id==='hp-first')return;
     const original=node.dataset.origin;
     if(original&&node.src!==original){
       node.closest('picture')?.querySelector('source')?.remove();
       node.removeAttribute('srcset');node.src=original;
     }else node.hidden=true;
   },true);
const svg=document.createElement("template");svg.innerHTML="<svg width=\"0\" height=\"0\" class=\"hp-defs\" aria-hidden=\"true\"><symbol viewBox=\"0 0 24 24\" id=\"hp-i-right\"><path d=\"M4 12h16m-7-7 7 7-7 7\"/></symbol><symbol viewBox=\"0 0 24 24\" id=\"hp-i-left\"><path d=\"M20 12H4m7-7-7 7 7 7\"/></symbol><symbol viewBox=\"0 0 24 24\" id=\"hp-i-out\"><path d=\"M5 19 19 5M5 5h14v14\"/></symbol><symbol viewBox=\"0 0 24 24\" id=\"hp-i-up\"><path d=\"M12 20V4m-7 7 7-7 7 7\"/></symbol><symbol viewBox=\"0 0 24 24\" id=\"hp-i-down\"><path d=\"M12 4v16m7-7-7 7-7-7\"/></symbol><symbol viewBox=\"0 0 24 24\" id=\"hp-i-plus\"><path d=\"M5 12h14M12 5v14\"/></symbol><symbol viewBox=\"0 0 24 24\" id=\"hp-i-close\"><path d=\"M5 5l14 14M19 5 5 19\"/></symbol><symbol viewBox=\"0 0 24 24\" id=\"hp-i-heart\"><path d=\"M12 21 3.8 13A6 6 0 1 1 12 4.8 6 6 0 1 1 20.2 13Z\"/></symbol><symbol viewBox=\"0 0 24 24\" id=\"hp-i-chat\"><path d=\"M19 3a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H9l-6 4V5a2 2 0 0 1 2-2ZM8 9h8m-8 4h5\"/></symbol><symbol viewBox=\"0 0 24 24\" id=\"hp-i-bag\"><path d=\"M4 8h16l1 13H3L4 8Zm4 0V6a4 4 0 0 1 8 0v2\"/></symbol><symbol viewBox=\"0 0 24 24\" id=\"hp-i-phone\"><path d=\"M7.5 3h-3A1.5 1.5 0 0 0 3 4.7 18 18 0 0 0 19.3 21a1.5 1.5 0 0 0 1.7-1.5v-3L16 14l-2.1 2.1A15 15 0 0 1 8 10.2L10 8 7.5 3Z\"/></symbol><symbol viewBox=\"0 0 24 24\" id=\"hp-i-copy\"><path d=\"M9 9h12v12H9zM5 15H3V3h12v2\"/></symbol><symbol viewBox=\"0 0 24 24\" id=\"hp-i-calc\"><path d=\"M6 2h12a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2ZM8 6h8v3H8zM8 13h.2M12 13h.2m3.8 0h.2M8 17h.2M12 17h.2m3.8 0h.2\"/></symbol><symbol viewBox=\"0 0 24 24\" id=\"hp-i-gift\"><path d=\"M3 9h18v4H3zM5 13v8h14v-8M12 9v12m0-12C12 3 6 1 6 5.5 6 9 10 9 12 9Zm0 0c0-6 6-8 6-3.5S14 9 12 9Z\"/></symbol><symbol viewBox=\"0 0 24 24\" id=\"hp-i-zoom\"><path d=\"M4 10V4h6m4 0h6v6m-16 4v6h6m4 0h6v-6\"/></symbol></svg>\n";
for(const sym of svg.content.querySelectorAll("symbol"))if(!document.getElementById(sym.id))$(".hp-defs").append(sym);
root.querySelector('[data-contact-start]')?.remove();root.append(template.content);start();root.dataset.ready='1';
 function start(){
   const dialogs=all('dialog'),select=$('#hp-select'),chat=$('#hp-chat'),viewer=$('#hp-photo'),saved=$('#hp-favorites');
   const reduced=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
   const telegram=text=>'https://t.me/Van_Aleksandr_Z?text='+encodeURIComponent('Здравствуйте, Александр! '+text);
   const photos=all('img[data-home-src]');
   function reveal(im){
     if(im.dataset.homeSet)im.srcset=im.dataset.homeSet;
     im.src=im.dataset.homeSrc;
   }
   if('IntersectionObserver' in window){
     const observer=new IntersectionObserver(entries=>{
       for(const entry of entries){
         if(!entry.isIntersecting)continue;
         observer.unobserve(entry.target);
         reveal(entry.target);
       }
     },{rootMargin:'210px 0px'});
     photos.forEach(im=>observer.observe(im));
   }else photos.forEach(reveal);
   function syncHeader(){
     document.dispatchEvent(new CustomEvent('mdp:cart:visibility',{detail:{open:!!document.querySelector('[data-mdp-cart-modal].open')}}));
   }
   function show(d){
     if(!d.open)d.showModal();
     d.scrollTop=0;syncHeader();
   }
   document.addEventListener('close',e=>{
     if(e.target.matches?.('#mdp-front dialog,dialog#fg-chat'))syncHeader();
   },true);
   for(const d of dialogs){
     d.querySelector('[data-exit]').onclick=()=>d.close();
     d.addEventListener('click',e=>{
       if(e.target!==d)return;
       const r=d.getBoundingClientRect();
       if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close();
     });
   }
   window.addEventListener('pagehide',()=>dialogs.forEach(d=>{if(d.open)d.close();}));
   function controls(scope,key,fn){
     all('[data-'+key+']').forEach(el=>el.onclick=()=>fn(Number(el.dataset[key])));
     scope.addEventListener('keydown',e=>{
       if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();fn(e.key==='ArrowRight'?1:-1);}
     });
     let start;
     scope.addEventListener('touchstart',e=>{
       start=e.touches.length===1&&!e.target.closest('button,a')?e.touches[0]:null;
     },{passive:true});
     scope.addEventListener('touchend',e=>{
       if(!start||e.touches.length)return;
       const t=e.changedTouches[0],x=t.clientX-start.clientX,y=t.clientY-start.clientY;
       if(Math.abs(x)>50&&Math.abs(x)>1.65*Math.abs(y))fn(x<0?1:-1);
       start=null;
     },{passive:true});
   }
   async function loadPhoto(file,origin){
     const im=new Image();
     im.decoding='async';
     try{im.src=path('media/'+file+'.webp');await im.decode();}
     catch{im.src=origin;await im.decode();}
     return im;
   }
   const scenes=[
     ['interior','mezhkomnatnye-dveri','Межкомнатные двери','living','Светлая дверь в гостиной с панорамными окнами'],
     ['entrance','vhodnye-dveri','Входные двери','entrance','Входная дверь в загородном доме'],
     ['','laminat','Ламинат','laminate','Дубовый оттенок ламината в гостиной']
   ];
   const pin=$('[data-pin]'),layer=$('.hp-scenes');
   let frame=0,displayed=0,revision=0;
   async function slide(step){
     const n=frame=(frame+step+scenes.length)%scenes.length,ticket=++revision;
     const [kind,slug,title,file,alt]=scenes[n];
     const old=layer.querySelector('.hp-active')||layer.querySelector('picture');
     let next=layer.querySelector('picture');
     if(n&&n!==displayed){
       const origin=$('.hp-category[href="'+site+slug+'"] img').dataset.origin;
       try{next=await loadPhoto(file,origin);}catch{if(ticket===revision)frame=displayed;return;}
     }
     if(ticket!==revision||displayed===n)return;
     displayed=n;
     if(n){next.alt=alt;next.dataset.origin=$('.hp-category[href="'+site+slug+'"] img').dataset.origin;layer.append(next);}
     if(old!==next){
       old.classList.remove('hp-active');old.setAttribute('aria-hidden','true');
       next.classList.add('hp-active');next.setAttribute('aria-hidden','false');
       if(old.tagName==='IMG')setTimeout(()=>old.remove(),550);
     }
     pin.href=site+slug;pin.dataset.pin=kind;pin.querySelector('span').textContent=title;
     if(kind)pin.setAttribute('aria-haspopup','dialog');else pin.removeAttribute('aria-haspopup');
     $('.hp-meter b').textContent='0'+(n+1);
     $('.hp-meter').style.setProperty('--pos',(n*100)+'%');
   }
   layer.querySelector('picture').classList.add('hp-active');
   pin.dataset.pin='interior';pin.setAttribute('aria-haspopup','dialog');
   controls($('#mdp-home'),'slide',slide);

   // Для расчёта открываем соответствующий каталог сразу у выбора товара.
   const groups={
     interior:{name:'Межкомнатные',hint:'Выберите модель. Укажите размер и комплектацию в карточке, чтобы увидеть стоимость двери с погонажем.',
       items:[['albero','ALBERO','Коллекции и покрытия','al-catalog'],['utdoors','UTDOORS','Цвета и варианты остекления','mdp-interior-products'],['vfd','ВФД','Владимирская фабрика дверей','mdp-interior-products']]},
     entrance:{name:'Входные',hint:'Посмотрите цены готовых дверей или соберите свою комплектацию в конструкторе фабрики.',
       items:[['vhodnye-dveri','Готовые двери','В квартиру или загородный дом','entrance-catalog'],['vh-utdoors','UTDOORS','Полотно и сменная панель','entrance-catalog'],['cmdoors','COMMAND DOORS','Панели, замки и фурнитура','entrance-catalog'],['vandraft','VANDRAFT','Обе стороны двери, ручки и опции','entrance-catalog']]},
     floor:{name:'Пол',hint:'Выберите покрытие, откройте понравившийся декор и укажите размеры комнаты или площадь помещения.',
       items:[['laminat','Ламинат','Пачки и подложка','mdp-egger-catalog'],['linoleum','Линолеум','Ширины рулона и стоимость отреза','mdp-linoleum-catalog']]},
     hardware:{name:'Фурнитура',hint:'В карточке выберите исполнение и количество. Цену фурнитуры подтвердит менеджер.',
       items:[['furnitura','Фурнитура','Ручки, петли, защёлки и комплекты','furnitura-catalog']]}
   };
   const rows=Object.values(groups).flatMap(g=>g.items);
   const itemLink=(url,name,note)=>{
     const link=document.createElement('a'),caption=document.createElement('span');
     const b=document.createElement('b'),small=document.createElement('small');
     link.href=url;small.textContent=note;b.textContent=name;caption.append(b,small);
     link.append(caption,$('.hp-category svg').cloneNode(true));
     return link;
   };
   let active='interior',mode='doors';
   function choose(group){
     active=group;
     all('[data-group]').forEach(el=>el.setAttribute('aria-pressed',String(el.dataset.group===active)));
     const current=groups[active];
     $('.hp-hint').textContent=current.hint;
     $('.hp-hint').hidden=mode!=='calc';
     $('#hp-select .hp-choices').replaceChildren(...current.items.map(([slug,label,info,anchor])=>
       itemLink(site+slug+(mode==='calc'?'#'+anchor:''),label,info)));
     select.scrollTop=0;
   }
   function openSelect(type,initial='interior'){
     mode=type;
     $('#hp-choose-title').textContent=mode==='calc'?'Что рассчитать?':'Выберите двери';
     $('.hp-tabs').replaceChildren(...Object.entries(groups).slice(0,mode==='calc'?4:2).map(([k,v])=>{
       const b=document.createElement('button');b.type='button';b.dataset.group=k;
       b.textContent=v.name;b.onclick=()=>choose(k);return b;
     }));
     choose(initial);show(select);
   }
   for(const el of all('[data-picker]'))el.onclick=e=>{
     if(el.href&&(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey))return;
     e.preventDefault();openSelect(el.dataset.picker);
   };
   for(const kind of ['interior','entrance']){
     const card=$('#mdp-'+kind+'-picker .hp-category');
     card.setAttribute('aria-haspopup','dialog');
     card.onclick=e=>{
       if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
       e.preventDefault();openSelect('doors',kind);
     };
   }
   pin.onclick=e=>{
     if(!pin.dataset.pin||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
     e.preventDefault();openSelect('doors',pin.dataset.pin);
   };

   const note=$('#hp-chat textarea'),send=$('#hp-chat a'),copy=$('[data-clipboard]');
   note.oninput=()=>{send.href='https://t.me/Van_Aleksandr_Z?text='+encodeURIComponent(note.value);copy.querySelector('span').textContent='Скопировать текст';};
   for(const btn of all('[data-chat]'))btn.onclick=()=>{
     const ask={gift:'Подскажите, пожалуйста, условия акции на межкомнатные двери UTDOORS «Третья дверь в подарок».',
       design:'Помогите подобрать двери и пол по фото интерьера.',
       estimate:'Помогите рассчитать заказ. Меня интересует раздел «'+groups[active].name+'».'};
     note.value='Здравствуйте, Александр! '+ask[btn.dataset.chat];note.oninput();show(chat);
   };
   copy.onclick=async()=>{
     let ok=false;
     try{await navigator.clipboard.writeText(note.value);ok=true;}
     catch{note.focus();note.select();try{ok=document.execCommand('copy');}catch{}}
     copy.querySelector('span').textContent=ok?'Скопировано':'Выделите и скопируйте сообщение';
   };
   const swatches=all('[data-tone]'),example=$('.hp-example'),match=$('[data-match]'),caption=$('#hp-caption');
   let toneSeq=0;
   function setTone(button){
     for(const el of swatches)el.setAttribute('aria-pressed',String(button===el));
     caption.textContent=button.dataset.tip;example.dataset.mood=button.dataset.tone;
     match.href=telegram('Подберите, пожалуйста, похожее сочетание. '+button.dataset.tip+' '+button.dataset.origin);
   }
   swatches.forEach(btn=>btn.onclick=async()=>{
     const seq=++toneSeq;
     if(btn.getAttribute('aria-pressed')==='true'){setTone(btn);return;}
     caption.textContent='Загружаем интерьер…';
     try{
       const item=await loadPhoto(btn.dataset.tone,btn.dataset.origin);
       if(seq!==toneSeq)return;
       item.alt=btn.dataset.tip;example.replaceChildren(item);setTone(btn);
     }catch{if(seq===toneSeq)caption.textContent='Не удалось загрузить фото. Попробуйте ещё раз.';}
   });
   setTone(swatches[0]);
   const shots=all('[data-shot]');
   let photo=0;
   function gallery(i){
     photo=(i+shots.length)%shots.length;
     const link=shots[photo],im=viewer.querySelector('img');
     im.hidden=false;im.alt=link.querySelector('img').alt;im.dataset.origin=link.href;
     im.src=path('media/'+link.dataset.shot+'.webp');
     $('.hp-description span').textContent=photo+1+' / '+shots.length+' · '+im.alt;
     $('.hp-description a').href=telegram('Мне понравился интерьер «'+im.alt+'». Какие двери и пол подойдут? '+link.href);
   }
   controls(viewer,'photo',step=>gallery(photo+step));
   shots.forEach((a,i)=>a.onclick=e=>{
     if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
     e.preventDefault();gallery(i);show(viewer);
   });
   function basketCount(){
     const count=window.MDPCart?.getCount?.()||0;
     $('[data-basket] span').textContent='Корзина'+(count?' · '+count:'');
   }
   $('[data-basket]').onclick=()=>{
     if(window.MDPCart?.open)window.MDPCart.open();
     else document.querySelector('[data-mdp-cart-open]')?.click();
   };
   document.addEventListener('mdp:cart:updated',basketCount);
   basketCount();

   // У каждого каталога свой ключ. Названия загружаются только при открытии списка.
   const stores={albero:['mdp-albero-fav-1','aldoor'],utdoors:['mdpUTDoorsFavorites_v1','utdoor'],vfd:['mdpInteriorDoorsFavorites_v1','vfdoor']};
   const sources=rows.map(([slug,name])=>{
     const [key,query]=stores[slug]||['mdp-favorites-'+slug+'-v1',['laminat','linoleum'].includes(slug)?'floor':'item'];
     return {slug,name,key,query};
   });
   const dictionaries=new Map();
   const box=$('#hp-favorites .hp-choices'),info=$('#hp-favorites p');
   const empty='Здесь появятся товары, которые вы отметите сердечком в каталогах на этом устройстве.';
   let requestId=0;
   function favorites(){
     const found=[];
     for(const source of sources){
       try{
         const ids=JSON.parse(localStorage.getItem(source.key)||'[]');
         if(Array.isArray(ids))for(const id of new Set(ids)){
           if(typeof id==='string'&&id.trim())found.push({...source,id});
         }
       }catch{}
     }
     return found;
   }
   function favoritesCount(count=favorites().length){
     $('#hp-saved b').textContent=count;
     $('[data-saved-count]').textContent=count;
     $('#hp-saved').setAttribute('aria-label','Избранное, сохранено '+count);
     $('#hp-saved').classList.toggle('has-items',count>0);
   }
   function removeSaved(key,id,row){
     // Фильтруем актуальный список, чтобы не потерять добавления из другой вкладки.
     try{
       const ids=JSON.parse(localStorage.getItem(key)??'[]');
       if(!Array.isArray(ids))throw Error();
       if(ids.includes(id))localStorage.setItem(key,JSON.stringify(ids.filter(value=>value!==id)));
     }catch{
       info.textContent='Не удалось удалить товар. Разрешите сохранение данных сайта и попробуйте снова.';
       info.scrollIntoView({block:'nearest'});
       return;
     }
     const next=row.nextElementSibling||row.previousElementSibling;
     row.remove();
     favoritesCount();
     info.textContent=next?'Товар удалён из избранного.':empty;
     (next?.querySelector('.hp-remove')||$('[data-catalog]')).focus();
   }
   async function showSaved(){
     const ticket=++requestId,items=favorites();
     favoritesCount(items.length);
     info.textContent=items.length?'Загружаем избранное…':empty;
     box.replaceChildren();show(saved);
     if(!items.length)return;
     await Promise.all([...new Set(items.map(x=>x.slug))].map(async slug=>{
       if(!dictionaries.has(slug)){
         try{dictionaries.set(slug,await read('saved/'+slug+'.json'));}catch{}
       }
     }));
     if(ticket!==requestId||!saved.open)return;
     const entries=[];
     for(const {slug,id,name,query,key} of items){
       const names=dictionaries.get(slug);
       const label=names&&Object.prototype.hasOwnProperty.call(names,id)?names[id]:null;
       const section=slug==='vh-utdoors'?'Входные двери UTDOORS':slug==='utdoors'?'Межкомнатные двери UTDOORS':name;
       const u=new URL(site+slug);u.searchParams.set(query,id);
       const row=document.createElement('div'),remove=$('#hp-remove-template').content.firstElementChild.cloneNode(true);
       row.className='hp-saved-row';
       remove.setAttribute('aria-label','Удалить из избранного — '+section+', '+(label||id));
       remove.onclick=()=>removeSaved(key,id,row);
       row.append(itemLink(u.href,label||section,label?section:'Код товара · '+id),remove);
       entries.push(row);
     }
     box.replaceChildren(...entries);
     info.textContent='Нажмите на название, чтобы открыть карточку товара.';
   }
   $('#hp-saved').onclick=showSaved;
   $('[data-catalog]').onclick=()=>{saved.close();jump('mdp-categories');};
   window.addEventListener('storage',e=>{
     if(e.key!==null&&!sources.some(source=>source.key===e.key))return;
     if(saved.open)showSaved();else favoritesCount();
   });
   window.addEventListener('pageshow',()=>{favoritesCount();basketCount();syncHeader();});
   favoritesCount();

   const links=all('#mdp-side-navigation a'),sections=links.map(a=>$(a.hash)),top=$('#hp-backtop');
   const hero=$('#mdp-home');
   let scheduled=false,activeIndex=-1;
   function update(){
     scheduled=false;
     let index=0;
     sections.forEach((s,i)=>{if(s.getBoundingClientRect().top<=innerHeight*.38)index=i;});
     if(index!==activeIndex){
       links.forEach((l,i)=>i===index?l.setAttribute('aria-current','location'):l.removeAttribute('aria-current'));
       activeIndex=index;
     }
     top.hidden=scrollY<hero.offsetHeight*.8||sections.at(-1).getBoundingClientRect().top<innerHeight*.8;
   }
   function schedule(){if(!scheduled){scheduled=true;requestAnimationFrame(update);}}
   window.addEventListener('scroll',schedule,{passive:true});
   window.addEventListener('resize',schedule,{passive:true});update();
   function jump(id,initial=false){
     const el=document.getElementById(id);
     if(!el||!root.contains(el))return;
     el.scrollIntoView({block:'start',behavior:initial||reduced()?'instant':'smooth'});
   }
   top.onclick=()=>jump('mdp-home');
   links.forEach(a=>a.onclick=e=>{
     if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
     e.preventDefault();if(location.hash!==a.hash)history.pushState(null,'',a.hash);jump(a.hash.slice(1));
   });
   window.addEventListener('hashchange',()=>jump(location.hash.slice(1)));
   if(location.hash)requestAnimationFrame(()=>jump(location.hash.slice(1),true));
 }

});
