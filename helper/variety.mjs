import {askAI} from './ask-ai.mjs';
import {validateOutfit,ContextError} from './validate.mjs';
export function outfitChoices(clothes,history=[]){
 const key=ids=>[...ids].sort().join('|');
 const previous=history[0]&&key(history[0]);
 const pairs=[];
 for(const top of clothes.filter(c=>c.type==='Top'))for(const bottom of clothes.filter(c=>c.type==='Bottom')){
  const ids=[top.id,bottom.id];if(key(ids)===previous)continue;
  const score=history.reduce((sum,h,i)=>sum+(10-i)*(key(h)===key(ids)?4:ids.filter(id=>h.includes(id)).length),0);
  pairs.push({ids,score});
 }
 pairs.sort((a,b)=>a.score-b.score);
 return pairs.slice(0,8).map(p=>p.ids);
}
export async function variedOutfit(input){
 const choices=outfitChoices(input.clothes,input.history);
 if(!choices.length)throw new ContextError('Add another top or bottom to make a different outfit.');
 const answer=validateOutfit(await askAI(input.clothes,input.style,input.weather,input.event,choices),input.clothes);
 // Enforce the shortlist even if the model ignores it. No extra AI call is needed.
 return choices.some(pair=>pair.every(id=>answer.ids.includes(id)))?answer:{ids:choices[0]};
}
