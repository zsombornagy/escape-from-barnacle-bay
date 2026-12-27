"use strict";

/* ---------- the people of the night market ---------- */
// Bruna: built like a door, ropes over her shoulder, a gold tooth and a striped shirt
figure('bruna',34,62,()=>{
  R(10,55,6,6,'#0c0a14');R(18,55,7,6,'#0c0a14');R(9,60,8,1,'#0c0a14');R(18,60,9,1,'#0c0a14');
  cloth(['#181468','#221c84','#2c28a0','#4650d0'],3,()=>{poly('#000000',8,40,18,40,17,56,9,56);poly('#000000',17,40,27,40,26,56,18,56);},0.3);
  cloth(LINEN,5,()=>poly('#000000',7,22,25,22,29,30,27,42,7,42,5,30),0.3);for(let y=25;y<41;y+=4)for(let x=4;x<30;x++)if(spriteAt(x,y))R(x,y,1,2,'#ae2818');R(7,40,21,3,'#36190e');R(17,40,4,3,'#ffcc40');
  cloth(SKIN&&['#7c4030','#a05a40','#c47a54','#de9a70'],8,()=>{poly('#000000',4,24,9,23,11,33,20,36,20,40,8,39,3,33);},0.3);pixels(19,35,SKIN,'mll.','lLll','dml.');
  for(let i=0;i<5;i++)for(let k=0;k<18;k++){const a=k/17*Math.PI;R(8+k*0.9,22+i*2+Math.sin(a)*9,2,1,(k+i)%3?'#c4a468':'#85653c');}   // a coil of rope over her shoulder
  R(12,18,8,5,'#a05a40');R(14,19,5,3,'#c47a54');
  pixels(7,5,{r:'#ae2818',R:'#5a2c22',q:'#d24024',o:'#24100a',O:'#4a2412',y:'#ffcc40',...{d:'#7c4030',m:'#c47a54',l:'#de9a70',L:'#f0ba90',k:'#0c0a14',w:'#ffffff'}},'....rqqqqqr.....','..rqqqqqqqqqr...','.rqqwqqqwqqqr...','.rrrrrrrrrrrr...','.oOmmmllllll....','oOOmmllllLLl....','oOOmmkllkllLl...','oOdmmkllkllLLl..','oOdmmmllllLLLL..','.oymmmllllllm...','..ydmmRRRwRl....','...ddmmllllm....','....dddmmmm.....');
});
// Fitz: thin as a string, in a patched tail coat, with a puppet on each hand
figure('fitz',30,62,()=>{
  R(10,57,5,4,'#4a2412');R(16,57,5,4,'#603016');R(9,60,7,1,'#0c0a14');R(16,60,8,1,'#0c0a14');
  cloth(['#36323e','#4a4652','#63606c','#807d88'],3,()=>{poly('#000000',10,42,15,42,14,58,11,58);poly('#000000',15,42,20,42,20,58,16,58);},0.2);R(12,48,3,3,'#dc9e50');
  cloth(DUSK,5,()=>poly('#000000',9,22,19,22,21,30,20,42,22,52,17,46,12,46,6,52,8,42,7,30),0.5);R(12,34,4,4,'#ffcc40');R(9,28,3,3,'#1c849c');R(13,22,5,8,'#ffffff');pixels(12,22,{r:'#d24024'},'rr.rr','.rrr.','rr.rr');
  cloth(DUSK,8,()=>poly('#000000',6,23,10,22,13,30,22,28,22,32,11,35,6,30));
  shaded(['#5e100a','#ae2818','#ec6630'],21,20,7,10,(x,y)=>Math.hypot((x-24)/3.2,(y-25)/5)>1?null:0.6);R(22,18,5,5,'#fcd8b4');R(23,20,1,1,'#0c0a14');R(25,20,1,1,'#0c0a14');R(22,16,5,2,'#ffcc40');   // the fisherman, on his hand
  R(12,17,5,6,'#de9a70');
  pixels(5,0,{h:'#26222e',H:'#4a4652',...FAIR,t:'#a0bcf4'},'....hHh..Hh.....','..hHHhhHHhh.....','..hhHhhhhhhh....','.hHhmmmlllhh....','.hhmmllLLLl.....','.hHmmlllLLLl....','..hmmkllkll.....','..hmmkllkllLL...','..dmmtlllLLLLl..','...dmtllllLm....','...dmmmlRRl.....','...ddmmRlll.....','....ddmmll......','.....dddm.......','......ddm.......','......dmm.......','......dmm.......');
});
// Madame Moon: all silver and violet, veils and a great round hat like a full moon
figure('moon',32,58,()=>{
  cloth(['#2e1660','#46207a','#642a8c','#8a3a98','#b050a4'],3,()=>poly('#000000',10,22,21,22,24,32,29,56,3,56,7,32),0.9);for(let i=0;i<14;i++)R(6+noise(i)*20,30+noise(i*3)*24,1,1,'#ffe45c');R(3,55,26,1,'#c4c2ca');
  cloth(['#4650d0','#7894ec','#a0bcf4','#cce0fc'],8,()=>poly('#000000',6,24,11,23,13,33,21,36,21,39,9,39,4,33));pixels(20,35,SKIN,'mll','lll','dml');R(12,18,6,5,'#c47a54');
  shaded(['#807d88','#c4c2ca','#e4e2e8','#ffffff'],2,0,28,24,(x,y)=>{const d=Math.hypot(x+0.5-15,y+0.5-10);return d>12.5||d<6.4&&y>5?null:0.95-Math.max(0,(x-15)/26)-Math.max(0,(y-10)/40)-(Math.hypot(x-8,y-7)<2.4?0.3:0);});
  oval(15,12.5,7,8,'#24100a');pixels(9,4,{o:'#24100a',...SKIN,y:'#ffcc40'},'...oooooo.....','..ommmllll....','..ommllllll...','..ommkllkll...','..ommkllklll..','..ymmmlllllm..','...mmmllllm...','...dmmrrrl....','....ddmmll....','......dmm.....');
});
// A trader: a cloak, a hood, and a painted mask. Each has colours of their own, and none of them speaks.
const MASKS={cat:'#dc9e50',bird:'#1c849c',fishy:'#4650d0',sun:'#ffcc40',owlm:'#8a3a98',fox:'#d24024',star:'#e4e2e8',frog:'#489a3c'};
Object.entries(MASKS).forEach(([id,c],n)=>figure('mask-'+id,28,34,()=>{
  const ramp=[['#24100a','#36190e','#603016'],['#0a0834','#181468','#2c28a0'],['#1c0e44','#2e1660','#46207a'],['#3c0806','#5e100a','#861a10']][n%4];cloth(ramp,n+2,()=>{poly('#000000',6,15,22,15,27,34,1,34);circ(14,10,9.4,'#000000');},0.6);
  oval(14,11,6.4,7.2,'#0c0a14');oval(14,11,5.6,6.4,c);oval(12.6,9.4,3.4,3.6,'#ffffff');oval(13,10,3.8,4.2,c);for(const x of [10,16]){R(x,9,3,3,'#0c0a14');}
  if(id==='cat'||id==='fox'){poly(c,8,6,9,0,13,4);poly(c,20,6,19,0,15,4);R(13,13,2,1,'#0c0a14');}
  if(id==='bird'){poly('#ffcc40',12,12,16,12,14,19);}if(id==='fishy'){oval(14,15.5,2,1.6,'#eca0d8');R(13,15,2,1,'#5e100a');poly(c,12,4,16,4,14,-1);}
  if(id==='sun')for(let i=0;i<12;i++){const a=i/12*Math.PI*2;R(14+Math.cos(a)*8.6-1,11+Math.sin(a)*8.6-1,2,2,'#ff8a28');}if(id==='owlm'){circ(11.5,10.5,2.6,'#ffffff');circ(16.5,10.5,2.6,'#ffffff');R(11,10,2,2,'#0c0a14');R(16,10,2,2,'#0c0a14');poly('#ffcc40',13,13,15,13,14,16);}
  if(id==='star')for(let i=0;i<5;i++){const a=i/5*Math.PI*2-Math.PI/2;line(14,11,14+Math.cos(a)*9,11+Math.sin(a)*9,'#ffffff',2);}if(id==='star')for(const x of [11,16])R(x,10,2,2,'#0c0a14');
  if(id==='frog'){circ(9.5,4.5,2.8,c);circ(18.5,4.5,2.8,c);R(9,4,2,2,'#0c0a14');R(18,4,2,2,'#0c0a14');R(10,15,8,1,'#0e3216');}
}));
