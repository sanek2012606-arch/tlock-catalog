// Rebuild the published T123 edits from the previous Tilda block contents.
// No network or publishing calls. Hashes compare editor text, not minified output.
import { readFileSync } from 'node:fs';
const r = JSON.parse(readFileSync(new URL('./changes.txt', import.meta.url), 'utf8'));
export const revisions = {
 '7210670101':['laminat',1611596763,3721606337],
 '7292923001':['laminat',4080998162,1777705536],
 '7210756601':['linoleum',724330792,943902928],
 '7212587601':['vh-utdoors',1550613462,312184766],
 '7212621601':['vandraft',287921442,1668770316],
 '7212529101':['vhodnye-dveri',3517578091,787552656],
 '7292912401':['vhodnye-dveri',394478968,646189631],
 '7254005901':['dveri-na-kvartiru',2727779609,412273486],
 '7292966801':['dveri-na-kvartiru',309356838,1860991373],
 '7205142201':['utdoors',3406270879,878348994],
 '7214137601':['',4265266238,1265567282]
};
const featured=['12.jpg','269.png','5.png','s176.jpg','s92.jpg','s94.jpg'];
const media=k=>'<script id="shop-media34">'+r.script.replace('%%INLINE%%',JSON.stringify(r.fallback[k]||{}))+'</script>';
const art=keys=>'<script>window.mdp34Art=Object.assign(window.mdp34Art||{},'+JSON.stringify(Object.fromEntries(keys.map(k=>[k,r.art[k]])))+')</script>';
function checksum(s){
 let h=2166136261;
 for(let i=0;i<s.length;i++)h=Math.imul(h^s.charCodeAt(i),16777619)>>>0;
 return h;
}
function floor(s,slug){
 const a=r[slug],laminate=slug==='laminat';
 s=s.replace(/<a class="fp-hero"[^]*?<\/a>/,()=>a.html.replace('Линолеум .','Линолеум.'));
 s=s.replace(/<p class="fp-k">Напольные покрытия<\/p><h1 id="fp-title">[^<]+<\/h1>/,a.title);
 s=s.replace(/<link rel="preload"[^>]+>/g,x=>x.includes('/catalogs/covers/')?x.replace(/href="[^"]+"/,'href="'+(x.includes('-mobile.webp')?a.mobile:a.desk)+'"'):x);
 s=s.replace(/,\["[a-f0-9]{40}","releases\/mdp53\/catalogs\/covers\/[^\]]+\],\["[a-f0-9]{40}","releases\/mdp53\/catalogs\/covers\/[^\]]+\]/,',null,null');
 if(laminate)s=s.replace('["22c50a854a084a30fb43e560930deca2a3be8f9b","releases/mdp53/resilient/laminat.js","Ola+uB8TO2lcwSdhvJw1YgycNLzRSztTrcUby/b3f7c="]','["5ba2f9b707fca227f3dc954d311823e4e199da22","releases/mdp53/shop34/laminat.js","wbrFtlDiI2gt8LhZKLDXzGjV4ylHRv0KijFds7mCf5I="]');
 return media(laminate?'laminate':slug)+s+r.floor+(laminate?'':r.light);
}
export function rebuild(record,source){
 const id=String(record),rev=revisions[id];
 if(!rev)throw Error('Unknown block');
 const [page,old,current]=rev;
 if(checksum(source)===current)return source;
 if(checksum(source)!==old)throw Error('Modified source for '+id);
 let out;
 switch(id){
  case '7210670101':case '7210756601':out=floor(source,page);break;
  case '7292923001':out=source+r.light;break;
  case '7292912401':out=art(featured)+source+r.light;break;
  case '7292966801':out=art(['al.jpg','ut.jpg','vf.webp',...featured])+source+r.light;break;
  case '7214137601':case '7205142201':out=media(page)+source;break;
  case '7212529101':case '7254005901':out=media('')+source+r.extra;break;
  case '7212587601':case '7212621601':out=media(page)+source+r.extra;break;
 }
 if(checksum(out)!==current)throw Error('Unexpected assembly for '+id);
 return out;
}
