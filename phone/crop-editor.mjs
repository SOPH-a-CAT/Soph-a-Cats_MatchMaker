import {measureGarment} from './auto-fit.mjs';
import runtime from './crop-runtime.generated.js';
import {trimBackground} from './crop-pixels.mjs';
export function brushPixels(pixels,original,width,height,cx,cy,radius,restore){
 for(let y=Math.max(0,Math.floor(cy-radius));y<Math.min(height,cy+radius+1);y++)for(let x=Math.max(0,Math.floor(cx-radius));x<Math.min(width,cx+radius+1);x++){
  const distance=Math.hypot(x-cx,y-cy);if(distance>radius)continue;
  const i=(y*width+x)*4,weight=Math.min(1,(radius-distance)/Math.max(1,radius*.18));
  pixels[i+3]=Math.round(pixels[i+3]+((restore?original[i+3]:0)-pixels[i+3])*weight);
 }
}
// Sample the original RGB at a visible clothing pixel; transparent background is not a color.
export function sampleColor(raw,pixels,width,height,x,y){
 x=Math.floor(x);y=Math.floor(y);
 if(x<0||y<0||x>=width||y>=height)return null;
 const i=(y*width+x)*4;
 if(pixels[i+3]<128)return null;
 return '#'+Array.from(raw.slice(i,i+3),v=>v.toString(16).padStart(2,'0')).join('').toUpperCase();
}
// Always recompute from the original, so lowering the slider restores removed fabric.
export function removalPixels(raw,width,height,strength){
 return strength===0?{pixels:new Uint8ClampedArray(raw),box:[0,0,width,height],warning:false}:trimBackground(raw,width,height,strength);
}
// Compare small, locally normalized thumbnails, not names or AI guesses.
export function photoDifference(a,b){
 if(!a||!b||a.rgb.length!==768||b.rgb.length!==768||!a.ratio||!b.ratio)return Infinity;
 if(Math.abs(Math.log(a.ratio/b.ratio))>.25)return Infinity;
 return a.rgb.reduce((sum,value,i)=>sum+Math.abs(value-b.rgb[i]),0)/768;
}
function editor(source,trim,sample,initialStrength,candidates,difference,measure){
 const canvas=document.querySelector('canvas'),ctx=canvas.getContext('2d');
 const status=document.querySelector('#status'),strength=/** @type {HTMLInputElement} */(document.querySelector('#strength')),amount=document.querySelector('#amount');
 const original=document.createElement('canvas');let raw,pixels;
 function tell(type,uri,alignment){const value=JSON.stringify({type,uri,alignment,strength:Number(strength.value)});const bridge=/** @type {Window & {ReactNativeWebView?:{postMessage:(s:string)=>void}}} */(window).ReactNativeWebView;if(bridge)bridge.postMessage(value);else parent.postMessage(value,'*');}
 function fingerprint(image){
  const c=document.createElement('canvas'),scale=Math.min(1,400/Math.max(image.width,image.height));
  c.width=Math.round(image.width*scale);c.height=Math.round(image.height*scale);
  const ctx=c.getContext('2d');ctx.drawImage(image,0,0,c.width,c.height);
  const cleaned=trim(ctx.getImageData(0,0,c.width,c.height).data,c.width,c.height,30);
  ctx.putImageData(new ImageData(cleaned.pixels,c.width,c.height),0,0);
  const [x,y,w,h]=cleaned.box,tiny=document.createElement('canvas');tiny.width=16;tiny.height=16;
  const t=tiny.getContext('2d');t.fillStyle='#fff';t.fillRect(0,0,16,16);t.drawImage(c,x,y,w,h,0,0,16,16);
  const rgba=t.getImageData(0,0,16,16).data,rgb=[];for(let i=0;i<rgba.length;i+=4)rgb.push(rgba[i],rgba[i+1],rgba[i+2]);
  return {rgb,ratio:w/h};
 }
 async function checkDuplicates(image){
  const matched=[];let failed=false;
  try{
   const target=fingerprint(image);
   for(const candidate of candidates){
    try{
     const other=await new Promise((resolve,reject)=>{const img=new Image();const timer=setTimeout(()=>reject(Error('timeout')),3000);img.onload=()=>{clearTimeout(timer);resolve(img);};img.onerror=()=>{clearTimeout(timer);reject(Error('photo'));};img.src=candidate.uri;});
     const score=difference(target,fingerprint(other));if(score<=16)matched.push({id:candidate.id,score});
    }catch{failed=true;}
   }
  }catch{failed=true;}
  matched.sort((a,b)=>a.score-b.score);tell('duplicates',JSON.stringify({ids:matched.map(m=>m.id),failed}));
 }
 function draw(){
  if(!raw)return;
  const level=Number(strength.value),result=level===0?{pixels:new Uint8ClampedArray(raw),box:[0,0,canvas.width,canvas.height],warning:false}:trim(raw,canvas.width,canvas.height,level);
  pixels=result.pixels;ctx.putImageData(new ImageData(pixels,canvas.width,canvas.height),0,0);
  amount.textContent=level===0?'Off':String(level);
  status.textContent=result.warning?'Background is too similar; original kept. Try a contrasting surface.':level===0?'Original photo. Slide right to remove background.':'Check the edges. Slide left if clothing disappears.';
  const [x,y,w,h]=result.box,output=document.createElement('canvas');output.width=w;output.height=h;output.getContext('2d').drawImage(canvas,x,y,w,h,0,0,w,h);
  tell('cutout',output.toDataURL('image/png'),result.warning||level===0?null:measure(output.getContext('2d').getImageData(0,0,w,h).data,w,h));
 }
 strength.value=String(initialStrength);strength.oninput=draw;
 const img=new Image();img.onload=()=>{const scale=Math.min(1,900/Math.max(img.width,img.height));canvas.width=original.width=Math.round(img.width*scale);canvas.height=original.height=Math.round(img.height*scale);original.getContext('2d').drawImage(img,0,0,canvas.width,canvas.height);raw=original.getContext('2d').getImageData(0,0,canvas.width,canvas.height).data;strength.disabled=false;draw();checkDuplicates(img);};
 img.onerror=()=>{tell('duplicates',JSON.stringify({ids:[],failed:true}));status.textContent='Photo could not open. Close and choose another photo.';};img.src=source;
 canvas.onpointerdown=e=>{
  if(!pixels)return;e.preventDefault();const r=canvas.getBoundingClientRect();
  const color=sample(raw,pixels,canvas.width,canvas.height,(e.clientX-r.left)*canvas.width/r.width,(e.clientY-r.top)*canvas.height/r.height);
  if(!color){status.textContent='Tap the clothing, not the transparent background.';return;}
  tell('color',color);status.textContent='Picked '+color+'. Tap another spot to change it.';
 };
}
export function cropEditorHtml(source,initialStrength=30,candidates=[]){
 if(!/^data:image\/(png|jpeg|jpg|webp);base64,/.test(source))return '<p>Choose a clothing photo to edit.</p>';
 const safeCandidates=candidates.filter(c=>typeof c.id==='string'&&/^data:image\/(png|jpeg|jpg|webp);base64,/.test(c.uri)).map(({id,uri})=>({id,uri}));
 const level=Number.isFinite(initialStrength)?Math.max(0,Math.min(80,initialStrength)):30;
 return `<!doctype html><html><head><meta name="viewport" content="width=device-width,initial-scale=1"><meta http-equiv="Content-Security-Policy" content="default-src 'none'; img-src data:; script-src 'unsafe-inline'; style-src 'unsafe-inline'"><style>body{margin:0;font:16px system-ui;color:#203e38;background:#fff}p{line-height:1.4;margin:8px 0}.stage{display:flex;align-items:center;justify-content:center;height:220px;background:repeating-conic-gradient(#d7e5de 0% 25%,#f5faf7 0% 50%) 0/16px 16px;border-radius:10px}canvas{max-width:100%;max-height:220px;width:auto;height:auto;touch-action:none;cursor:crosshair}label{display:block;font-weight:700;margin-top:10px}input{width:100%;height:36px;accent-color:#286b61}input:focus-visible{outline:3px solid #286b61}#status,.hint{font-size:14px}.ends{display:flex;justify-content:space-between;font-size:14px}</style></head><body><p><strong>Color dropper</strong> — tap the main color on your clothing.</p><p class="hint">Avoid shadows and bright reflections.</p><div class="stage"><canvas aria-label="Clothing color dropper"></canvas></div><label for="strength">Background removal: <span id="amount">${level}</span></label><input id="strength" aria-label="Background removal" type="range" min="0" max="80" value="${level}" disabled><div class="ends"><span>Off / less</span><span>More</span></div><p id="status" role="status">Preparing photo…</p><script>${runtime.replace('__CLOTHING_SOURCE__',JSON.stringify(source).replace(/</g,'\\u003c')).replace('__INITIAL_STRENGTH__',String(level)).replace('__CANDIDATES__',()=>JSON.stringify(safeCandidates).replace(/</g,'\\u003c'))}</script></body></html>`;
}
// Build-time serialization only: Hermes does not retain function source.
export function editorRuntime(){return `(${editor.toString()})(__CLOTHING_SOURCE__,${trimBackground.toString()},${sampleColor.toString()},__INITIAL_STRENGTH__,__CANDIDATES__,${photoDifference.toString()},${measureGarment.toString()});`;}
