"use strict";

/* ---------- the new people, painted by code at the game's scale ----------
   figure(id,w,h,paint) makes a sprite like those in ../js/game/sprites.js, facing right. */
function figure(id,w,h,paint){
  const c=newCanvas(w,h),main=ctx,g=c.getContext('2d',{willReadFrequently:true});ctx=crisp(g);paint();ctx=main;
  // its pixels' colours, as a drawn sprite has them: people.js asks for the skin round an eye, to blink with
  const d=g.getImageData(0,0,w,h).data,colours=[],rows=[];
  for(let y=0;y<h;y++){let row='';for(let x=0;x<w;x++){const k=(y*w+x)*4;if(!d[k+3]){row+='.';continue;}
    const hex='#'+[0,1,2].map(n=>d[k+n].toString(16).padStart(2,'0')).join('');let at=colours.indexOf(hex);if(at<0)at=colours.push(hex)-1;row+='abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'[at]||'a';}rows.push(row);}
  SPRITES[id]={w,h,rows,colours,canvas:c};
}
// Cloth: the shape paint() draws, in the colours of ramp (dark to light), rounded by the light from
// the upper left, with folds hanging down it. deep is how strong the folds are.
const CLOTH=newCanvas(64,80);
function cloth(ramp,seed,paint,deep=0.5){
  const main=ctx,g=CLOTH.getContext('2d',{willReadFrequently:true});g.clearRect(0,0,64,80);ctx=crisp(g);paint();ctx=main;
  const d=g.getImageData(0,0,64,80).data,on=(x,y)=>x>=0&&y>=0&&x<64&&y<80&&d[(y*64+x)*4+3]>127,top=ramp.length-1;
  for(let y=0;y<80;y++)for(let l=0;l<64;l++){
    if(!on(l,y))continue;
    let r=l;while(on(r+1,y))r++;
    for(let x=l;x<=r;x++){
      const u=(x-l+0.5)/(r-l+1);let v=0.98-Math.abs(u-0.36)*1.5+(smoothNoise(x/2.2+y*0.08,y/9,seed)-0.5)*deep;
      if(!on(x,y-1))v+=0.25;if(!on(x,y+1))v-=0.3;if(x===r&&r-l>3)v-=0.4;
      R(x,y,1,1,ramp[clamp(Math.round(v*top),0,top)]);
    }
    l=r;
  }
}
// A small picture drawn by hand: a letter a pixel, '.' is clear.
function pixels(x,y,colours,...rows){rows.forEach((row,j)=>[...row].forEach((c,i)=>{if(c!=='.')R(x+i,y+j,1,1,colours[c]);}));}
const SKIN={d:'#7c4030',m:'#c47a54',l:'#de9a70',k:'#0c0a14',r:'#a05a40',R:'#5a2c22'},FAIR={d:'#a05a40',m:'#de9a70',l:'#f0ba90',L:'#fcd8b4',k:'#0c0a14',r:'#a05a40',R:'#5a2c22',p:'#d24024'};
const COAL=['#0c0a14','#18141f','#26222e','#36323e','#4a4652'];

// Inspector Grimsby: a black coat buttoned up to the chin, an iron-grey bun with a pencil in it, a ledger held close
figure('grimsby',26,60,()=>{
  R(8,54,5,5,'#0c0a14');R(8,54,1,4,'#26222e');R(7,58,7,1,'#0c0a14');R(15,54,5,5,'#0c0a14');R(15,54,1,4,'#36323e');R(15,58,8,1,'#0c0a14');   // boots
  cloth(COAL,3,()=>poly('#000000',8,17,17,17,19,22,18,31,21,54,5,54,8,31,6,22),0.7);     // the coat, down to her ankles
  R(5,53,17,1,'#0c0a14');R(13,33,1,20,'#0c0a14');for(let y=36;y<52;y+=4)R(15,y,1,1,'#ffcc40');
  R(8,31,10,1,'#4a4652');R(8,32,10,1,'#0c0a14');R(14,31,2,2,'#dc9e50');                     // a belt
  cloth(COAL,8,()=>poly('#000000',5,19,9,18,10,30,8,35,4,31));                           // her near arm
  cloth(['#24100a','#5e100a','#861a10','#ae2818'],5,()=>poly('#000000',9,23,19,22,20,33,10,34),0.2);   // the ledger
  R(19,23,1,10,'#efdcae');R(10,33,10,1,'#efdcae');R(12,26,5,1,'#ffcc40');R(12,28,4,1,'#ffcc40');
  pixels(8,32,FAIR,'mllm','dllm','.dd.');pixels(17,27,FAIR,'ml','dl','ml');
  pixels(8,14,{w:'#ffffff',g:'#c4c2ca',k:'#26222e'},'.gwwwwwg.','kgwwkwwgk','kkgwkwgkk');   // a starched collar
  pixels(5,1,{G:'#807d88',g:'#4a4652',W:'#c4c2ca',w:'#a19ea8',...FAIR,c:'#a0bcf4',C:'#ffffff',y:'#ffcc40'},
    '.....wWWWw......',
    '.gg.wWwwwGGG....',
    'gGWgGwwGGGGGG...',
    'gGwGgGGGgmllLm..',
    'ggGgGGGmmlLLLm..',
    'yygggGmmkkllkk..',
    '..ygggmkCckkCck.',
    '....gddkcckkcckl',
    '....mdmmkklllkkL',
    '....mmmmlllmlllm',
    '.....dmmlllmmm..',
    '.....ddmllRRRR..',
    '......dmmllllm..',
    '......dddmmmd...');
});
// Agatha Wick: small and round in a fringed shawl, sitting, her hair in a cloud
figure('agatha',26,46,()=>{
  cloth(['#180c34','#321458','#46207a','#642a8c'],4,()=>poly('#000000',6,25,18,25,21,30,24,42,3,42,4,30),0.8);   // skirts
  R(14,42,6,3,'#7a401c');R(14,42,5,1,'#ae682e');R(14,44,8,1,'#24100a');R(6,42,5,3,'#4a2412');                       // slippers
  cloth(['#642a8c','#8a3a98','#b050a4','#d474bc','#eca0d8'],9,()=>poly('#000000',5,17,17,17,21,24,20,30,12,33,4,30,2,24));   // the shawl
  for(let i=0;i<8;i++)R(4+i*2,30+[0,1,2,2,2,2,1,0][i],1,3,i%2?'#8a3a98':'#d474bc');
  R(9,18,1,11,'#8a3a98');R(13,18,1,3,'#eca0d8');circ(13,20,1.4,'#ffcc40');
  pixels(17,26,FAIR,'.mll','mlLl','dmll');
  R(9,16,5,3,'#a05a40');R(11,16,3,2,'#de9a70');
  pixels(3,1,{w:'#ffffff',g:'#e4e2e8',G:'#c4c2ca',h:'#a19ea8',...FAIR,c:'#cce0fc',C:'#ffffff',b:'#5a6ee0',f:'#807d88'},
    '....gwg.........',
    '..gGwwwwg.......',
    '..hGgwwggwwg....',
    '.gwgGGgwwwwwg...',
    'gwwwgGwwgggwwg..',
    'GgwwgGwggllLgg..',
    'hGggGGgglllLLl..',
    '.hGgGhmmlllLlL..',
    '..hGhdfffllfff..',
    '...hmdfCcffCcfl.',
    '....dmfcbffcbfLl',
    '....mmmfffllffLm',
    '.....mpplllllll.',
    '.....dmpllRRRl..',
    '......dmllllll..',
    '.......ddmmmm...');
});
// Mortimer: long and thin, all in black with a very tall hat, and the happiest face on the island
figure('mortimer',26,68,()=>{
  pixels(7,62,{k:'#0c0a14',b:'#26222e',B:'#36323e'},'bBBk..bBBk...','bbbk..bbbk...','bbbbk.bbbbbk.','kkkkkkkkkkkkk');
  cloth(COAL,2,()=>poly('#000000',8,45,13,45,12,62,8,62),0.2);cloth(COAL,6,()=>poly('#000000',13,45,17,45,17,62,13,62),0.2);
  cloth(['#0c0a14','#18141f','#26222e','#36323e','#4a4652'],5,()=>poly('#000000',7,26,17,26,18,33,16,43,14,46,8,46,6,54,4,52,6,36),0.5);   // the tail coat
  poly('#c4c2ca',11,26,16,26,15,35,13,36);R(12,26,3,9,'#ffffff');for(const y of [31,33])R(14,y,1,1,'#26222e');
  pixels(11,26,{p:'#642a8c',P:'#b050a4'},'pP.pP','.PpP.','pP.pp');                       // a purple cravat, for a gravedigger's best day
  line(10,27,13,38,'#4a4652');line(17,27,15,38,'#0c0a14');
  cloth(COAL,9,()=>poly('#000000',5,28,9,27,10,38,14,41,13,43,7,42,5,37));                // his arm, hands together
  pixels(13,39,FAIR,'.mll','mLLl','dmml');
  pixels(4,0,{k:'#0c0a14',K:'#18141f',b:'#26222e',B:'#36323e',G:'#4a4652',q:'#46207a',Q:'#8a3a98',h:'#7a401c',H:'#ae682e',...FAIR},
    '....bBGGbbKKk...',
    '....bBGbbbKKk...',
    '....bBGbbbKKk...',
    '....bBGbbbKKk...',
    '....bBBbbbKKk...',
    '....bBGbbbKKk...',
    '....bBBbbKKKk...',
    '....qQQqqqqqq...',
    '....qQQqqqqqq...',
    '....qQQqqqqqqk..',
    '.bBGGBBbbbbbbKKk',
    '..kkkkkkkkkkkkk.',
    '.....hHHmllLl...',
    '....hHHmmlLLLl..',
    '....hHhmkkllkk..',
    '....hHmmlkllkl..',
    '....hHdmllllLLl.',
    '....hHmmlllmLLLl',
    '....hHHppllllmm.',
    '....hHHmRlllRl..',
    '.....hHmlRRRl...',
    '......ddmllll...',
    '......dmmmlm....',
    '.......ddmm.....',
    '.......dmmm.....');
});
// Captain Barnacle: a ghost, with a cook's hat, a captain's coat and beard, and nothing much below the knees.
// Four pictures of him, his tatters waving a little further along in each.
const HAUNT=['#221c84','#3838bc','#5a6ee0','#7894ec','#a0bcf4','#cce0fc'];
for(let n=0;n<4;n++)figure(n?'barnacle-'+n:'barnacle',34,62,()=>{
  const g=HAUNT;
  cloth(g.slice(0,5),4,()=>{poly('#000000',8,24,22,24,26,30,27,44,7,44,6,32);
    for(let i=0;i<5;i++){const w=[0,2,0,-2][(n+i)%4],x=7+i*4;poly('#000000',x,43,x+5,43,x+3+w,50+noise(i*3+1)*9+(n+i)%2);}},0.9);   // the coat, in tatters
  cloth(g.slice(2),7,()=>poly('#000000',13,28,22,28,23,42,20,46,17,43,15,46,12,42),0.3);R(14,30,8,1,g[3]);R(16,34,4,1,g[2]);   // his apron over it
  for(const y of [27,31,35,39])R(24,y,1,1,'#ffffff');
  pixels(5,23,{a:g[4],b:g[5],c:g[2]},'.abba.','abbbba','cacaca');pixels(22,23,{a:g[4],b:g[5],c:g[2]},'.abba.','abbbba','cacaca');   // epaulettes
  cloth(g.slice(1,5),2,()=>poly('#000000',4,26,9,26,9,36,6,42,3,40));pixels(3,40,{a:g[4],b:g[5]},'abb.','bbba','.ba.');
  cloth(g.slice(1,5),3,()=>poly('#000000',23,26,28,28,31,33,29,37,24,33));pixels(28,34,{a:g[4],b:g[5]},'.bb','abb','bba','.a.');
  cloth(['#7894ec','#a0bcf4','#cce0fc','#ffffff'],1,()=>{circ(11,6,5,'#000000');circ(17,4,5,'#000000');circ(23,6,4.5,'#000000');R(10,7,14,8,'#000000');},0.5);   // the hat
  R(10,13,14,2,g[3]);R(10,15,14,1,g[1]);
  pixels(8,15,{a:g[1],b:g[2],c:g[3],d:g[4],e:g[5],w:'#ffffff',k:'#100e4e'},
    '..cbddddddd.....',
    '..cbdeeeeed.....',
    '..ccdkkeekkd....',
    '..cbdekeekeed...',
    '..cbddeeeeeeed..',
    '..cccdddeedeec..',
    '.cdeecddwwwwwc..',
    '.ceedddwwkkkwwc.',
    '.cdeeddeewwwwee.',
    '..ceeedddeeeeec.',
    '..cdeeedeedeec..',
    '...cdeeddeeec...',
    '....cdeeedec....',
    '.....cdeedc.....',
    '......cdec......',
    '.......cc.......');
});
// Wilf: the lookout, in a striped jersey and a bobble hat, hugging his logbook
figure('wilf',22,58,()=>{
  pixels(4,53,{k:'#0c0a14',b:'#36190e',B:'#603016'},'bBBb..bBBb....','bBbb..bBbb....','bbbbk.bbbbbk..','kkkkk.kkkkkkk.');
  cloth(['#140806','#2a1e12','#453320','#64492c'],3,()=>poly('#000000',5,36,11,36,10,54,4,54),0.4);cloth(['#2a1e12','#453320','#64492c','#85653c'],8,()=>poly('#000000',10,36,16,36,16,54,11,54),0.4);
  cloth(['#807d88','#a19ea8','#c4c2ca','#e4e2e8','#ffffff'],5,()=>poly('#000000',5,19,14,19,17,23,17,37,4,37,3,24),0.3);
  for(let y=21;y<37;y+=4)for(let x=3;x<18;x++){const c=spriteAt(x,y);if(c)R(x,y,1,2,c>400?'#4650d0':c>300?'#2c28a0':'#181468');}
  R(4,36,13,2,'#36190e');R(11,36,3,2,'#dc9e50');
  cloth(['#807d88','#a19ea8','#c4c2ca','#e4e2e8'],2,()=>poly('#000000',3,21,7,21,8,30,14,31,14,34,5,34,2,29));for(const [x,y,w] of [[2,24,6],[2,28,6],[8,31,2],[11,31,2]])R(x,y,w,x>7?3:2,'#2c28a0');
  pixels(14,31,FAIR,'mll','lLl','dml');
  pixels(4,0,{b:'#181468',B:'#2c28a0',c:'#4650d0',C:'#5a6ee0',w:'#ffffff',g:'#c4c2ca',o:'#ae682e',O:'#ec6630',...FAIR},
    '......gwg.......',
    '......www.......',
    '....bBcCcBb.....',
    '...bBcCcccBb....',
    '..bBBcCccBBBb...',
    '..bbccccccccb...',
    '..BcCCccccccB...',
    '..bbbbbbbbbbb...',
    '..oOOmOOllOOl...',
    '..oOOmmlllLLl...',
    '..oOdmmkllkll...',
    '..oOdmmkllkLpp..',
    '...ommmlllLlppp.',
    '...odmmllllllp..',
    '....dmmlRRRRl...',
    '....ddmmllll....',
    '.....dddmmm.....',
    '......dmmm......',
    '.....gwwwwg.....');
});
// how bright the pixel just painted at x,y is, 0 if there's none: for stripes that follow the folds
function spriteAt(x,y){const d=ctx.getImageData(x,y,1,1).data;return d[3]?d[0]+d[1]+d[2]>640?500:d[0]+d[1]+d[2]>480?350:100:0;}
const wilfsLog=(x,y)=>{R(x,y-30,8,10,'#2c28a0');R(x+1,y-29,6,2,'#f0f0e8');R(x+7,y-29,1,9,'#efdcae');R(x+5,y-24,4,3,'#f0ba90');line(x-9,y-34,x,y-25,'#c4c2ca',3);};

// Percy: a head no bigger than a fist, brown as a nut, his hair in a tail and his lips stitched, once.
// He looks right (face 1) or left, and his eyes shut now and then.
figure('percy',17,19,()=>{
  shaded(['#24100a','#5a2c22','#7c4030','#a05a40','#c47a54'],2,4,14,14,(x,y)=>{const dx=(x+0.5-9)/6,dy=(y+0.5-10.5)/6.6;return dx*dx+dy*dy>1?null:0.62-(dx*-0.3+dy*0.35)+(smoothNoise(x/2,y/2,4)-0.5)*0.4;});
  cloth(['#0c0a14','#18141f','#36323e','#4a4652'],3,()=>{poly('#000000',2,9,3,4,8,2,14,4,15,7,10,6,5,8,5,14,2,16);circ(4,3,2.4,'#000000');R(0,3,3,8,'#000000');},0.8);R(4,4,2,2,'#ae2818');
  R(8,8,2,2,'#fff290');R(12,8,2,2,'#fff290');R(9,8,1,2,'#0c0a14');R(13,8,1,2,'#0c0a14');R(7,7,3,1,'#24100a');R(12,7,3,1,'#24100a');
  R(11,10,2,3,'#c47a54');R(11,12,3,1,'#5a2c22');R(9,14,5,1,'#24100a');for(const x of [9,11,13])R(x,13,1,3,'#dcc288');
});
// Polly, riding along on somebody's shoulder, her feet at x,y
function paintPolly(x,y,face){
  const now=performance.now(),s=SPRITES.parrot,left=Math.round(x-s.w/2),top=Math.round(y-s.h),bob=now%3900<600&&Math.floor(now/150)%2,{eye:[ex,ey],mouth:[mx,my,mw,mc]}=CAST.parrot,open=mouthOpen('parrot');
  Screen.unlit(()=>facing(face,left,s.w,()=>{ctx.drawImage(spriteCanvas('parrot'),left,top+(bob?1:0));
    if(now%3700<140)R(left+ex,top+ey+(bob?1:0),1,1,spritePixel('parrot',ex,ey+1));if(open)R(left+mx,top+my+(bob?1:0),mw,1,mc);}));
  speaksAt('parrot',x,top-4);
}
function paintPercy(x,y,face=1){
  const left=Math.round(x)-8,top=Math.round(y)-9,open=mouthOpen('percy');
  facing(face,left,17,()=>{ctx.drawImage(spriteCanvas('percy'),left,top);
    if((performance.now()+900)%3300<150){R(left+8,top+8,2,2,'#7c4030');R(left+12,top+8,2,2,'#7c4030');}
    if(open){R(left+9,top+14,5,1+open,'#3c0806');}});
}
