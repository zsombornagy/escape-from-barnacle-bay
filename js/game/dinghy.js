"use strict";

/* ---------- the dinghy: on the beach, and at the end out at sea ----------
   Its place is that of its left end's top corner: the hull reaches from x-6 to x+86 and y+3 to y+21.
   opts: plugged (the cork is in the hole), sunk (how many rows of it are under water), rower (who sits
   in it: {face, rowing}, or null), back (its bow points left, not right). */
function paintDinghy(x,y,now,{plugged=true,sunk=0,rower=null,back=false}={}){
  if(rower)paintRower(Math.round(x+(back?38:42)),Math.round(y+5),now,rower);
  facing(back?-1:1,x-6,93,()=>paintHull(x,y,plugged,sunk));
}
// Drawn column by column: the gunwale sags in the middle and rises to bow and stern.
function paintHull(bx,by,plugged,sunk){
  const keel=[[-6,3],[4,16],[14,21],[66,21],[78,17],[86,3]];
  const bottom=u=>{for(let i=1;i<keel.length;i++)if(u<=keel[i][0]){const [a0,b0]=keel[i-1],[a1,b1]=keel[i];return Math.min(21-sunk,b0+(b1-b0)*(u-a0)/(a1-a0));}return 3;};
  for(let u=-6;u<=86;u++){
    const m=(u+6)/92,top=by+3+3*(1-Math.pow(2*m-1,2))-(u<-2||u>82?1:0),bot=by+bottom(u),x=bx+u;
    R(x,top,1,bot-top,'#4a2412');
    if(bot-top>4)R(x,top+4,1,Math.min(4,bot-top-4),'#7a401c');             // two strakes of planking
    if(bot-top>9)R(x,top+9,1,Math.min(4,bot-top-9),'#603016');
    R(x,top,1,3,'#ae682e');R(x,top,1,1,'#dc9e50');                       // the gunwale, lit
  }
  for(let i=1;i<5;i++){const u=i*17,m=(u+6)/92,top=by+3+3*(1-Math.pow(2*m-1,2));R(bx+u,top+3,1,by+bottom(u)-top-4,'#24100a');R(bx+u+2,top+4,1,1,'#c4c2ca');}
  R(bx+58,by+13,6,3,'#85653c');R(bx+58,by+13,6,1,'#a68450');R(bx+59,by+14,1,1,'#24100a');R(bx+62,by+14,1,1,'#24100a');   // a patch, nailed on
  {const c=plugged?'#dc9e50':'#000000';R(bx+41,by+10,3,1,c);R(bx+40,by+11,5,2,c);R(bx+41,by+13,3,1,c);}  // the round hole the rock knocked in
  if(plugged){R(bx+41,by+10,3,1,'#f6da9c');R(bx+41,by+13,3,1,'#b07a3c');}   // and the cork in it, lit from above
}
// Fennimore sitting in it, seen down to his lap. Rowing, he has his back to where he's going and leans
// into each stroke, his arm out and back; otherwise he holds the oars still.
function paintRower(x,y,now,{face=-1,rowing=true}){
  const t=now/320,out=rowing&&Math.sin(t)>0,dip=rowing?Math.cos(t)*3:2,pose=out?'reach':'half';
  ctx.save();ctx.beginPath();ctx.rect(0,0,W,y+6);ctx.clip();
  drawPerson('fennimore',x,y+20,{face,pose});ctx.restore();
  const [hx,hy]=handOf('fennimore',pose,x,y+20,face),f=-face;
  line(hx+5*f,hy-3-dip*0.3,hx-16*f,hy+12+dip,'#c8823c');R(hx-18*f-2,hy+11+dip,5,3,'#ae682e');
}
// The whole boat with him in it, further off: k is its size, 1 as drawn above, and x,y the middle of it at the water.
const FAR_BOAT=newCanvas(W,H);crisp(FAR_BOAT.getContext('2d'));
function paintFarDinghy(x,y,k,now){
  const main=ctx;ctx=FAR_BOAT.getContext('2d');ctx.clearRect(0,0,W,H);
  paintDinghy(100,100,now,{sunk:4,rower:{}});ctx=main;
  const w=Math.round(120*k),h=Math.round(64*k);   // the picture from 80,54 to 200,118, its bottom at the water
  ctx.drawImage(FAR_BOAT,80,54,120,64,Math.round(x-w/2),Math.round(y)-h,w,h);
}
