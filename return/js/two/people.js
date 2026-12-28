"use strict";

/* ---------- the people of the second island, and its animals ---------- */
const DUSK=['#1c0e44','#2e1660','#46207a','#642a8c','#8a3a98'],NIGHTBLUE=['#0a0834','#181468','#221c84','#3838bc','#5a6ee0'];
// Pim: a small round watchman in a long coat and a nightcap that hangs down his back. He yawns a lot.
person('pim',26,48,how=>{const COAT=['#24100a','#36190e','#603016','#7a401c','#ae682e'];
  R(9,43,5,4,'#0c0a14');R(8,46,7,1,'#0c0a14');R(15,43,5,4,'#0c0a14');R(15,46,7,1,'#0c0a14');
  cloth(COAT,4,()=>poly('#000000',8,20,18,20,21,30,22,44,5,44,6,30),0.6);for(const y of [24,29,34,39])R(17,y,2,2,'#ffcc40');R(6,42,16,1,'#ae682e');R(8,36,6,1,'#24100a');R(8,37,6,1,'#ae682e');
  cloth(ROSE,2,()=>poly('#000000',7,18,19,18,20,22,7,23),0.3);R(8,22,3,9,'#ae2818');R(8,30,3,1,'#ffcc40');R(8,25,3,1,'#ffcc40');   // a scarf
  if(how==='talk')arm(COAT.slice(0,4),8,[7,25],[10,33],[20,27]);
  else if(how!=='habit'){cloth(COAT.slice(0,4),8,()=>poly('#000000',5,23,9,22,12,29,20,31,20,34,9,34,4,29));pixels(19,31,FAIR,'mll','lLl');}
  pixels(3,3,{b:'#2c28a0',B:'#4650d0',c:'#5a6ee0',g:'#a19ea8',...FAIR,w:'#ffffff'},
    '.....bBBcc.......','...bbBBBccc......','..bbBBBBBccc.....','.bBb.bBBBBccc....','.bB..wwwwwwwww...','.bB..gwwwwwwwg...','.bb..gmmllLLl....','.www.gmkllkll....','.www..mkllkllLL..','.gw...mmllllLLLl.','......mppllllmm..','......mgwwwwwwg..','......dmmRRRl....','......dmmllll....','.......ddmmm.....','........dmm......');
  if(how==='habit'){R(12,10,2,2,'#de9a70');R(15,10,2,2,'#f0ba90');R(12,11,2,1,'#0c0a14');R(15,11,2,1,'#0c0a14');R(11,14,5,4,'#3c0806');arm(COAT.slice(0,4),8,[7,25],[10,31],[17,18]);}
},'talk','habit');
// Nurse Lull: tall and soft, all in pale blue, a white hood; she never makes a sound when she walks
person('lull',28,62,how=>{const BLUE=['#221c84','#4650d0','#7894ec','#a0bcf4'];
  arm(BLUE,5,[21,26],[25,34],[22,41],4,SKIN);
  cloth(BLUE,3,()=>poly('#000000',9,22,20,22,23,32,25,58,4,58,6,32),0.8);R(8,58,5,3,'#ffffff');R(16,58,6,3,'#e4e2e8');R(4,57,21,1,'#cce0fc');
  cloth(LINEN,6,()=>poly('#000000',12,24,19,24,21,34,22,54,10,54,10,34),0.4);R(8,34,15,2,'#a0bcf4');
  cloth(LINEN,4,()=>poly('#000000',8,8,18,8,20,18,23,25,14,27,5,26,6,18),0.4);                                  // her hood, down over her shoulders
  R(13,30,6,2,'#d24024');R(15,28,2,6,'#d24024');R(8,17,11,1,'#a19ea8');
  if(how==='talk')arm(BLUE,8,[7,27],[10,35],[21,29],5,SKIN);
  else if(how!=='habit'){cloth(BLUE,8,()=>poly('#000000',5,25,10,24,11,33,18,36,18,39,8,39,4,33));pixels(17,35,SKIN,'mll','lll','dml');}
  pixels(4,2,{w:'#ffffff',g:'#c4c2ca',G:'#a19ea8',...SKIN,h:'#24100a',H:'#4a2412'},
    '......wwwwww......','....wwwwwwwwww....','...wwwwwwwwwwww...','..gwwwhhhhhhwww...','..gwwhHmmlllhww...','.ggwwHmmlllllw....','.ggwwmmkllkllw....','.ggwwmmkllklll....','.ggwwmmlllllll....','.gggwmmmllllm.....','.Ggwwdmmrrrll.....','.Ggwwddmllll......','.GggwwddmmmG......','.GggwwwwwwwG......');
  if(how==='habit'){arm(BLUE,8,[7,27],[11,34],[17,17],5,SKIN);R(17,11,1,5,'#de9a70');}                          // shh
},'talk','habit');
// Bo: the giant, in his own dream: a small boy in striped pyjamas, sitting with his arms round his knees
function bo(id,glad){person(id,26,38,how=>{
  const S=['#4650d0','#7894ec','#a0bcf4','#cce0fc'];
  cloth(S,3,()=>poly('#000000',6,18,14,17,17,24,16,34,5,34,4,25),0.3);cloth(S,5,()=>{poly('#000000',9,34,15,22,20,22,22,26,18,34);poly('#000000',4,32,20,32,22,37,4,37);},0.2);
  for(let y=19;y<37;y+=3)for(let x=3;x<23;x++)if(spriteAt(x,y))R(x,y,1,1,'#ffffff');R(20,34,5,3,'#f0ba90');R(20,34,5,1,'#fcd8b4');
  if(how==='talk')arm(S,9,[8,22],[11,29],[20,21],4);else if(how!=='habit'){if(!glad)cloth(S,9,()=>poly('#000000',6,20,10,20,19,25,20,28,8,27));else cloth(S,9,()=>poly('#000000',6,20,10,20,21,17,22,20,9,26));pixels(glad?21:19,glad?16:25,FAIR,'ll','ml');}
  pixels(3,0,{o:'#7a401c',O:'#ae682e',q:'#c8823c',t:'#7894ec',...FAIR},
    '....oOqO........','..oOOqOqqO......','.oOOqOOqOOO.....','.oOOOqOOOOqO....','oOOOOllOlllO....','oOOOmllLLLLl....','oOOmmlllLLLl....','.oOmmkllLkll....',glad?'.oOmmkllLkll....':'..ommkllLkll....','...mmllllLLLl...','...mppllllLpp...',glad?'...dmlRllRll....':'...dmtlRRlll....',glad?'....dmlRRll.....':'....dmRllRl.....','....ddmmlll.....','......dmm.......','......dmm.......','....wwwwwww.....');
  if(how==='habit')arm(S,9,[8,22],[12,27],glad?[17,14]:[13,12],4);                                              // he wipes his eyes, or laughs behind his hand
},'talk','habit');}
FAIR.w='#ffffff';bo('bo',false);bo('bo-glad',true);
for(const [id,tail] of [['kitten',[1,8]],['kitten-tail',[-1,6]]])figure(id,18,16,()=>{const K=['#26222e','#4a4652','#807d88','#a19ea8'];cloth(K,3,()=>{oval(9,12,5.5,4,'#000000');circ(11,6,4.6,'#000000');poly('#000000',7,4,7,0,10,2);poly('#000000',12,2,15,0,15,4);},0.6);line(4,12,tail[0]+1,tail[1]+1,'#4a4652',2);R(tail[0]+1,tail[1]-2,2,4,'#63606c');R(9,6,2,2,'#a4d458');R(13,6,2,2,'#a4d458');R(10,6,1,2,'#0c0a14');R(14,6,1,2,'#0c0a14');R(12,8,1,1,'#eca0d8');R(7,15,3,1,'#c4c2ca');R(12,15,3,1,'#c4c2ca');});
figure('sheep',26,20,()=>{for(const x of [6,9,16,19])R(x,14,2,6,'#26222e');cloth(LINEN,5,()=>{for(const [x,y,r] of [[7,9,5],[12,7,5.5],[17,8,5],[9,12,4.5],[15,12,4.5]])circ(x,y,r,'#000000');},0.9);cloth(COAL,2,()=>{oval(22,8,3.6,3,'#000000');R(18,5,3,2,'#000000');},0.2);R(22,8,3,1,'#807d88');circ(19,4,2.4,'#e4e2e8');});
