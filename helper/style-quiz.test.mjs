import test from 'node:test';import assert from 'node:assert/strict';
import {quizResult,quizStyles,styleQuestions} from '../phone/style-quiz.mjs';
import {validateInput} from './validate.mjs';
test('quiz handles majority, ties and incomplete answers',()=>{
 assert.equal(styleQuestions.length,3);assert.equal(quizResult([0,1,1]),quizStyles[1]);
 assert.equal(quizResult([2,1,0]),quizStyles[2]);assert.equal(quizResult([0]),null);assert.equal(quizResult([0,1,9]),null);
});
test('every quiz result is accepted by the outfit API',()=>{
 const clothes=[{id:'top',name:'Tee',type:'Top',color:'#123456'},{id:'bottom',name:'Jeans',type:'Bottom',color:'blue'}];
 for(let a=0;a<4;a++)for(let b=0;b<4;b++)for(let c=0;c<4;c++){const style=quizResult([a,b,c]);assert.equal(validateInput({clothes,style}).style,style);}
});
