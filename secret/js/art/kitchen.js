"use strict";

/* ---------- the kitchen under the mountain ---------- */
{
  const CAVE=['#0c0a14','#18141f','#24202c','#26222e','#36323e','#4a4652','#63606c'],IRON=['#0c0a14','#18141f','#26222e','#36323e','#4a4652','#63606c','#807d88'],PAPER=['#64492c','#a68450','#c4a468','#dcc288','#efdcae','#f6da9c'];
  const POT={x:176,rim:38,foot:112};
  // rows of fire between x0 and x1, about `tall` high: tongues that jump, white at the root
  function blaze(x0,x1,y,tall,now){
    for(let x=x0;x<x1;x+=2){const mid=1-Math.abs((x-(x0+x1)/2)/((x1-x0)/2))**3*0.6,h=tall*mid*(0.45+smoothNoise(x/5,now/150,7)*0.6+noise(x*7+Math.floor(now/90))*0.35),sway=Math.sin(now/170+x/9)*1.6;
      for(let v=0;v<h;v++){const t=v/h;R(x+sway*t,y-v,t<0.6?3:2,1,t<0.16?'#ffffff':t<0.34?'#fff290':t<0.52?'#ffcc40':t<0.72?'#ff8a28':t<0.88?'#d24024':'#861a10');}}
  }
  function cave(){
    for(let y=0;y<122;y++)for(let x=0;x<W;x++){const wob=(smoothNoise(x/13,y/10,20)-0.5)*14,u=(x-y*0.35+wob)/24,k=Math.floor(u),f=u-k,vv=(y+x*0.12+wob+k*17)/17,m=Math.floor(vv),g=vv-m,t=noise(k*5.1+m*9.7);
      let v=1.4+t*2.2+(f<0.09?1.2:f>0.92?-1.6:0)+(g<0.1?1.3:g>0.9?-1.5:0)+(smoothNoise(x/2,y/2,3)-0.5)*0.8-Math.max(0,(26-y)/14)+Math.max(0,(y-70)/60);R(x,y,1,1,CAVE[clamp(Math.round(v),0,6)]);}
    // soot, up the wall behind the pot to the crack the steam goes out by
    for(let y=0;y<70;y++)for(let x=120;x<240;x++){const w=26+y*0.7,d=1-Math.abs(x-190+y*0.18)/w;if(d*1.1>fogDither(x,y)+0.15)R(x,y,1,1,d>0.75&&y<12?'#000000':'#0c0a14');}
    for(let i=0;i<22;i++){const x=i*15+noise(i)*10,h=5+noise(i+20)*19,w=3+noise(i*3)*3;for(let y=0;y<h;y++){const r=w*(1-y/h);R(x-r,y,r*2+1,1,'#18141f');R(x-r,y,1,1,'#4a4652');}if(h>16)R(x,h,1,2,'#5a6ee0');}   // stalactites
    boards(118,150,'#4a4652','#18141f','#63606c',160,'#36323e');R(0,117,W,2,'#0c0a14');
  }
  function doorway(){
    shaded(CAVE.slice(2),10,46,48,74,(x,y)=>{const dx=(x+0.5-34)/24,top=66-20*Math.sqrt(Math.max(0,1-dx*dx));return Math.abs(dx)>1||y<top?null:0.55-dx*0.3+(((y-46)%9)<1?-0.5:0)+(noise(Math.floor(y/9)*3+x*0.02)-0.5)*0.4;});
    for(let y=54;y<118;y++)for(let x=18;x<50;x++){const dx=(x+0.5-34)/16;if(y>=70-14*Math.sqrt(Math.max(0,1-dx*dx)))R(x,y,1,1,y>104?(y===105?'#63606c':'#26222e'):y>98?'#0c0a14':'#181468');}
    for(const [x,y] of [[24,66],[32,62],[41,70],[29,78],[44,84],[37,75]])R(x,y,1,1,'#c4c2ca');circ(41,64,2.4,'#e4e2e8');for(let x=18;x<50;x++){const h=4+6*smoothNoise(x/7,0,3);R(x,99-h,1,h,'#0a0834');}
    line(12,46,56,46,'#4a2412',1);
  }
  // the recipe: a great sheet of parchment nailed to the rock, curling at the corners
  function recipe(){
    shaded(PAPER,56,19,62,68,(x,y)=>{const l=58+Math.sin(y/6)*0.9,r=115+Math.sin(y/5+2)*0.9,t=21+Math.sin(x/8)*0.8,b=84+Math.sin(x/6)*1.4;if(x<l||x>r||y<t||y>b)return null;if(x-l+(b-y)<7||r-x+(y-t)<6)return x-l+(b-y)<5||r-x+(y-t)<4?null:0.95;return 0.66+(smoothNoise(x/9,y/9,6)-0.5)*0.55-(b-y<4||r-x<3?0.25:0);});
    for(const [x,y] of [[60,23],[86,22],[112,28]]){circ(x,y,1.5,'#26222e');R(x-1,y-1,1,1,'#a19ea8');}
    text('FOG SOUP',86,34,'#861a10');R(68,36,37,1,'#861a10');
    const ink='#36190e';for(let i=0;i<4;i++)for(const [y,w] of [[0,33-i*4],[3,28+i*2]]){for(let x=0;x<w;x+=1)if(noise(x*0.8+i*20+y*7)>0.18)R(74+x,43+i*10+y,1,1,ink);}
    for(let i=0;i<4;i++){R(64,42+i*10,5,5,'#ae2818');R(64,42+i*10,5,1,'#d24024');R(65,46+i*10,4,1,'#861a10');}
    circ(104,78,3.4,'#861a10');circ(103.5,77.5,2,'#d24024');R(100,51,5,3,'#a68450');R(80,71,6,4,'#a68450');   // sealing wax, and splashes of supper
  }
  function rules(){
    planks(254,22,54,46,WOOD.slice(1,7),4,true);R(257,25,48,40,'#18141f');R(257,25,48,1,'#0c0a14');for(let i=0;i<26;i++)R(258+noise(i)*42,27+noise(i*3)*35,5,1,'#26222e');   // a slate in a frame
    text('RULES',281,35,'#e4e2e8');R(268,37,27,1,'#a19ea8');for(let i=0;i<3;i++){R(261,42+i*8,1,4,'#ffcc40');for(let x=0;x<34-i*5;x++)if(noise(x*0.9+i*31)>0.2)R(265+x,43+i*8+(noise(x+i*9)>0.6?1:0),1,1,'#c4c2ca');}
    line(281,14,262,22,'#64492c');line(281,14,300,22,'#64492c');R(280,13,3,2,'#807d88');
  }
  // ladles, in every size there is
  function shelf(){
    R(248,70,66,3,'#945224');R(248,70,66,1,'#dc9e50');R(248,73,66,1,'#24100a');for(const x of [252,308])poly('#4a2412',x,73,x+3,73,x,79);
    for(const [x,h,c,l] of [[251,8,'#ae682e','#ecbc70'],[262,6,'#63606c','#a19ea8'],[273,9,'#1f6028','#70b848'],[283,5,'#ae682e','#dc9e50'],[295,8,'#5e100a','#ae2818'],[304,6,'#807d88','#c4c2ca']]){R(x,70-h,8,h,c);R(x,70-h,2,h,l);R(x-1,69-h,10,1,l);R(x+3,67-h,2,2,c);}
    for(let i=0;i<9;i++){const x=251+i*7,L=9+(i*5)%8,r=1.6+(i*3)%4*0.5,cols=i%3?['#807d88','#c4c2ca','#ffffff']:['#945224','#dc9e50','#f6da9c'];R(x,74,1,L,cols[0]);circ(x+0.5,74+L+r,r,cols[1]);R(x,74+L+r-1,1,1,cols[2]);}
  }
  // things a cook would leave about, if he'd only sat down for five minutes
  function clutter(){
    turned(WOOD.slice(1,7),300,102,128,t=>13+2.6*Math.sin(t*Math.PI),6);for(const y of [107,121]){R(285,y,30,2,'#26222e');R(285,y,30,1,'#63606c');}oval(300,102,13,2.8,'#24100a');oval(300,101.5,11.4,1.9,'#a68450');for(const [x,y] of [[294,100],[300,99],[306,100],[297,97],[303,97]]){circ(x,y,2.6,'#ae682e');R(x-1,y-2,1,1,'#ecbc70');}   // a barrel of onions
    // garlic and herbs, hung to dry; a string of copper pans
    line(60,0,60,8,'#64492c');for(let i=0;i<6;i++){circ(59+(i%2)*3,9+i*3.4,2.1,'#e4e2e8');R(58+(i%2)*3,8+i*3.4,1,1,'#ffffff');R(60+(i%2)*3,10+i*3.4,1,1,'#a19ea8');}
    for(const [x,s] of [[236,2],[243,7]]){line(x,0,x,7,'#64492c');for(let i=0;i<9;i++)line(x,7,x-5+i*1.3,18+noise(s+i)*5,i%2?'#1f6028':'#0e3216');R(x-1,8,3,2,'#a68450');}
    for(const [x,y,r] of [[84,6,4],[98,4,5]]){R(x,0,1,y,'#4a4652');shaded(['#4a2412','#7a401c','#ae682e','#dc9e50','#ecbc70'],x-r-1,y,r*2+3,r*2+2,(px,py)=>{const dx=(px-x)/r,dy=(py-y-r)/r;return dx*dx+dy*dy>1?null:0.5-(dx+dy)*0.35;});}
    // a ladder up to the rim, for stirring from
    for(const [x0,x1] of [[231,221],[241,231]]){line(x0,124,x1,40,'#36190e',3);line(x0,124,x1,40,'#945224');}for(let y=48;y<122;y+=9){const x=222+(y-40)*0.12;R(x,y,11,2,'#603016');R(x,y,11,1,'#ae682e');}
    for(const [x,y,w] of [[58,121,20],[62,117,14]]){R(x,y,w,4,'#4a2412');R(x,y,w,1,'#945224');circ(x+w,y+2,2,'#c8823c');R(x+w,y+2,1,1,'#7a401c');}   // spare logs
  }
  function pot(f){
    const lit=f.fire;oval(176,122,70,6,'#0c0a14');
    for(let y=POT.rim;y<POT.foot;y++){const v=y-POT.rim,w=60*Math.sqrt(Math.max(0,1-((v-27)/50)**2));for(let x=Math.round(176-w);x<176+w;x++){
      const dx=(x+0.5-176)/60,dy=(v-27)/50,nz=Math.sqrt(Math.max(0,1-dx*dx-dy*dy));let s=1.2+(-dx*0.62-dy*0.45+nz*0.55)*3+(smoothNoise(x/6,y/6,14)-0.5)*1.1;if(v%19===18)s-=1.3;if(v%19===0)s+=0.9;
      const glow=lit?Math.max(0,(v-38)/36)+Math.max(0,Math.abs(dx)-0.75)*1.2:0,warm=['#18141f','#2a1008','#5e100a','#861a10','#ae2818','#ec6630'];
      R(x,y,1,1,glow>fogDither(x,y)*0.9+0.12?warm[clamp(Math.round(glow*4.2+s*0.3),0,5)]:IRON[clamp(Math.round(s),0,6)]);}}
    for(let y=POT.rim+19;y<100;y+=19)for(let i=-5;i<=5;i++){const v=y-POT.rim,w=60*Math.sqrt(Math.max(0,1-((v-27)/50)**2)),x=176+Math.sin(i*0.27)*w;R(x,y-3,2,2,'#807d88');R(x+1,y-2,1,1,'#0c0a14');}   // rivets
    for(const [x,s] of [[114,1],[237,-1]]){circ(x,64,6,'#36323e');circ(x,64,3.6,'#0c0a14');R(x-5,60,2,6,'#807d88');R(x-3+(s<0?1:0),56,6,5,'#4a4652');R(x-3+(s<0?1:0),56,6,1,'#a19ea8');}
    oval(176,38,61,8.4,'#36323e');oval(176,37,60.5,7.6,'#63606c');oval(176,36.4,60,7,'#4a4652');oval(176,37.6,56.5,5.8,'#0c0a14');for(let i=0;i<40;i++){const a=Math.PI+i/40*Math.PI*0.55;R(176+Math.cos(a)*60,37+Math.sin(a)*7.4,2,1,'#a19ea8');}
  }
  // what's in it: a pool of soup that gets fuller and livelier
  function soup(f,now){
    const n=[f.pFish,f.pBottle,f.pTear].filter(Boolean).length;if(!n&&!f.fire)return;
    const [dark,mid,lit]=f.pBottle?['#46207a','#642a8c','#b050a4']:['#0e3216','#1f6028','#489a3c'],rx=44+n*4,hot=f.fire&&n===3;
    ctx.save();ctx.beginPath();ctx.ellipse(176,37.6,56.5,5.8,0,0,Math.PI*2);ctx.save();
    oval(176,39.5,rx,3.8,dark);oval(174,39,rx*0.86,2.6,mid);for(let i=0;i<7;i++)R(134+((noise(i)*84+now*0.004*(i%2?1:-1)+840)%84),37+(i%4),5+noise(i*3)*8,1,lit);
    if(f.pFish){const x=150+Math.sin(now/1500)*3;poly('#2c28a0',x,38,x+8,35,x+18,36,x+24,38);R(x+6,35,10,1,'#7894ec');line(x-10,38,x,38,'#c4c2ca');R(x+3,37,1,1,'#ffffff');poly('#4650d0',x+24,38,x+30,34,x+28,39);}
    if(f.fire)for(let i=0;i<(f.blazing?16:hot?8:3);i++){const t=(now/(700+noise(i)*500)+noise(i*3))%1,x=136+noise(i*7+Math.floor(now/(700+noise(i)*500)+noise(i*3)))*80,r=1+t*2.4;if(t<0.85){circ(x,39-t,r,lit);R(x-1,38-t-r*0.4,1,1,'#ffffff');}else for(const d of [-3,0,3])R(x+d,36-Math.abs(d)*0.3,1,1,lit);}
    ctx.restore();ctx.restore();
  }
  function logs(f,now){
    for(let i=0;i<11;i++){const x0=120+i*11,x1=136+i*9;line(x0,122,x1,111,'#24100a',5);line(x0,121,x1,110,f.fire?'#5e100a':i%2?'#603016':'#4a2412',4);line(x0,120,x1,109,f.fire?(noise(i+Math.floor(now/300))>0.5?'#ff8a28':'#d24024'):'#945224');circ(x0+1.5,121.5,2.4,f.fire?'#ec6630':'#ae682e');R(x0+1,121,1,1,'#4a2412');}
  }
  // something on its way from his hand into the pot, or into the fire
  let flying=null;
  throwInto=async(id,where,x=hero.x,y=hero.y-34)=>{flying={id,from:[x,y],to:where==='pot'?[172,36]:[158,114],h:where==='pot'?34:12};await animate('something is thrown',where==='pot'?700:480);flying=null;if(where==='pot'){Sound.sfx('splash');animate('it lands in the pot',800);}};
  function icon(id,x,y,turn){ctx.save();ctx.translate(Math.round(x),Math.round(y));ctx.rotate(Math.round(turn*4)*Math.PI/2);for(const [a,b,w,h,c] of ITEMS[id].icon)R(a-7,b-7,w,h,c);ctx.restore();}
  defineRoom('kitchen',{
    mood:{shadow:[50,14,30],dark:0.38,light:[255,214,150],bright:0.16},
    draw(now){
      const f=flags(),caught=during('fire catches'),roared=during('fire roars');
      still('kitchen-cave',()=>{cave();doorway();recipe();rules();shelf();});
      layer(123,()=>{
        still(f.fire?'kitchen-pot-lit':'kitchen-pot',()=>pot(f));soup(f,now);logs(f,now);
        const p=during('something is thrown'),splash=during('it lands in the pot');
        if(p!==null&&flying&&flying.to[1]<60){const [x,y]=thrown(p,flying.from,flying.to,flying.h);icon(flying.id,x,y,p*2);}
        if(splash!==null)for(let i=0;i<16;i++){const a=-Math.PI*(0.15+noise(i)*0.7),v=26+noise(i*3)*30,t=splash;R(172+Math.cos(a)*v*t,36+Math.sin(a)*v*t+46*t*t,2,2,i%3?'#7894ec':f.pBottle?'#eca0d8':'#cce0fc');}
        if(f.fire){const big=f.blazing?(roared===null?56:18+38*roared):(caught===null?18:18*caught),spread=caught===null?1:0.15+0.85*caught,m=150+26*spread;blaze(m-54*spread,m+54*spread,122,big,now);}
        for(const [x,s] of [[112,2],[136,5],[208,7],[238,3]]){boulder(x,121,8,6,f.fire?['#24100a','#5a2c22','#7c4030','#a05a40','#c47a54']:GREY.slice(0,6),s);}
        if(p!==null&&flying&&flying.to[1]>60){const [x,y]=thrown(p,flying.from,flying.to,flying.h);icon(flying.id,x,y,p*2);}
        if(f.blazing)for(let i=0;i<9;i++){const t=(now/2400+noise(i))%1,x=120+noise(i*3)*112+Math.sin(t*9+i)*10,y=104-t*104;R(x,y,4,3,t<0.35?'#ffe45c':t<0.7?'#efdcae':'#807d88');R(x,y+(Math.floor(now/120+i)%2)*2,4,1,t<0.6?'#ff8a28':'#4a4652');}   // burning pages, going up
      });
      layer(124,()=>still('kitchen-things',clutter));
      // steam: from a sulky thread to a great column, off up the crack
      if(f.fire){const n=f.blazing?40:10;for(let i=0;i<n;i++){const t=(now/(f.blazing?1700:3400)+noise(i))%1,s=f.blazing?1:0.55,x=140+noise(i*3)*76+Math.sin(t*6+i)*7+t*8,y=33-t*46,r=(4+t*10)*s;ctx.globalAlpha=0.75-t*0.45;oval(x,y,r*1.3,r*0.7,t<0.3?'#e4e2e8':t<0.65?'#c4c2ca':'#807d88');}ctx.globalAlpha=1;}
      if(!f.showdown)layer(117,()=>paintGhost(262,114,now,{face:-1}));
      else{
        speaksAt('barnacle',281,16);
        if(f.showdown)layer(116,()=>{ctx.globalAlpha=0.28+0.1*Math.sin(now/500);drawPerson('barnacle',282,113+Math.sin(now/700)*2,{face:-1,placed:true});ctx.globalAlpha=1;speaksAt('barnacle',281,30);});   // just a draught
        // the inspector marches in, and Pruitt trots in after her
        const p=during('they come in'),gx=p===null?74:28+46*part(p,0,0.7),px=p===null?50:20+30*part(p,0.35,1),step=(q,k)=>p===null?0:Math.round(2*Math.abs(Math.sin(q*k)));
        layer(127,()=>drawPerson('grimsby',gx,127,{face:1,lift:p!==null&&p<0.7?step(p,18):0}));
        if(p===null||p>0.35)layer(125,()=>drawPerson('pruitt',px,125,{face:1,placed:true,lift:step(p,30)}));
      }
    },
    atmosphere(now){
      const f=flags();
      if(f.fire){const k=f.blazing?1:0.6;light(176,112,f.blazing?190:96,'255,150,50',0.48*k*flicker(now,2));for(let i=0;i<(f.blazing?26:8);i++){const t=(now/(1100+noise(i)*900)+noise(i*7))%1;R(126+noise(i*5)*100+Math.sin(t*8+i)*5,116-t*(f.blazing?96:44),1,1,t<0.5?'#ffe45c':'#ff8a28');}}   // sparks
      else light(34,80,40,'120,150,255',0.16);
      if(!f.showdown)light(262,86,36,'140,180,255',0.2);
      light(281,44,40,'255,200,120',0.1);
    },
  });
}
