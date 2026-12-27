"use strict";

/* ---------- the people of the third island, and its animals ---------- */
// The twins: the same face, the same nose; May in straw and sunflowers, June in blue with a miner's lamp
function twin(id,{dress,hat,sleeve,below}){figure(id,28,60,()=>{
  R(9,54,5,5,below?'#24100a':'#1f6028');R(16,54,6,5,below?'#36190e':'#2e7c32');R(8,58,7,1,'#0c0a14');R(16,58,8,1,'#0c0a14');
  cloth(dress,4,()=>poly('#000000',9,23,19,23,21,33,24,54,5,54,7,33),0.7);cloth(LINEN,6,()=>poly('#000000',12,33,20,33,22,48,11,48),0.3);R(8,32,14,2,below?'#dc9e50':'#ae2818');R(14,39,5,5,'#e4e2e8');R(14,39,5,1,'#a19ea8');
  cloth(sleeve,8,()=>poly('#000000',5,24,10,23,11,32,18,36,18,39,8,38,4,32));pixels(17,35,FAIR,'mll','lLl','dml');R(11,20,6,4,'#de9a70');
  ctx.save();ctx.translate(0,3);pixels(5,below?6:7,{o:'#c4c2ca',O:'#ffffff',g:'#a19ea8',...FAIR},'...oOOOOOo......','..oOOOOOOOOl....','.oOOmmllLLLl....','.oOommllLLLLl...','ooOommkllkll....','ooOommkllkllL...','.oo.mmlllllLLl..','.ooOmppllllLp...','..oOdmmlRRRl....','...ogdmmllll....','.....ddmmmm.....');
  hat();ctx.restore();
});}
twin('may',{dress:['#1f6028','#2e7c32','#489a3c','#70b848'],sleeve:['#ae682e','#dc9e50','#ecbc70','#f6da9c'],hat(){cloth(['#ae682e','#dc9e50','#ecbc70','#f6da9c'],3,()=>{oval(14,8,12,3,'#000000');oval(13,5,6,5,'#000000');},0.4);R(7,6,13,2,'#d24024');circ(8,6,2.6,'#ffcc40');R(7,5,2,2,'#603016');}});
twin('june',{dress:['#181468','#2c28a0','#4650d0','#5a6ee0'],sleeve:['#7894ec','#a0bcf4','#cce0fc','#ffffff'],below:true,hat(){cloth(['#603016','#945224','#dc9e50','#ecbc70'],3,()=>{oval(13,6,8.4,4.6,'#000000');R(4,7,19,2,'#000000');},0.3);R(18,3,4,4,'#ffe45c');R(19,4,3,2,'#ffffff');R(17,2,1,6,'#603016');}});
// The Mole, in a waistcoat; with and without the glasses
function mole(id,specs){figure(id,30,34,()=>{
  R(9,30,5,3,'#eca0d8');R(17,30,5,3,'#eca0d8');cloth(['#0c0a14','#18141f','#36323e','#4a4652','#63606c'],4,()=>{oval(14,20,10,11.4,'#000000');oval(17,10,8,7,'#000000');poly('#000000',20,6,28,11,22,15);},0.5);
  cloth(['#5e100a','#861a10','#ae2818','#d24024'],6,()=>poly('#000000',7,18,20,18,22,28,8,28),0.3);for(const y of [20,24])R(18,y,2,2,'#ffcc40');
  for(const [x,y] of [[4,20],[21,21]]){R(x,y,6,4,'#eca0d8');for(let i=0;i<3;i++)R(x+i*2,y+4,1,2,'#ffffff');}R(26,10,3,3,'#eca0d8');R(27,10,1,1,'#fcd8b4');line(24,13,29,15,'#a19ea8');line(24,14,28,17,'#a19ea8');
  if(specs){for(const x of [15,20]){circ(x+1,8.5,2.8,'#dc9e50');circ(x+1,8.5,1.9,'#cce0fc');R(x+1,8,1,2,'#0c0a14');}line(8,8,13,8,'#dc9e50');}else{R(16,8,3,1,'#0c0a14');R(21,8,3,1,'#0c0a14');}
  R(20,16,5,1,'#0c0a14');
});}
mole('mole',false);mole('mole-specs',true);
// The dog: all ears, sitting; with his red ring, and without
function dog(id,ring){figure(id,28,28,()=>{
  cloth(['#603016','#945224','#c8823c','#ecbc70','#ffffff'],4,()=>{poly('#000000',7,14,16,10,20,26,3,26);circ(18,8,6,'#000000');poly('#000000',21,6,27,9,26,12,20,13);},0.5);R(8,16,7,5,'#603016');cloth(['#36190e','#603016','#7a401c'],6,()=>poly('#000000',12,3,17,3,16,13,11,14));R(20,6,2,2,'#0c0a14');R(26,8,2,2,'#0c0a14');R(10,25,5,2,'#ffffff');R(16,25,6,2,'#ffffff');line(4,22,0,16,'#c8823c',2);R(13,13,7,2,'#4650d0');
  if(ring)for(let i=0;i<20;i++){const a=i/20*Math.PI*2;R(23+Math.cos(a)*4,15+Math.sin(a)*4,2,2,i%5?'#d24024':'#ec6630');}
});}
dog('dog',true);dog('dog-free',false);
figure('crow',14,11,()=>{cloth(COAL,3,()=>{oval(6,6,5,3.4,'#000000');circ(10,3,2.6,'#000000');poly('#000000',0,4,4,5,3,8);},0.3);R(12,3,2,1,'#dc9e50');R(10,2,1,1,'#ffffff');R(5,9,1,2,'#dc9e50');R(8,9,1,2,'#dc9e50');});
