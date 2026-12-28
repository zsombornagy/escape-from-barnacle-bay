"use strict";

/* ---------- the people of the first island ---------- */
const ROYAL=['#0a0834','#181468','#2c28a0','#4650d0','#5a6ee0'],LINEN=['#807d88','#a19ea8','#c4c2ca','#e4e2e8','#ffffff'],ROSE=['#5e100a','#861a10','#ae2818','#d24024','#ec6630'],LEAFY=['#0e3216','#15481e','#1f6028','#2e7c32','#489a3c'];
// Odo: long, stiff and very neat; a tall blue cap, gold buttons, a moustache like two clock hands. He keeps looking at his watch.
function odo(id,wet){person(id,26,64,how=>{
  R(8,58,5,5,'#0c0a14');R(7,62,7,1,'#0c0a14');R(14,58,5,5,'#0c0a14');R(14,62,8,1,'#0c0a14');R(8,58,1,4,'#4a4652');
  cloth(LINEN,3,()=>{poly('#000000',8,42,13,42,12,59,8,59);poly('#000000',13,42,18,42,18,59,14,59);},0.3);R(13,44,1,15,'#807d88');R(17,42,1,17,'#ae2818');
  cloth(ROYAL,5,()=>poly('#000000',7,22,18,22,20,28,19,44,6,44,6,28),0.4);
  for(const y of [25,30,35,40]){R(12,y,2,2,'#ffcc40');R(17,y,2,2,'#ffcc40');}R(6,43,14,1,'#ffcc40');R(16,22,3,2,'#ffcc40');
  if(how==='talk'){arm(ROYAL,8,[7,26],[9,35],[19,28]);R(16,28,1,4,'#ffcc40');R(20,24,1,3,'#f0ba90');}
  else if(how==='habit'){arm(ROYAL,8,[7,26],[9,35],[18,31]);R(15,31,1,4,'#ffcc40');line(12,36,18,31,'#dc9e50');circ(20.5,29.5,3,'#dc9e50');circ(20.5,29.5,2,'#ffffff');R(20,28,1,2,'#0c0a14');}
  else{cloth(ROYAL,8,()=>poly('#000000',5,23,9,23,10,34,14,36,14,39,7,39,4,33));R(12,35,2,5,'#ffcc40');pixels(14,35,FAIR,'mll','lLl','dml');}
  R(5,22,5,1,'#ffcc40');R(4,23,5,1,'#dc9e50');for(let x=4;x<9;x+=2)R(x,24,1,2,'#ffcc40');   // an epaulette
  R(10,18,6,5,'#a05a40');R(12,18,3,3,'#de9a70');R(9,21,8,2,'#ffffff');
  pixels(5,2,{b:'#181468',B:'#2c28a0',c:'#4650d0',y:'#ffcc40',Y:'#fff290',h:'#4a2412',H:'#7a401c',n:'#0c0a14',...FAIR},
    '....bBBBBBb.....','...bBBcccBBb....','...bBBccyYBb....','...bBBccyyBb....','...yyyyyyyyy....','...bBBBBBBBnn...','...nnnnnnnnnnnn.',
    '...hHmmllLl.....','..hHHmmlllLl....','..hHHmmkllkl....','..hHdmmkllkl....','...hdmmlllLLl...','....mmmllllLLl..','....mHHHmlllHHH.','...HHHHHHHHHHHHH','....dmmmRRRl....','....ddmmllll....','.....dddmmm.....');
  if(wet)for(const [x,y] of [[4,8],[18,7],[6,24],[17,30],[5,36],[12,46]]){R(x,y,1,2,'#a0bcf4');R(x,y+2,1,1,'#cce0fc');}
},'talk','habit');}
odo('odo');odo('odo-wet',true);
// Madame Brioche: as round and golden as her bread, flour up to her elbows
const PLUM=['#46207a','#642a8c','#8a3a98','#b050a4'];
person('brioche',32,56,how=>{
  R(9,51,6,4,'#7a401c');R(17,51,7,4,'#945224');R(8,54,8,1,'#24100a');R(17,54,9,1,'#24100a');
  arm(PLUM,4,[23,27],[27,34],[25,40],5);                                                                       // her other arm, behind
  cloth(PLUM,3,()=>poly('#000000',8,24,23,24,26,34,27,51,5,51,6,34),0.6);for(let x=6;x<27;x+=3)R(x,50,2,1,'#eca0d8');
  cloth(LINEN,6,()=>poly('#000000',14,24,22,24,25,34,25,48,12,48,12,34),0.3);R(6,33,21,2,'#a19ea8');R(14,40,9,1,'#c4c2ca');for(const [x,y] of [[16,43],[20,37],[15,29]])R(x,y,2,1,'#efdcae');
  R(12,20,8,5,'#a05a40');R(14,22,5,3,'#de9a70');R(10,24,12,2,'#ffffff');R(10,25,12,1,'#c4c2ca');
  if(how==='talk'){arm(PLUM,9,[8,28],[9,36],[21,30],6);R(18,30,3,3,'#ffffff');}
  else if(how==='habit'){arm(PLUM,9,[8,28],[11,36],[20,26],6);R(17,28,3,3,'#ffffff');}
  else{cloth(PLUM,9,()=>poly('#000000',4,25,9,24,11,33,8,36,4,33));cloth(['#a05a40','#de9a70','#f0ba90','#fcd8b4'],2,()=>poly('#000000',5,33,10,33,17,37,17,40,10,40,5,37));R(13,37,5,3,'#ffffff');}
  pixels(7,5,{w:'#ffffff',g:'#c4c2ca',e:'#e4e2e8',r:'#d24024',o:'#7a401c',O:'#ae682e',...FAIR},
    '.....wwwwww.....','...wwwwgwwwww...','..wwgwwwwwgwww..','.wwwwwwgwwwwwwe.','.wwgwwwwwwgwwwe.','..ewwwwwwwwwee..','..rrrrrrrrrrr...','..oOOmlllLLl....','.oOOmmllLLLLl...','.oOOmllkllkll...','ooOommmkllkll...','oOOmmlllllLLl...','.ooOmpplllllLm..','...ommppllllpp..','...odmmmlRRRll..','....dmmmlllllm..','....ddmmmlllm...','.....dddmmmm....');
},'talk','habit');
// Tilda: nine years old, two plaits, a big leather apron and a pair of goggles on her head
person('tilda',22,44,how=>{
  R(6,38,4,5,'#603016');R(12,38,4,5,'#7a401c');R(5,42,6,1,'#24100a');R(12,42,6,1,'#24100a');for(const x of [7,13]){R(x,32,3,6,'#de9a70');R(x,35,3,2,'#ffffff');}
  cloth(LEAFY,4,()=>poly('#000000',6,19,15,19,17,24,18,33,4,33,5,24),0.5);
  cloth(['#4a2412','#603016','#945224','#ae682e'],7,()=>poly('#000000',9,20,15,20,17,25,17,34,8,34,8,25),0.3);R(11,28,5,1,'#4a2412');R(12,26,1,3,'#c4c2ca');R(14,27,1,2,'#ffcc40');
  if(how==='talk'){arm(LEAFY,9,[6,22],[8,29],[16,24],4);R(17,13,2,9,'#a19ea8');R(17,13,1,9,'#e4e2e8');R(16,11,4,3,'#c4c2ca');R(17,11,2,1,'#22202a');}
  else if(how==='habit'){arm(LEAFY,9,[6,22],[9,29],[15,25],4);circ(18.5,22.5,3.2,'#dc9e50');for(const [x,y] of [[18,18],[18,26],[14,22],[21,22]])R(x,y,1,1,'#ecbc70');R(18,22,1,1,'#24100a');}   // she holds a cog up to the light
  else{cloth(LEAFY,9,()=>poly('#000000',4,20,8,20,9,26,13,28,13,31,6,30,3,26));pixels(13,28,FAIR,'mll','lLl');R(15,23,2,8,'#a19ea8');R(14,21,4,3,'#c4c2ca');R(15,21,2,1,'#22202a');}
  pixels(1,4,{o:'#ae2818',O:'#ec6630',q:'#d24024',g:'#807d88',G:'#6cccca',W:'#ffffff',b:'#24100a',y:'#ffcc40',...FAIR},
    '.....oOOOOOo........','....oOOOOOOOo.......','...bbgggbgggb.......','...oogWGgGWGggo.....','...oOgggOgggO.......','...oOOmmllLLl.......','..ooOmmlllLLLl......','..oOdmllkllkll......','.ooOdmmlkllkll......','.qo.dmmllllLLLl.....','oqo.mppllllllp......','qoo..dmmlRRRll......','oq...ddmllllm.......','qo....dddmmm........','yy.....ddmm.........','oq......dm..........');
},'talk','habit');
// The Mayor: short legs, a big belly with a sash round it, white whiskers, scissors, and the hat (if he still has it)
function mayor(id,hat){const COAT=['#24100a','#4a2412','#7a401c','#945224'];person(id,36,62,how=>{
  R(10,56,5,5,'#0c0a14');R(9,60,7,1,'#0c0a14');R(17,56,5,5,'#0c0a14');R(17,60,8,1,'#0c0a14');R(10,56,1,4,'#4a4652');
  cloth(['#26222e','#36323e','#4a4652','#63606c'],3,()=>{poly('#000000',9,44,15,44,14,57,9,57);poly('#000000',15,44,22,44,21,57,16,57);},0.3);
  cloth(COAT,5,()=>poly('#000000',9,25,20,25,25,34,24,44,20,47,8,47,5,40,6,31),0.4);
  cloth(LINEN,4,()=>poly('#000000',15,25,20,26,24,34,23,42,17,43,15,34),0.2);for(const y of [30,35,40])R(20,y,1,1,'#ffcc40');
  for(let i=0;i<20;i++){R(8+i*0.8,26+i,3,2,i%5===0?'#ffe45c':'#ae2818');}circ(22,44,2.4,'#ffcc40');R(21,43,2,2,'#fff290');
  const up=how==='talk',[hx,hy]=up?[24,31]:[24,35];
  if(up)arm(COAT,8,[8,30],[12,39],[hx,hy],6);else arm(COAT,8,[8,30],[10,39],[hx,hy],6);
  for(const [dx,dy] of [[0,3],[3,3]]){circ(hx+dx,hy+dy,1.9,'#ae2818');R(hx+dx-0.5,hy+dy-0.5,1,1,'#24100a');}        // big red scissors, held up, open or going snip
  if(how==='habit'){poly('#e4e2e8',hx+1,hy+1,hx+4,hy-9,hx+6,hy-9,hx+4,hy+2);R(hx+4,hy-8,1,9,'#807d88');}
  else{poly('#ffffff',hx+2,hy+2,hx+1,hy-8,hx+3,hy-7,hx+4,hy+1);poly('#c4c2ca',hx+2,hy+2,hx+9,hy-6,hx+9,hy-4,hx+4,hy+3);}
  R(12,21,7,5,'#a05a40');R(11,24,10,2,'#ffffff');
  pixels(6,hat?4:11,{k:'#18141f',K:'#26222e',B:'#4a4652',r:'#ae2818',w:'#ffffff',g:'#c4c2ca',G:'#a19ea8',...FAIR},
    ...(hat?['.....BBKKKKk.....','....BBKKKKKk.....','....BBKKKKKk.....','....BBKKKKKk.....','....BBKKKKKk.....','....BBKKKKKk.....','....rrrrrrrr.....','....BBKKKKKk.....','..BBBBKKKKKKkkk..']:['......lLLl.......','.....mllLLLl.....']),
    '...ggmmllLLl.....','..gwgmmlllLLl....','..gwwmwwllwwl....','..gwwmmkllkll....','..gwgmmlllllLl...','..gwwppllllLLLm..','...gwwppwwwlpp...','...gwwwwwwwwwww..','....gwwwRRRwww...','.....gwwwwwww....','......gwwwww.....');
},'talk','habit');}
mayor('mayor',true);mayor('mayor-bare',false);
// The goose: at its post, busy with crumbs, or flapping its wings at nobody in particular; and an owl
function goose(id,{down,flap}={}){figure(id,34,30,()=>{
  for(const x of [13,18]){R(x,24,1,5,'#ec6630');R(x,29,4,1,'#ec6630');}
  cloth(LINEN,4,()=>{oval(14,19,12,6.5,'#000000');poly('#000000',0,13,8,14,8,20);},0.5);
  if(flap){cloth(LINEN,9,()=>poly('#000000',9,18,17,17,12,5,8,2,5,3,3,8),0.6);for(const [a,b,c,d] of [[6,5,10,15],[9,5,13,15]])line(a,b,c,d,'#a19ea8');}
  else{cloth(LINEN,9,()=>poly('#000000',6,15,16,14,19,19,14,22,5,20,2,17),0.4);for(const [x,y] of [[6,18],[9,20],[13,19]])line(x,y,x+5,y+1,'#a19ea8');}
  if(down){cloth(LINEN,7,()=>{poly('#000000',21,14,26,15,30,23,28,25,22,20);circ(29,25,3,'#000000');},0.2);R(28,28,5,2,'#ec6630');R(30,24,1,1,'#0c0a14');}
  else{cloth(LINEN,7,()=>{poly('#000000',20,19,25,16,24,5,20,5,20,13,17,14);circ(23,4,3.6,'#000000');},0.2);R(26,3,6,flap?1:2,'#ec6630');R(26,flap?6:5,flap?5:4,1,'#d24024');if(flap)R(26,4,3,2,'#5e100a');R(24,3,1,1,'#0c0a14');R(22,1,4,1,'#807d88');}
});}
goose('goose');goose('goose-down',{down:true});goose('goose-flap',{flap:true});
for(const [id,shut] of [['owl',false],['owl-shut',true]])figure(id,13,14,()=>{cloth(['#4a2412','#603016','#945224','#c8823c'],3,()=>{oval(6.5,8,5,5.6,'#000000');R(1,1,3,4,'#000000');R(9,1,3,4,'#000000');},0.7);for(const x of [2,7]){R(x,4,4,4,shut?'#ae682e':'#efdcae');if(shut)R(x,6,4,1,'#4a2412');else R(x+1,5,2,2,'#0c0a14');}R(6,7,1,2,'#ffcc40');for(let i=0;i<3;i++)R(4+i*2,10,1,1,'#efdcae');R(4,13,2,1,'#dc9e50');R(8,13,2,1,'#dc9e50');});
