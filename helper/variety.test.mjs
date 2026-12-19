import test from 'node:test';import assert from 'node:assert/strict';
import {outfitChoices} from './variety.mjs';import {validateInput} from './validate.mjs';
const clothes=[{id:'a',type:'Top',name:'A',color:'blue'},{id:'b',type:'Top',name:'B',color:'white'},{id:'c',type:'Bottom',name:'C',color:'black'},{id:'d',type:'Bottom',name:'D',color:'blue'}];
test('never repeats the last pairing, regardless of order',()=>{assert.ok(outfitChoices(clothes,[['c','a']]).every(p=>!p.includes('a')||!p.includes('c')));assert.deepEqual(outfitChoices([clothes[0],clothes[2]],[['a','c']]),[]);});
test('prefers unused pieces and still allows older pairs',()=>{assert.deepEqual(outfitChoices(clothes,[['a','c']])[0],['b','d']);assert.equal(outfitChoices(clothes,[['a','c'],['b','d']]).length,3);});
test('history is bounded and strips unknown or malformed data',()=>{const input=validateInput({clothes,history:[['a','c'],['private-photo','d'],['a','b'],null]});assert.deepEqual(input.history,[['a','c']]);assert.equal(validateInput({clothes,history:Array(30).fill(['a','c'])}).history.length,10);});
