import test from 'node:test';
import assert from 'node:assert/strict';
import {measureGarment,automaticPlacement} from './auto-fit.mjs';
test('alignment uses torso rather than sleeve width and centers asymmetric margins',()=>{
 const p=new Uint8ClampedArray(100*100*4);
 for(let y=0;y<100;y++)for(let x=(y<30?0:20);x<(y<30?100:70);x++)p[(y*100+x)*4+3]=255;
 const m=measureGarment(p,100,100),fit=automaticPlacement('Top',1,m);
 assert.equal(m.top.span,.5);assert.equal(fit.width,152);assert.equal(fit.left+fit.width*m.top.center,110);assert.equal(fit.top,67);
});
test('bottoms align at waist and preserve short vs long garment lengths',()=>{
 const m={bottom:{span:1,center:.5}};
 const shorts=automaticPlacement('Bottom',1,m),pants=automaticPlacement('Bottom',.4,m);
 assert.equal(shorts.top,169);assert.equal(shorts.height,78);assert.equal(pants.height,195);
 assert.equal(automaticPlacement('Top',1,null),undefined);
 assert.equal(automaticPlacement('Top',NaN,m),undefined);
});
