// Estimate garment alignment from its local cutout, never from a person's body.
export function measureGarment(pixels,width,height){
 const band=(from,to)=>{const rows=[];for(let y=Math.floor(height*from);y<height*to;y++){let l=width,r=-1;for(let x=0;x<width;x++)if(pixels[(y*width+x)*4+3]>40){l=Math.min(l,x);r=x;}if(r>=l)rows.push({span:(r-l+1)/width,center:(l+r+1)/2/width});}rows.sort((a,b)=>a.span-b.span);return rows[Math.floor(rows.length/2)]||{span:1,center:.5};};
 return {top:band(.5,.75),bottom:band(.03,.18)};
}
export function automaticPlacement(type,ratio,measure){
 if(!Number.isFinite(ratio)||ratio<=0)return undefined;
 const band=type==='Top'?measure?.top:measure?.bottom;
 if(!band||!Number.isFinite(band.span)||band.span<.15||band.span>1||!Number.isFinite(band.center)||band.center<0||band.center>1)return undefined;
 const target=type==='Top'?76:78;
 const width=Math.min(180,target/band.span),height=Math.min(type==='Top'?160:225,width/ratio);
 return {width,height,left:110-width*band.center,top:type==='Top'?67:169};
}
