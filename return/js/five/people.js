"use strict";

/* ---------- Pearl: Wilf's grandmother: small, straight, in a big woollen coat, with his own nose ---------- */
figure('pearl',24,50,()=>{
  R(8,45,4,4,'#4a2412');R(14,45,4,4,'#603016');R(7,48,6,1,'#0c0a14');R(14,48,6,1,'#0c0a14');
  cloth(['#08283a','#0c405a','#12607c','#1c849c','#34aab4'],4,()=>poly('#000000',8,20,17,20,20,30,21,46,4,46,5,30),0.7);for(const y of [24,30,36])R(16,y,2,2,'#efdcae');
  cloth(LINEN,6,()=>poly('#000000',6,18,18,18,20,23,13,26,5,23),0.5);                                             // a shawl
  cloth(['#08283a','#0c405a','#12607c','#1c849c'],8,()=>poly('#000000',4,23,8,22,11,30,18,32,18,35,8,35,3,30));pixels(17,31,FAIR,'mll','lLl');
  pixels(3,2,{b:'#181468',B:'#2c28a0',c:'#4650d0',C:'#5a6ee0',w:'#ffffff',g:'#c4c2ca',G:'#a19ea8',...FAIR},
    '......gwg.......','......www.......','....bBcCcBb.....','...bBcCcccBb....','..bBBcCccBBBb...','..BcCCccccccB...','..wgwmllLLLl....','.gwwmmllllLl....','.gwgmmkllkll....','.gwgmmkllkllpp..','..ggpmllllLlppp.','..Gwppllllllpp..','...gdmmRRRll....','....ddmmlll.....','.....ddmmm......','......dmm.......');
});
