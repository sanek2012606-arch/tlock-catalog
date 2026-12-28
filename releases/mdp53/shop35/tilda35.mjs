// Tilda source edition 28 December 2026. Reconstruct only from editor snapshots.
// This module has no network operations. Abort on any divergence from verified blocks.
import { readFileSync } from 'node:fs';
const r = JSON.parse(readFileSync(new URL('./changes.txt', import.meta.url), 'utf8'));
export const revisions={
 '7214137601':[0,2503377203],
 '6244661901':[12,4022078124],
 '7225173601':[13,4120875929],
 '7225215601':[14,4262019888],
 '7225230001':[15,1478948331],
 '7225248401':[16,643093402],
 '7225270301':[17,749485289],
 '7292922801':[19,1213241420],
 '7292669201':[26,3362558571],
 '7292669701':[27,181946637],
 '6649597601':[29,4173970234]
};
export function checksum(s){
 let h=2166136261;
 for(let i=0;i<s.length;i++)h=Math.imul(h^s.charCodeAt(i),16777619)>>>0;
 return h;
}
export function rebuild(record,source){
 const rev=revisions[String(record)];
 if(!rev)throw Error('Unknown block');
 const [i,after]=rev;
 if(checksum(source)===after)return source;
 let result=r[i];
 if([19,29].includes(i))result=source+'\n'+result;
 if(i>=13&&i<=17)result+='\n'+source.slice(source.indexOf('<script type="application/ld+json">'));
 if(i===0){
  const s=source,l=s.indexOf('#mdp-quick{background:'),a=s.indexOf('#mdp-front:not([data-ready="1"]) #mdp-home .hp-control',l),b=s.indexOf('@media(max-width:1220px){#mdp-quick',a),c=s.indexOf('</style>',b),d=s.indexOf('<div id="mdp-quick">',c),e=s.lastIndexOf('<script type="application/ld+json">');
  if(l<0||a<l||b<a||c<b||d<c||e<d)throw Error('Unexpected home structure');
  result=s.slice(0,l)+s.slice(a,b)+s.slice(c,d)+r.quick.replace('id="shop35-quick">','id="shop35-quick-v2">#mdp-quick{scroll-margin-top:calc(var(--mdp-header-height,86px) + 10px)}')+'\n'+s.slice(e)+'\n'+r.ideas;
 }
 if(checksum(result)!==after)throw Error('Unexpected assembly for '+record);
 return result;
}
