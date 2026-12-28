"use strict";

/* ---------- the people of the third island, and its animals ---------- */
// The twins: the same face, the same nose; May in straw and sunflowers, with a carrot to talk to, June in blue with a miner's lamp and a cup of tea
function twin(id,{dress,hat,sleeve,scarf,below}){person(id,28,60,how=>{
  R(9,54,5,5,below?'#24100a':'#1f6028');R(16,54,6,5,below?'#36190e':'#2e7c32');R(8,58,7,1,'#0c0a14');R(16,58,8,1,'#0c0a14');
  arm(sleeve,5,[20,28],[24,35],[21,42],4);
  cloth(dress,4,()=>poly('#000000',9,23,19,23,21,33,24,54,5,54,7,33),0.7);for(let x=6;x<24;x+=4)R(x,51,2,1,sleeve[3]);cloth(LINEN,6,()=>poly('#000000',12,33,20,33,22,48,11,48),0.3);R(8,32,14,2,below?'#dc9e50':'#ae2818');R(14,39,5,5,'#e4e2e8');R(14,39,5,1,'#a19ea8');
  if(!below&&how!=='talk')for(const x of [15,17])R(x,36,1,3,'#489a3c');                                            // something green in her pocket
  R(11,21,6,4,'#a05a40');R(13,22,3,2,'#de9a70');cloth(scarf,2,()=>poly('#000000',8,23,20,23,19,26,14,28,9,26),0.3);
  if(how==='talk')arm(sleeve,8,[7,28],[10,36],[21,29]);
  else if(how==='habit'){arm(sleeve,8,[7,28],[10,36],[20,30]);if(below){R(21,25,6,5,'#ffffff');R(21,25,6,1,'#7894ec');R(26,26,2,2,'#c4c2ca');R(22,30,4,1,'#c4c2ca');}else{poly('#ec6630',20,26,24,25,24,33,22,35);R(21,27,1,4,'#ff8a28');for(const x of [20,22,24])line(22,25,x,20,'#489a3c');}}
  else{cloth(sleeve,8,()=>poly('#000000',5,24,10,23,11,32,18,36,18,39,8,38,4,32));pixels(17,35,FAIR,'mll','lLl','dml');}
  ctx.save();ctx.translate(0,5);pixels(5,below?6:7,{o:'#c4c2ca',O:'#ffffff',g:'#a19ea8',...FAIR},'...oOOOOOo......','..oOOOOOOOOl....','.oOOmmllLLLl....','.oOommllLLLLl...','ooOommkllkll....','ooOommkllkllL...','.oo.mmlllllLLl..','.ooOmppllllLp...','..oOdmmlRRRl....','...ogdmmllll....','.....ddmmmm.....');
  hat();ctx.restore();
},'talk','habit');}
twin('may',{dress:['#1f6028','#2e7c32','#489a3c','#70b848'],scarf:ROSE,sleeve:['#ae682e','#dc9e50','#ecbc70','#f6da9c'],hat(){cloth(['#ae682e','#dc9e50','#ecbc70','#f6da9c'],3,()=>{oval(14,8,12,3,'#000000');oval(13,5,6,5,'#000000');},0.4);R(7,6,13,2,'#d24024');for(let i=0;i<8;i++){const a=i/8*Math.PI*2;R(8+Math.cos(a)*3-0.5,6+Math.sin(a)*3-0.5,2,2,i%2?'#ffcc40':'#ffe45c');}circ(8.5,6.5,1.6,'#603016');}});
twin('june',{dress:['#181468','#2c28a0','#4650d0','#5a6ee0'],scarf:LINEN,sleeve:['#7894ec','#a0bcf4','#cce0fc','#ffffff'],below:true,hat(){cloth(['#603016','#945224','#dc9e50','#ecbc70'],3,()=>{oval(13,6,8.4,4.6,'#000000');R(4,7,19,2,'#000000');},0.3);R(18,3,4,4,'#ffe45c');R(19,4,3,2,'#ffffff');R(17,2,1,6,'#603016');}});
// The Mole, in a waistcoat, a letter in his claws; with and without the glasses
function mole(id,specs){person(id,30,34,how=>{
  R(9,30,5,3,'#eca0d8');R(17,30,5,3,'#eca0d8');cloth(['#0c0a14','#18141f','#36323e','#4a4652','#63606c'],4,()=>{oval(14,20,10,11.4,'#000000');oval(17,10,8,7,'#000000');poly('#000000',20,6,28,11,22,15);},0.5);
  cloth(ROSE.slice(0,4),6,()=>poly('#000000',7,18,20,18,22,28,8,28),0.3);for(const y of [20,24])R(18,y,2,2,'#ffcc40');line(8,24,14,26,'#ffcc40');
  const paw=(x,y)=>{R(x,y,6,4,'#eca0d8');R(x,y,6,1,'#fcd8b4');for(let i=0;i<3;i++)R(x+i*2,y+4,1,2,'#ffffff');},letter=(x,y)=>{R(x,y,8,7,'#a0bcf4');R(x,y,8,1,'#ffffff');for(let i=0;i<2;i++)R(x+1,y+2+i*2,6-i*2,1,'#4650d0');};
  paw(4,20);if(how==='talk')paw(23,15);else{letter(21,how==='habit'?specs?22:14:18);paw(21,how==='habit'?specs?25:18:22);}
  const s=how==='habit'?-1:0;R(26,10+s,3,3,'#eca0d8');R(27,10+s,1,1,'#fcd8b4');line(24,13,29,15+s*2,'#a19ea8');line(24,14,28,17+s*2,'#a19ea8');
  if(specs){for(const x of [15,20]){circ(x+1,8.5,2.8,'#dc9e50');circ(x+1,8.5,1.9,'#cce0fc');R(x+1,8,1,2,'#0c0a14');}line(8,8,13,8,'#dc9e50');}else{R(16,8,3,1,'#0c0a14');R(21,8,3,1,'#0c0a14');}
  if(how==='talk')R(20,16,4,1,'#0c0a14');
},'talk','habit');}
mole('mole',false);mole('mole-specs',true);
// The dog: all ears, sitting; with his red ring, and without; its tail down, and up
function dog(id,ring,up){figure(id,28,28,()=>{
  if(up)line(4,21,0,11,'#c8823c',2);else line(4,22,0,16,'#c8823c',2);R(0,up?10:15,2,2,'#ffffff');
  cloth(['#603016','#945224','#c8823c','#ecbc70','#ffffff'],4,()=>{poly('#000000',7,14,16,10,20,26,3,26);circ(18,8,6,'#000000');poly('#000000',21,6,27,9,26,12,20,13);},0.5);R(8,16,7,5,'#603016');cloth(['#36190e','#603016','#7a401c'],6,()=>poly('#000000',12,3,17,3,up?15:16,up?12:13,up?10:11,up?13:14));R(20,6,2,2,'#0c0a14');R(20,6,1,1,'#ffffff');R(26,8,2,2,'#0c0a14');R(10,25,5,2,'#ffffff');R(16,25,6,2,'#ffffff');R(13,13,7,2,'#4650d0');R(17,15,2,2,'#ffcc40');
  if(ring)for(let i=0;i<20;i++){const a=i/20*Math.PI*2;R(23+Math.cos(a)*4,15+Math.sin(a)*4,2,2,i%5?'#d24024':'#ec6630');}else if(up){R(22,12,4,1,'#5e100a');R(23,13,2,2,'#eca0d8');}
});}
dog('dog',true);dog('dog-up',true,true);dog('dog-free',false);dog('dog-free-up',false,true);
for(const [id,peck] of [['crow',false],['crow-peck',true]])figure(id,14,11,()=>{const [x,y]=peck?[11,7]:[10,3];cloth(COAL,3,()=>{oval(6,6,5,3.4,'#000000');circ(x,y,2.6,'#000000');poly('#000000',0,4,4,5,3,8);},0.3);R(x+2,peck?y+1:y,2,peck?2:1,'#dc9e50');R(x,y-1,1,1,'#ffffff');R(5,9,1,2,'#dc9e50');R(8,9,1,2,'#dc9e50');});
