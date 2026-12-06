"use strict";

/* ---------- scenery brushes ---------- */
function poly(c,...p){ctx.fillStyle=c;ctx.beginPath();ctx.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)ctx.lineTo(p[i],p[i+1]);ctx.closePath();ctx.fill();}
function line(x0,y0,x1,y1,c,w){const n=Math.max(1,Math.ceil(Math.max(Math.abs(x1-x0),Math.abs(y1-y0))));for(let i=0;i<=n;i++)R(x0+(x1-x0)*i/n,y0+(y1-y0)*i/n,w||1,w||1,c);}
// a boulder or cobble: dark body, lit top-left
function rock(x,y,rx,ry,dark,mid,lit){
  const e=(cx,cy,a,b,c)=>{ctx.fillStyle=c;ctx.beginPath();ctx.ellipse(cx,cy,a,b,0,0,Math.PI*2);ctx.fill();};
  e(x,y,rx,ry,dark);e(x-rx*0.15,y-ry*0.2,rx*0.75,ry*0.65,mid);e(x-rx*0.35,y-ry*0.45,rx*0.35,ry*0.25,lit);
}
// leaded window glowing from inside, optionally arched
function lattice(x,y,w,h,arch,now,frame){
  const warm=Math.sin(now/260+x)>0.9?'#ffe45c':'#ffcc40';
  const shape=(grow,c)=>{ctx.fillStyle=c;ctx.beginPath();
    if(arch){ctx.moveTo(x-grow,y+h+grow);ctx.lineTo(x-grow,y+w/2);ctx.arc(x+w/2,y+w/2,w/2+grow,Math.PI,0);ctx.lineTo(x+w+grow,y+h+grow);}
    else ctx.rect(x-grow,y-grow,w+grow*2,h+grow*2);
    ctx.fill();};
  shape(2,frame||'#0c0a14');shape(0,warm);
  ctx.save();ctx.clip();
  R(x,y+h*0.6,w,h,'#ff8a28');
  for(let i=-h;i<w;i+=5){line(x+i,y,x+i+h,y+h,'#945224');line(x+i+h,y,x+i,y+h,'#945224');}
  ctx.restore();R(x+Math.floor(w/2),y,1,h,'#36190e');
}
function beam(x0,y0,x1,y1,w,c,lit){line(x0,y0,x1,y1,c,w);line(x0,y0,x1,y1,lit);}
function sparkle(x,y,now,k){
  const a=(Math.sin(now/500+k*7)+1)/2;
  R(x,y,1,1,'#ffffff');
  if(a>0.35){R(x-1,y,3,1,'#a0bcf4');R(x,y-1,1,3,'#a0bcf4');R(x,y,1,1,'#ffffff');}
  if(a>0.8){R(x-2,y,1,1,'#5a6ee0');R(x+2,y,1,1,'#5a6ee0');R(x,y-2,1,1,'#5a6ee0');R(x,y+2,1,1,'#5a6ee0');}
}
function nightSky(now,y1,cols){
  grad(cols[0],cols[1],0,y1,true);
  for(let i=0;i<110;i++){const x=Math.floor(noise(i)*W),y=Math.floor(noise(i+200)*noise(i+400)*y1);R(x,y,1,1,i%5?'#5a6ee0':'#c4c2ca');}
  for(let i=0;i<7;i++)sparkle(Math.floor(noise(i+31)*W),3+Math.floor(noise(i+77)*y1*0.55),now,i);
}
// floorboards running away from the viewer
function boards(y0,y1,base,gap,hi,vx){
  R(0,y0,W,y1-y0,base);
  for(let i=-14;i<=14;i++){line(vx+i*17,y0,vx+i*38,y1,gap);line(vx+i*17+1,y0,vx+i*38+2,y1,hi);}
  for(let i=0;i<34;i++){const y=y0+2+noise(i+5)*(y1-y0-4),x=noise(i+61)*W;R(x,y,7+noise(i)*8,1,gap);}
}
