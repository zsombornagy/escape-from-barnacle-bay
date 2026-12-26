"use strict";

/* ---------- beach: the beach at sunset, where Fennimore wakes up ---------- */
{
  function drawBeach(now){
    paintSunset(now);paintSea(now);paintFogBank(now);paintRowingOut(72,80,now);paintReef(now);paintRowingOut(80,H,now);paintCompassGlow(now);paintCliff();paintTrail();
    paintArch();paintSand(now);paintSign();paintThings(now);paintForeground(now);
  }
  // The evening sky: the setting sun, long clouds, and a far headland with peaks.
  function paintSunset(now){
    nightSky(now,40,['#0a0834','#2c28a0']);
    grad('#2c28a0','#d474bc',34,50,true);grad('#d474bc','#ffac30',50,59,true);
    // setting sun and long clouds
    circ(64,57,11,'#ffcc40');circ(64,57,8,'#fff290');
    for(const [s,o,y,w,c] of [[0.002,40,20,70,'#2e1660'],[0.0014,230,31,96,'#46207a'],[0.0026,350,44,60,'#8a3a98']]){
      const x=drift(now,s,o,440);poly(c,x,y,x+w*0.2,y-4,x+w*0.45,y-3,x+w*0.6,y-7,x+w*0.8,y-2,x+w,y,x+w*0.7,y+3,x+w*0.25,y+3);
      R(x+w*0.2,y+3,w*0.5,1,'#eca0d8');
    }
    // far headland with peaks
    poly('#2e1660',70,59,92,48,101,51,114,38,121,43,127,41,142,52,158,47,180,59);
    poly('#46207a',114,38,117,49,108,59,100,59,108,48);
  }
  function paintSea(now){
    grad('#2c28a0','#05041c',58,98,true);R(0,58,W,1,'#d474bc');
    for(let i=0;i<46;i++){const x=(noise(i)*340+now*0.006*(1+i%3))%340-10,y=61+noise(i+8)*34;R(x,y,3+(y-58)/5,1,i%3?'#3838bc':'#5a6ee0');}
    for(let i=0;i<17;i++){const w=24-i+Math.sin(now/300+i*2)*6;R(64-w/2+Math.sin(i*2.3)*3,60+i*2.1,w,1,i<8?'#ffcc40':'#ff8a28');}
  }
  // The wall of fog past the reef, swallowing the foot of the headland, with the sun going down into it.
  function paintFogBank(now){
    fogRow('beach-fog-far',59,7,['#eca0d8','#d474bc','#b050a4','#8a3a98'],11);
    fogRow('beach-fog-mid',63,7,['#fcd8b4','#eca0d8','#d474bc','#b050a4','#8a3a98'],47);
    fogRow('beach-fog-near',68,6,['#e4e2e8','#c4c2ca','#a19ea8','#807d88','#642a8c'],83);
    driftFog('beach-fog-far',now*0.0008);driftFog('beach-fog-mid',now*0.0018);
    paintRowingOut(0,72,now);driftFog('beach-fog-near',now*0.0034);
    light(64,54,34,'255,190,110',0.35);   // the sun through it
  }
  // The jungle, climbing away from the sand, with boulders at its foot.
  function paintCliff(){
    poly('#04120a',164,98,170,52,180,36,196,30,214,18,236,26,258,12,286,22,305,14,320,20,320,98);
    still('beach-cliff',()=>{ // rows of leafy clumps, lit from the sunset on the left
      const leaves=['#04120a','#082010','#0e3216','#15481e','#1f6028','#2e7c32'];
      for(let row=0,y=26;y<84;row++,y+=10)for(let x=170+(row%2)*10;x<334;x+=20){
        const jx=x+(noise(row*31+x)-0.5)*8,jy=y+(noise(row*17+x)-0.5)*5;
        if(jy<24+Math.max(0,200-jx)*0.7)continue;
        foliage(jx,jy,11+noise(x+row)*5,8+noise(x*3+row)*3,leaves,row*100+x,-0.75,-0.65,row*0.12);
      }
    });
    still('beach-boulders',()=>{for(const [x,y,w] of [[316,70,14],[290,84,22],[170,90,10],[224,86,13]])boulder(x,y,w,w*0.7,['#0c0a14','#18141f','#26222e','#36323e','#4a4652','#63606c','#807d88'],x);});
  }
  // The jungle trail: an arch between two old trunks leaning together under a branch; inside, the
  // dark goes back in layers to a glimmer of green far in, and the path winds towards it.
  function paintTrail(){
    poly('#04120a',184,98,185,82,188,71,194,64,202,60,210,61,216,66,220,75,222,86,223,98);
    poly('#000000',189,98,190,84,193,75,198,69,204,67,210,69,214,75,216,84,217,98);
    for(const [x,y,w,c] of [[200,80,5,'#0e3216'],[199,81,7,'#0e3216'],[201,81,3,'#1f6028'],[200,82,5,'#15481e'],[202,82,1,'#2e7c32']])R(x,y,w,1,c);   // a glimmer far in
    for(let y=103;y>=80;y--){ // the path, row by row, narrowing and winding into the far light
      const t=(103-y)/23,c=205-7*Math.sin(t*2.8)+3*t,hw=1.5+17*Math.pow(1-t,1.4);
      R(c-hw,y,hw*2,1,t<0.45?'#a68450':t<0.75?'#85653c':'#64492c');
      if(hw>2){R(c-hw,y,1,1,'#453320');R(c+hw-1,y,1,1,'#453320');}
    }
    line(193,93,213,91,'#24100a');line(193,92,213,90,'#4a2412');               // a root across the path
    for(const [x,y] of [[198,99],[209,96],[202,89]])R(x,y,3,1,'#c4a468');       // pebbles catching the light
  }
  // The two trunks, thick at the foot with flaring roots, upright low down and bending in towards
  // each other above, lit on the side towards the sunset.
  function paintArch(){
    for(const [x0,x1,w,dir] of [[186,197,6,1],[221,211,6,-1]]){
      for(let y=98;y>=62;y--){const t=(98-y)/36,x=x0+(x1-x0)*Math.pow(t,2.4),ww=w-t*2.5;
        R(x-ww/2,y,ww,1,'#24100a');R(x-ww/2,y,1,1,dir>0?'#7a401c':'#4a2412');if(dir<0)R(x+ww/2-1,y,1,1,'#140806');}
      for(let i=0;i<3;i++)line(x0,94,x0+(i-1)*4-dir*1,99,'#24100a');           // roots
    }
    for(const [x,y,rx] of [[192,62,7],[204,58,8],[216,61,7]])                   // leaves hanging over the arch
      foliage(x,y,rx,4,['#04120a','#082010','#0e3216','#15481e','#1f6028'],x*7,-0.75,-0.65,0.3);
    // vines hanging at the sides of the arch, leaving it open
    for(const [x,l] of [[189,24],[193,13],[196,7],[212,6],[215,15],[219,22]]){
      for(let y=0;y<l;y++){const vx=x+Math.round(Math.sin(y/4+x)*0.8);R(vx,66+y,1,1,y%5===4?'#2e7c32':'#15481e');}
      R(x-1,66+l,2,2,'#1f6028');
    }
  }
  // The sand, the waterline, and what lies about on it.
  function paintSand(now){
    grad('#a68450','#64492c',94,150);
    const shore=x=>101-10*Math.pow(x/176,1.3);   // the waterline: a bay, low on the left, sweeping up and away to the jungle
    for(let x=0;x<176;x++){const y=shore(x);if(y>94)R(x,94,1,y-94,'#0a0834');}   // the shallows, down to the waterline
    poly('#c4a468',0,shore(0)+1,44,shore(44)+1,88,shore(88)+1,132,shore(132)+1,176,shore(176)+1,150,112,96,120,40,150,0,150);
    for(let x=0;x<176;x+=2){const y=Math.round(shore(x)),t=Math.round(Math.sin(now/700+x/17)*1.8+Math.sin(x/9));R(x,y-2+t,2,1,'#e4e2e8');R(x,y-1+t,2,1,'#a0bcf4');if(x%6===0)R(x,y+2+t,3,1,'#dcc288');}
    still('beach-sand',()=>{mottle(0,100,W,50,60,'#85653c',3);mottle(0,100,170,50,16,'#efdcae',80);});
    for(const [x,y] of [[46,141],[112,146],[214,112],[272,143],[120,104]]){R(x,y,3,2,'#efdcae');R(x+1,y-1,1,1,'#de9a70');R(x,y+2,4,1,'#453320');}
    for(const [x,y] of [[281,98]])for(let i=-4;i<5;i++)line(x,y,x+i*1.6,y-6+Math.abs(i),i%2?'#2e7c32':'#15481e');
    still('beach-trail-ferns',()=>{const cols=['#0e3216','#1f6028','#2e7c32','#489a3c'];fern(181,100,11,cols,4);fern(227,100,12,cols,9);broadleaf(176,101,9,['#0e3216','#1f6028','#2e7c32'],6);});
    shadow(262,131,20,0.35);
    const k=slid(),[bx,by]=boatAt(k);if(k<0.6)shadow(Math.round(bx+40),Math.round(by+21),48,0.35*(1-k/0.6));   // the boat's goes with it, and is gone once it's afloat
  }
  // The sign to the docks.
  function paintSign(){
    layer(133,()=>{
      R(305,106,4,27,'#4a2412');R(305,106,1,27,'#945224');
      poly('#7a401c',286,100,312,98,319,104,312,110,286,109);R(287,100,25,1,'#ae682e');text('DOCKS>',301,107,'#f6da9c');
    });
  }
  // The boat and the palm, and the things that come and go: the crab, the bottle, the stick, the coconut.
  function paintThings(now){
    if(voyage==='ashore')towRope(ROPE);
    if(voyage==='ashore'||voyage==='afloat')layer(voyage==='ashore'?121:95,()=>drawBoat(now));
    layer(121,paintMooring);
    if(crabBack)layer(126,()=>crabSaysGoodbye(now));
    layer(134,()=>drawPalm(now));
    const taking=during('crab takes coconut'),running=during('crab runs');
    if(running!==null)crabRuns(running);
    else if(!flags().crabGone)layer(124,()=>{drawCrab(150,124,now);if(taking!==null)coconut(143+7*taking,121-9*Math.sin(taking*Math.PI/2));});
    if(!flags().bottle)layer(127,()=>{R(160,119,5,8,'#2e7c32');R(161,117,3,2,'#1f6028');R(161,115,3,2,'#dc9e50');R(160,121,1,5,'#a4d458');R(161,122,3,3,'#efdcae');});
    if(!flags().stick){line(192,138,211,135,'#603016',2);line(192,137,210,134,'#c8823c');line(202,136,206,132,'#945224');}
    const falling=during('coconut falls');
    if(falling!==null)coconutFalls(falling);else if(flags().cocoDown&&!flags().coco)layer(138,()=>coconut(243,134));   // in front of his foot, where it fell
  }
  // Close to us: a big dark rock in each corner, wreck timbers, and fronds of a palm out of the picture.
  function paintForeground(now){
    layer(150,()=>{
      still('beach-corner-rock',()=>boulder(8,158,30,20,['#000000','#05041c','#0c0a14','#18141f','#26222e','#36323e'],11,0.2,-0.9));
      poly('#140806',22,150,26,140,31,136,35,142,40,150);
      frameFronds(now);
      still('beach-foreground-rock',()=>boulder(312,152,26,13,['#000000','#0c0a14','#18141f','#26222e','#36323e','#4a4652'],7));
    });
  }
  function coconut(x,y){circ(x,y,3.5,'#4a2412');R(x-2,y-2,2,1,'#c8823c');R(x+1,y,1,1,'#140806');}
  // From the crown onto his foot, then a roll and a last little bounce to where it comes to rest.
  function coconutFalls(p){
    const drop=part(p,0,0.5),first=part(p,0.5,0.82),last=part(p,0.82,1);
    const x=263-13*drop-7*first,y=43+(drop<1?88*drop*drop:88+3*first-48*first*(1-first)-12*last*(1-last));
    layer(138,()=>coconut(x,y));
  }
  // The crab makes off with the coconut held over its head, sideways, in front of the palm and behind the rock in the corner.
  function crabRuns(p){
    const x=150+163*p,y=124+18*part(p,0.1,0.6)+14*part(p,0.85,1),step=Math.floor(p*44)%2;
    layer(Math.min(149,y),()=>{
      if(p<0.9)shadow(x,y,9,0.3);
      drawSpritePart('crab',x,y,[0,6,19,7],0,-step);drawSpritePart('crab',x,y,[5,0,9,6],0,-step);
      drawSpritePart('crab',x,y,[0,0,5,6],2,-step-2);drawSpritePart('crab',x,y,[14,0,5,6],-2,-step-2);
      coconut(x,y-15-step);
    });
  }
  // At the very end it's back, with its coconut: it puts it down where the boat was and waves a claw.
  function crabSaysGoodbye(now){
    const p=during('crab comes back')??1,x=Math.round(330-226*p),y=126,step=p<1?Math.floor(p*60)%2:0,waving=during('crab waves'),wave=waving===null?0:Math.floor(waving*10)%2*3+2;
    shadow(x,y,9,0.3);
    drawSpritePart('crab',x,y,[0,6,19,7],0,-step);drawSpritePart('crab',x,y,[5,0,9,6],0,-step);
    drawSpritePart('crab',x,y,[0,0,5,6],p<1?2:0,p<1?-step-2:-wave);drawSpritePart('crab',x,y,[14,0,5,6],p<1?-2:0,p<1?-step-2:0);
    if(p<1)coconut(x,y-15-step);else coconut(x+15,y-3);
  }
  function drawPalm(now){
    const shaking=during('palm shakes'),shake=shaking===null?0:Math.sin(shaking*40)*3*(1-shaking);
    const sway=Math.sin(now/1100)*1.5+shake*2;
    // the trunk leans out hard from its foot and straightens towards the crown, ringed
    const at=t=>244+19*(1-Math.pow(1-t,2.2));
    for(let i=0;i<24;i++){const t=i/23,x=at(t)+shake*t*t*0.6,y=134-i*3.9,w=8-t*3;R(x,y,w,4,'#603016');R(x,y,w*0.45,4,'#ae682e');R(x-1,y+3,w+2,1,'#24100a');}
    const tx=263+shake*0.6,ty=39;
    // fronds: each arches out from the crown and droops, its leaflets hanging below, dark underneath
    for(const [dx,dy,c,lit] of [[-12,-20,'#2e7c32','#489a3c'],[34,20,'#2e7c32','#489a3c'],[-36,14,'#2e7c32','#489a3c'],[10,-19,'#489a3c','#70b848'],
                                [30,-3,'#489a3c','#a4d458'],[-30,-4,'#489a3c','#a4d458'],[-20,20,'#2e7c32','#70b848'],[18,16,'#489a3c','#a4d458']]){
      const pt=t=>[tx+dx*t+sway*t,ty+dy*t*t-12*t*(1-t)];
      for(let i=1;i<=16;i++){const t=i/16,[x,y]=pt(t),len=7*Math.sin(Math.PI*Math.min(0.95,t*0.8+0.1)),side=dx>0?2:-2;
        line(x+side,y+len,x+side,y+len+1,'#0e3216');line(x,y,x+side,y+len,c);}
      for(let i=0;i<=16;i++){const [x,y]=pt(i/16);R(x,y-1,2,1,lit);}
    }
    if(!flags().cocoDown&&during('coconut falls')===null){circ(263,43,3.5,'#4a2412');R(261,41,2,1,'#c8823c');R(260,44,1,2,'#140806');}
  }
  // Fronds of a palm that stands just out of the picture, top left: dark against the evening sky,
  // a little light along their tops, swaying slowly. They frame the sunset without covering it.
  function frameFronds(now){
    const sway=Math.sin(now/1300)*1.2;
    for(const [x0,y0,dx,dy,n] of [[-22,-14,96,26,34],[-20,0,66,38,24],[-12,-20,40,38,16]]){
      const pt=t=>[x0+dx*t+sway*t*t,y0+dy*t*t-14*t*(1-t)];
      for(let i=0;i<=n;i++){const t=i/n,[x,y]=pt(t),len=17*Math.sin(Math.PI*Math.min(0.97,t*0.85+0.12));
        line(x,y,x+3,y+len,'#04120a',2);line(x,y,x-4,y+len*0.8,'#04120a',2);}
      for(let i=0;i<=n;i++){const [x,y]=pt(i/n);R(x,y-1,3,2,'#04120a');R(x,y-1,2,1,'#15481e');}
    }
  }
  function drawCrab(x,y,now){
    // it sits, snaps its claws now and then, and every few seconds shuffles two pixels sideways
    const t=now%6000,there=t<3000,step=Math.floor(t%3000/75),moving=step<4,dx=there?(moving?step-2:2):(moving?2-step:-2);
    const snap=!moving&&(t%3000>1200&&t%3000<1500)?1:0,lift=moving&&step%2?1:0;x+=dx;
    shadow(x,y,9,0.3);
    drawSpritePart('crab',x,y,[0,6,19,7],0,-lift);
    drawSpritePart('crab',x,y,[5,0,9,6],0,-lift);
    drawSpritePart('crab',x,y,[0,0,5,6],0,-lift-snap);drawSpritePart('crab',x,y,[14,0,5,6],0,-lift-snap);
  }
  // Where the boat is: on the sand, and at the end sliding down it (k of the way, 0 to 1) until it's afloat.
  const ASHORE=[18,100],AFLOAT=[10,75];
  const slid=()=>voyage==='ashore'?0:part(during('boat slides')??1,0,1)**1.7;
  function boatAt(k=slid()){return [0,1].map(i=>ASHORE[i]+(AFLOAT[i]-ASHORE[i])*k);}
  function drawBoat(now){
    const k=slid(),rocking=during('boat rocks'),budging=during('boat budges');let [bx,by]=boatAt(k);
    if(rocking!==null)by+=Math.round(Math.sin(rocking*20)*1.4*(1-rocking));
    else if(k===1)by+=Math.round(Math.sin(now/600)*0.8);                              // the swell
    if(budging!==null){const p=Math.sin(Math.PI*budging);bx-=3*p;by-=1.4*p;}           // it gives a little, and slides back
    paintDinghy(Math.round(bx),Math.round(by),now,{plugged:!!flags().plugged,sunk:Math.round(4*part(k,0.7,1)),rower:voyage==='afloat'&&hero.hidden?{rowing:false}:null});
    if(k===1)for(let u=-5;u<84;u+=3)if(noise(u+Math.floor(now/400))<0.55)R(bx+u+2,AFLOAT[1]+17,3,1,'#a0bcf4');   // the water along it
    if(k)towRope(ropeDragged(k));
  }
  // On its way out, at p of the way: the middle of it at the water, and its size.
  function outAt(p){const y=66+26*(1-p)**1.15;return [50+42*p,y,0.12+0.88*((y-66)/26)**2];}
  // Rowing out, it gets smaller as it gets further away: up the picture, through the gap in the reef and
  // on into the fog bank. Painted between the things it's in front of and those it's behind: only if
  // the water it's on is between near and far down the picture.
  function paintRowingOut(near,far,now){
    const p=during('rows out');if(p===null)return;
    const [x,y,k]=outAt(p);if(y<near||y>=far)return;
    paintFarDinghy(x,y+Math.sin(now/600)*k,k,now);
    for(let i=0;i<4;i++)R(x-46*k-6*k*i,y-1+i%2,5*k,1,'#7894ec');                       // the wake
  }
  // The compass, glowing in the boat, and for a moment still through the fog when there's nothing else to see.
  function paintCompassGlow(now){
    const p=during('rows out');if(p===null)return;
    const [x,y,k]=outAt(p),r=3+6*k;if(p<0.97)glow(x+17*k,y-14*k-1,r*(0.9+0.1*Math.sin(now/300)),['#b0ece4','#6cccca','#34aab4','#1c849c']);
  }
  // The reef the dinghy hit on the way in: black rocks just out of the water, in two stretches with a
  // way through between them, and the swell breaking white over each in turn.
  const REEF=[[2,80,'1221'],[9,79,'13432111'],[21,80,'121'],[29,78,'112353211'],[41,79,'1211'],[85,79,'121'],[92,80,'11245432211'],[106,78,'1231'],[114,79,'1112321'],[128,80,'13421'],[137,78,'11'],[144,80,'1123543211']];   // x, waterline, the height of each column
  function paintReef(now){
    REEF.forEach(([x,y,tops],i)=>{
      const w=tops.length,h=Math.max(...tops),sun=x<64?1:-1;   // the side the low sun is on
      for(let u=0;u<w;u++){
        const top=+tops[u],lit=top>(+tops[u+sun]||0);
        R(x+u,y-top,1,top,'#0c0a14');
        if(lit)R(x+u,y-top,1,1,'#b050a4');else if(top>1)R(x+u,y-top,1,1,'#36323e');
      }
      const t=(now/4200+noise(i*5)*0.5)%1,swell=t<0.35?Math.sin(Math.PI*t/0.35):0,out=Math.round(2+swell*2);   // a wave comes, breaks and drains off
      for(let u=-out;u<w+out;u++)if(noise(u*7+i*31+Math.floor(now/420))<0.5+swell*0.5)R(x+u,y,1,1,swell>0.3?'#e4e2e8':'#a0bcf4');
      for(let u=0;u<w;u++)if(swell>0.45&&noise(u*5+i)<swell*0.75)R(x+u,y-1-Math.round(swell*h*noise(u+i*9)*1.4),1,1,'#ffffff');
    });
  }
  // The tow rope, snapped and frayed, trailing from the bow onto the sand, where he can step over it.
  const ROPE=[[102,104],[108,112],[115,117],[121,118]];   // from the bow to the frayed end, as it lies before he leaves
  function towRope([a,b,c,d]){
    line(...a,...b,'#64492c');line(...b,...c,'#64492c');line(...c,...d,'#64492c');
    line(b[0]+1,b[1],c[0],c[1]-1,'#2a1e12');
    const [x,y]=d;R(x+1,y-1,1,1,'#85653c');R(x+1,y+1,1,1,'#85653c');R(x+2,y,1,1,'#64492c');
  }
  // The rope with the boat k of the way down the sand: the bow takes one end along, and each length of rope
  // stays where it lies until the one before it pulls it taut, so it swings round and trails after the boat.
  function ropeDragged(k){
    const rope=ROPE.map(p=>[...p]),steps=Math.ceil(k*60);
    for(let s=1;s<=steps;s++){
      const [x,y]=boatAt(k*s/steps);rope[0]=[ROPE[0][0]+x-ASHORE[0],ROPE[0][1]+y-ASHORE[1]];
      for(let i=1;i<rope.length;i++){
        const [x,y]=rope[i],[px,py]=rope[i-1],far=Math.hypot(x-px,y-py),length=Math.hypot(ROPE[i][0]-ROPE[i-1][0],ROPE[i][1]-ROPE[i-1][1]);
        if(far>length)rope[i]=[px+(x-px)*length/far,py+(y-py)*length/far];
      }
    }
    return rope;
  }
  // The rock it's moored to, with the chain and its padlock round it: once unlocked the shackle springs
  // up, then the lock drops and the chain slides down onto the sand, and there they lie.
  function paintMooring(){
    still('beach-mooring-rock',()=>boulder(6,117,10,9,['#0c0a14','#18141f','#26222e','#36323e','#4a4652','#63606c','#807d88'],3));
    const opening=during('chain falls'),open=opening===null?(flags().unchained?1:0):opening;
    const p=part(open,0.3,0.8)**2,y=112+9*p,up=Math.round(part(open,0,0.1)*2);
    for(let i=0;i<5;i++)R(10+i*2+(i-4)*p,109+(i%2)+15*p,2,p<1?2:1,'#a19ea8');
    R(5,y,7,6,'#ffac30');R(5,y,7,1,'#fff290');R(6,y-4-up,1,up?3:4,'#dc9e50');R(10,y-4-up,1,4+up,'#dc9e50');R(7,y-4-up,3,1,'#dc9e50');R(8,y+2,1,2,'#000000');
  }

  defineRoom('beach',{
    mood:{shadow:[48,18,100], dark:0.46,light:[255,196,140],bright:0.18}, // sunset: dusk purple, the warmth only in the light
    draw:drawBeach,
    atmosphere(now){ // drawn over the characters
      for(let i=0;i<3;i++){
        const x=drift(now,0.012+i*0.003,i*130,440),y=14+i*8+Math.sin(now/500+i)*2,u=Math.floor(now/260+i)%2;
        R(x,y,2,1,'#05041c');R(x-3,y-1+u*2,3,1,'#05041c');R(x+2,y-1+u*2,3,1,'#05041c');
      }
    },
  });
}
