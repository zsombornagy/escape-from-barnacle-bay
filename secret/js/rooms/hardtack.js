"use strict";

/* ---------- Captain Hardtack and his chair ----------
   At rest he sits behind his table. When he shows off, the chair scrapes out into the room and he
   goes and stands in front of the table (the hardUp flag). Later he sits down on it out there, and
   shuffles back in. Every move is a motion (js/engine/motion.js), and hardtackNow() says where he
   and his chair are at each moment of it. */
const TABLED=[72,119],PULLED=[112,123],SHOWING=[70,129];   // behind the table; the chair out in the room; where he shows off
let byChair='',forkUp=false;   // for a moment, in a script: he 'sits' or 'stands' out there; the fork is on the seat

// A sitting picture of him: his own, folded at the hips. His feet are at the same place, 8 pixels nearer his hat.
function sittingHardtack(){
  if(SPRITES['hardtack-sits'])return;
  const own=spriteCanvas('hardtack'),down=(x,y,w,h,dx,dy)=>ctx.drawImage(own,x,y,w,h,x+dx,y+dy,w,h);
  figure('hardtack-sits',36,47,()=>{
    down(0,33,16,7,0,-1);                                             // his coat tails, over the seat
    R(9,32,16,6,'#18141f');R(9,32,15,2,'#36323e');R(20,34,6,7,'#18141f');R(20,34,2,6,'#26222e');   // one leg, bent
    R(11,34,18,5,'#26222e');R(11,34,17,1,'#4a4652');R(25,36,5,5,'#26222e');R(25,36,1,5,'#36323e');
    down(5,43,12,12,8,-8);down(16,43,14,12,6,-8);                     // his boots
    down(0,0,30,33,0,0);
  });
}
// The chair, seen from the side, its back to the left: oak, and a seat with a dip worn into it.
function paintSeat(x,y){
  const [dark,wood,lit,edge]=['#36190e','#603016','#945224','#dc9e50'];
  shadow(x,y,13,0.35);
  R(x-7,y-13,2,13,dark);R(x+7,y-13,2,13,dark);                         // the far legs
  R(x-10,y-14,3,14,wood);R(x-10,y-14,1,14,lit);R(x+9,y-13,3,13,wood);R(x+9,y-13,1,13,lit);R(x-7,y-6,16,1,lit);
  R(x-13,y-42,10,20,dark);for(const u of [-11,-8,-5])R(x+u,y-40,2,19,wood),R(x+u,y-40,1,19,lit);   // its back, turned a little to us
  R(x-14,y-45,12,5,wood);R(x-14,y-45,12,1,edge);R(x-14,y-41,12,1,dark);R(x-14,y-40,3,26,wood);R(x-14,y-40,1,26,lit);R(x-4,y-40,2,25,wood);R(x-4,y-40,1,25,lit);
  R(x-12,y-24,8,2,lit);circ(x-12.5,y-46,1.6,lit);circ(x-3,y-46,1.6,lit);
  R(x-11,y-16,24,4,wood);R(x-11,y-16,24,1,edge);R(x-11,y-13,24,1,dark);R(x-4,y-16,11,1,lit);R(x-3,y-15,9,1,dark);   // the seat
}
const paintFork=(x,y)=>{R(x,y-6,1,6,'#c4c2ca');R(x+1,y-4,1,3,'#a19ea8');for(const d of [-2,0,2])R(x+d,y-10,1,4,'#e4e2e8');R(x-2,y-7,5,1,'#c4c2ca');};

// Where they are now: {chair:[x,y], he:[x,y], sits, face, lift, tip (how far he has toppled, 0 to 1)}
function hardtackNow(now){
  const between=([x,y],[u,v],p)=>[x+(u-x)*p,y+(v-y)*p],ease=p=>p*p*(3-2*p),stomp=p=>Math.round(3*Math.abs(Math.sin(p*Math.PI*4)));
  let p=during('hardtack gets up');
  if(p!==null){
    if(p<0.4){const q=part(p,0,0.34),at=between(TABLED,PULLED,Math.floor(q*7)/7);return {chair:at,he:at,sits:true,face:1,lift:Math.round(8*(1-q))};}   // in jerks, as it scrapes
    if(p<0.55)return {chair:PULLED,he:PULLED,face:1,lift:Math.round(12*Math.sin(part(p,0.4,0.55)*Math.PI))};
    const q=part(p,0.55,1);return {chair:PULLED,he:between(PULLED,SHOWING,ease(q)),face:-1,lift:stomp(q)};
  }
  if((p=during('hardtack sits down'))!==null){
    if(p<0.65){const q=part(p,0,0.65);return {chair:PULLED,he:between(SHOWING,PULLED,ease(q)),face:1,lift:stomp(q)};}
    return p<0.85?{chair:PULLED,he:PULLED,face:1}:{chair:PULLED,he:PULLED,face:1,sits:true};
  }
  if((p=during('hardtack is bitten'))!==null)return {chair:PULLED,he:PULLED,face:1,lift:Math.round(34*Math.sin(p*Math.PI)),ouch:true};
  if((p=during('hardtack goes back'))!==null){const at=between(PULLED,TABLED,Math.floor(p*8)/8);return {chair:at,he:at,sits:true,face:1,lift:Math.round(8*p)};}
  if((p=during('hardtack nods off'))!==null)return {chair:PULLED,he:SHOWING,face:1,tip:p<0.55?0.05*Math.sin(p*17):0.05+0.95*part(p,0.55,1)**2};
  if(flags().closed)return {chair:PULLED,he:SHOWING,tip:1};
  if(byChair)return {chair:PULLED,he:PULLED,sits:byChair==='sits',face:1};
  if(flags().hardUp){   // wrestling the air, unless he's telling somebody about it
    const t=Math.floor(now/260)%14,lunge=speech?0:[0,2,4,4,2,0,0,-2,-4,-4,-2,0,0,0][t];
    return {chair:PULLED,he:[SHOWING[0]+lunge,SHOWING[1]],face:t>6&&t<12&&!speech?-1:1,lift:!speech&&(t===2||t===8)?2:0};
  }
  return {chair:[TABLED[0]-6,TABLED[1]]};
}
// He topples over backwards like a felled tree: his picture, facing left, turned about his heels.
function paintToppling(x,y,p){
  const s=SPRITES.hardtack,own=spriteCanvas('hardtack'),a=p*Math.PI/2,thick=1-0.3*p;
  shadow(x+p*26,y+1,16+p*16,0.4);
  for(let up=0;up<s.h;up+=0.5)for(let u=0;u<s.w;u+=0.5){   // u from his back to his front
    const X=x+(12-u)*Math.cos(a)+up*Math.sin(a),Y=y-up*Math.cos(a)-u*thick*Math.sin(a);
    ctx.drawImage(own,Math.floor(u),s.h-1-Math.floor(up),1,1,Math.round(X),Math.round(Y),1,1);
  }
}
const zed=(x,y,s)=>{R(x,y,s,1,'#c4c2ca');line(x+s-1,y,x,y+s-1,'#c4c2ca');R(x,y+s-1,s,1,'#c4c2ca');};
function paintHardtack(now){
  sittingHardtack();
  const {chair,he,sits,face,lift=0,tip,ouch}=hardtackNow(now),behind=chair[0]<100;
  layer(behind?120:chair[1]-1,()=>paintSeat(...chair));
  if(forkUp)layer(chair[1]-0.5,()=>paintFork(chair[0]+1,chair[1]-15));
  if(!he)return;
  if(tip===1){   // out cold, and snoring
    paintOnce('hardtack-asleep',()=>paintToppling(...SHOWING,1));
    layer(he[1],()=>ctx.drawImage(STILL['hardtack-asleep'],0,0));speaksAt('hardtack',118,106);
    for(let i=0;i<3;i++){const t=(now/3600+i/3)%1;layer(141,()=>zed(122+t*12+Math.sin(t*9)*2,112-t*26,t>0.45?4:3));}
  }
  else if(tip!==undefined)layer(he[1],()=>paintToppling(...he,tip));
  else layer(sits&&behind?120.5:he[1],()=>drawPerson('hardtack',he[0]+(sits?3:0),he[1],{placed:true,face,lift,sprite:sits?'hardtack-sits':undefined}));
  if(ouch&&lift>8)layer(140,()=>{for(let i=0;i<6;i++){const a=i/6*Math.PI*2;R(he[0]+Math.cos(a)*22,he[1]-26-lift+Math.sin(a)*22,2,2,i%2?'#ffe45c':'#ffffff');}});
}

async function hardtackUp(){
  flags().hardUp=true;Sound.sfx('creak');hop(140,131,7,420);hero.face=-1;   // out of his way
  const up=animate('hardtack gets up',1900);await wait(780);Sound.sfx('coconut');await up;
}
// The fork is on the seat, and he sits down on it.
async function hardtackBitten(){
  hop(146,130,5,300);Sound.sfx('creak');await animate('hardtack sits down',1500);
  byChair='sits';await wait(700);byChair='stands';
  const leap=animate('hardtack is bitten',650);Sound.sfx('coconut');forkUp=false;
  await Promise.all([leap,tell('hardtack',"YEEEOWCH!")]);
}
async function hardtackBack(){Sound.sfx('creak');byChair='';await animate('hardtack goes back',1100);flags().hardUp=false;}
async function hardtackAsleep(){
  if(!flags().hardUp)await hardtackUp();
  const down=animate('hardtack nods off',1500);await wait(1350);Sound.sfx('coconut');await down;
  flags().closed=true;flags().hardUp=false;
}
