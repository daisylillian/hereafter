// Minimal PNG decode, encode and compare in plain Node (node:zlib only), for tools/shots.mjs.
// decodePNG reads 8-bit RGB or RGBA, non-interlaced (what Chromium writes). diffPNG marks pixels whose largest
// channel delta is over the threshold and returns the share of changed pixels plus a diff image.
import { inflateSync, deflateSync, crc32 } from "node:zlib";
export function decodePNG(buf){
  let p=8, w, h, ct, bd, il; const idat=[];
  while(p<buf.length){const len=buf.readUInt32BE(p), type=buf.toString("latin1",p+4,p+8), d=buf.subarray(p+8,p+8+len);
    if(type==="IHDR"){w=d.readUInt32BE(0);h=d.readUInt32BE(4);bd=d[8];ct=d[9];il=d[12]}
    else if(type==="IDAT")idat.push(d); else if(type==="IEND")break; p+=12+len}
  if(bd!==8||il!==0||![2,6].includes(ct))throw new Error(`unsupported PNG (bit depth ${bd}, colour type ${ct}, interlace ${il})`);
  const bpp=ct===6?4:3, stride=w*bpp, raw=inflateSync(Buffer.concat(idat)), px=Buffer.alloc(w*h*4);
  let prev=Buffer.alloc(stride), cur=Buffer.alloc(stride);
  for(let y=0;y<h;y++){const f=raw[y*(stride+1)], row=raw.subarray(y*(stride+1)+1,(y+1)*(stride+1));
    for(let x=0;x<stride;x++){const a=x>=bpp?cur[x-bpp]:0,b=prev[x],c=x>=bpp?prev[x-bpp]:0;let v=row[x];
      if(f===1)v+=a;else if(f===2)v+=b;else if(f===3)v+=(a+b)>>1;else if(f===4){const pp=a+b-c,pa=Math.abs(pp-a),pb=Math.abs(pp-b),pc=Math.abs(pp-c);v+=pa<=pb&&pa<=pc?a:pb<=pc?b:c}
      cur[x]=v&255}
    for(let x=0;x<w;x++){px[(y*w+x)*4]=cur[x*bpp];px[(y*w+x)*4+1]=cur[x*bpp+1];px[(y*w+x)*4+2]=cur[x*bpp+2];px[(y*w+x)*4+3]=bpp===4?cur[x*bpp+3]:255}
    [prev,cur]=[cur,prev]}
  return {w,h,px};
}
export function encodePNG(w,h,px){const chunk=(t,d)=>{const l=Buffer.alloc(4);l.writeUInt32BE(d.length);const td=Buffer.concat([Buffer.from(t,"latin1"),d]);const c=Buffer.alloc(4);c.writeUInt32BE(crc32(td));return Buffer.concat([l,td,c])};
  const ih=Buffer.alloc(13);ih.writeUInt32BE(w,0);ih.writeUInt32BE(h,4);ih[8]=8;ih[9]=6;
  const raw=Buffer.alloc((w*4+1)*h);for(let y=0;y<h;y++){raw[y*(w*4+1)]=0;px.copy(raw,y*(w*4+1)+1,y*w*4,(y+1)*w*4)}
  return Buffer.concat([Buffer.from([137,80,78,71,13,10,26,10]),chunk("IHDR",ih),chunk("IDAT",deflateSync(raw)),chunk("IEND",Buffer.alloc(0))])}
export function diffPNG(a,b,thr=24){ if(a.w!==b.w||a.h!==b.h) return {sizeChanged:true,ratio:1};
  const out=Buffer.alloc(a.px.length); let n=0;
  for(let i=0;i<a.px.length;i+=4){const d=Math.max(Math.abs(a.px[i]-b.px[i]),Math.abs(a.px[i+1]-b.px[i+1]),Math.abs(a.px[i+2]-b.px[i+2]),Math.abs(a.px[i+3]-b.px[i+3]));
    if(d>thr){n++;out[i]=220;out[i+1]=0;out[i+2]=0;out[i+3]=255}else{const g=(a.px[i]+a.px[i+1]+a.px[i+2])/3*0.3+178;out[i]=out[i+1]=out[i+2]=g;out[i+3]=255}}
  return {ratio:n/(a.w*a.h), n, img:encodePNG(a.w,a.h,out)} }
