import runtime from './crop-runtime.generated.js';
import test from 'node:test';import assert from 'node:assert/strict';
import {brushPixels,cropEditorHtml,editorRuntime,sampleColor,removalPixels,photoDifference} from './crop-editor.mjs';
import {trimBackground} from './crop-pixels.mjs';
test('erase and restore change transparency without changing clothing colors',()=>{const original=new Uint8ClampedArray(20*20*4).fill(255),pixels=new Uint8ClampedArray(original);brushPixels(pixels,original,20,20,10,10,4,false);assert.equal(pixels[(10*20+10)*4+3],0);assert.equal(pixels[3],255);brushPixels(pixels,original,20,20,10,10,4,true);assert.equal(pixels[(10*20+10)*4+3],255);});
test('border sampling handles obstructed corners',()=>{const w=40,p=new Uint8ClampedArray(w*w*4).fill(255);for(let y=10;y<30;y++)for(let x=10;x<30;x++){p[(y*w+x)*4]=20;p[(y*w+x)*4+1]=70;p[(y*w+x)*4+2]=120;}for(const i of [0,w-1,w*(w-1),w*w-1])p.fill(0,i*4,i*4+3);const r=trimBackground(p,w,w,30);assert.equal(r.pixels[(2*w+2)*4+3],0);assert.equal(r.pixels[(20*w+20)*4+3],255);});
test('editor rejects external image URLs and includes no external services',()=>{assert.ok(!cropEditorHtml('https://example.com/photo').includes('<script>'));const html=cropEditorHtml('data:image/png;base64,AAAA');assert.ok(html.includes("default-src 'none'"));assert.ok(html.includes('Background removal'));assert.ok(!html.includes('Keep original background'));assert.ok(html.includes('min="0"'));});
test('phone editor uses prebuilt source compatible with Hermes',()=>{assert.equal(runtime,editorRuntime());assert.ok(cropEditorHtml('data:image/png;base64,AAAA').includes('function editor'));});

test('color dropper reads original RGB and ignores transparent and outside pixels',()=>{
 const raw=new Uint8ClampedArray([18,52,86,255,255,0,0,255]);
 const cleaned=new Uint8ClampedArray(raw);cleaned[7]=0;
 assert.equal(sampleColor(raw,cleaned,2,1,.9,.2),'#123456');
 assert.equal(sampleColor(raw,cleaned,2,1,1,0),null);
 assert.equal(sampleColor(raw,cleaned,2,1,2,0),null);
 assert.equal(sampleColor(raw,cleaned,2,1,-1,0),null);
 assert.equal(sampleColor(raw,raw,2,1,1,0),'#FF0000');
});

test('removal strength can restore fabric from the original',()=>{
 const w=10,raw=new Uint8ClampedArray(w*w*4).fill(255);
 for(let y=2;y<8;y++)for(let x=2;x<8;x++){const i=(y*w+x)*4;raw[i]=220;raw[i+1]=210;raw[i+2]=200;}
 const original=new Uint8ClampedArray(raw);
 const low=removalPixels(raw,w,w,10),off=removalPixels(raw,w,w,0);
 assert.equal(low.pixels[3],0);assert.equal(low.pixels[(4*w+4)*4+3],255);
 assert.deepEqual(off.pixels,raw);assert.deepEqual(raw,original);
 assert.deepEqual(off.box,[0,0,w,w]);
});

test('duplicate comparison distinguishes different colors and proportions',()=>{
 const a={rgb:Array(768).fill(90),ratio:.6};
 assert.equal(photoDifference(a,a),0);
 assert.ok(photoDifference(a,{rgb:Array(768).fill(96),ratio:.61})<16);
 assert.ok(photoDifference(a,{rgb:Array(768).fill(180),ratio:.6})>16);
 assert.equal(photoDifference(a,{...a,ratio:1.5}),Infinity);
});
test('duplicate candidates stay inside local-only photo editor',()=>{
 const html=cropEditorHtml('data:image/png;base64,AAAA',30,[{id:'local',uri:'data:image/png;base64,BBBB'},{id:'remote',uri:'https://example.com/photo.png'}]);
 assert.ok(html.includes('BBBB'));assert.ok(!html.includes('https://example.com/photo.png'));assert.ok(!html.includes('__CANDIDATES__'));
});
