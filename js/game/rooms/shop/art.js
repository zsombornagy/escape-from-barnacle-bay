"use strict";

/* ---------- shop: inside Quibble's Curios ---------- */
{
  function drawShop(now){
    paintWalls();paintBell();pufferfish(292,47);paintFloor();paintDoor();paintShelves();paintOddments();
    paintShrunkenHead(now);paintSwordfish();paintCounter(now);paintBiscuitJar();
    paintCompassCase();paintLantern();paintForeground();
  }
  // Sea-green panelled walls, under a ceiling beam.
  function paintWalls(){
    still('shop-walls',()=>{
      planks(0,0,W,110,['#04141c','#08283a','#0c405a','#12607c','#1c849c'],31);
      for(const x of [4,71,149,226,300])beam(x+3,0,x,110,4,'#04141c','#1c849c'); // posts, unevenly spaced
    });
    poly('#24100a',0,0,320,0,320,7,200,11,110,6,0,10);beam(0,10,110,6,2,'#36190e','#945224');beam(110,6,320,8,2,'#36190e','#945224');
  }
  // The shop bell over the door, on a curled iron bracket, to ring when someone comes in.
  function paintBell(){
    R(46,30,2,4,'#05041c');line(47,31,40,31,'#05041c');R(39,31,1,2,'#05041c');R(41,30,1,1,'#05041c');
    poly('#ae682e',36,40,37,36,38,34,41,34,42,36,43,40);R(37,36,1,4,'#dc9e50');R(38,34,1,1,'#ecbc70');R(35,40,9,1,'#7a401c');R(39,41,1,1,'#603016');R(39,33,1,1,'#7a401c');
  }
  function paintFloor(){
    still('shop-floor',()=>boards(110,150,'#453320','#18141f','#64492c',175,'#2a1e12'));R(0,106,W,5,'#04141c');
    still('shop-rug',rug);
  }
  function paintDoor(){
    R(10,42,36,68,'#24100a');R(14,46,28,64,'#7a401c');R(17,50,22,24,'#05041c');R(19,52,18,20,'#181468');R(27,52,1,20,'#4a2412');R(19,61,18,1,'#4a2412');R(23,55,1,1,'#ffffff');
    R(17,80,22,26,'#603016');R(35,80,3,3,'#ffcc40');R(14,46,2,64,'#ae682e');
  }
  // Each shelf bows under its load, the lowest (and heaviest) most: how far at x on shelf r, and the
  // height at which things stand on it there.
  const bow=(x,r)=>Math.round((0.8+r*0.6)*Math.sin(Math.PI*clamp((x-59)/133,0,1)));
  const base=(x,r)=>34+r*20+bow(x,r);
  // What's on them more than once, standing at x,y.
  const bottle=(x,y,w,h,c,l)=>{R(x,y-h+4,w,h-4,c);R(x+1,y-h+5,1,h-6,l);R(x+(w>>1)-1,y-h+1,2,3,c);R(x+(w>>1)-1,y-h,2,1,'#dc9e50');};
  const flask=(x,y,c,l)=>{circ(x+4,y-4,4,c);R(x+3,y-12,3,5,c);R(x+3,y-13,3,1,'#dc9e50');R(x+2,y-6,1,2,l);};
  const books=(x,y,spec)=>{for(const [w,h,c] of spec){R(x,y-h,w,h,c);R(x,y-h+2,w,1,'#ffcc40');R(x,y-h,1,h,'#04141c');x+=w;}return x;};
  const skull=(x,y)=>{circ(x+4,y-5,4,'#efdcae');R(x+2,y-3,5,3,'#c4a468');R(x+2,y-6,2,2,'#18141f');R(x+5,y-6,2,2,'#18141f');R(x+4,y-3,1,1,'#18141f');};
  const urn=(x,y)=>{circ(x+4,y-4,4,'#ae682e');R(x+2,y-10,4,3,'#945224');R(x+2,y-6,1,2,'#ecbc70');R(x+1,y-11,6,1,'#7a401c');};
  // The shelves themselves.
  function paintShelves(){
    for(const x of [58,189]){R(x,12,4,66,'#4a2412');R(x,12,1,66,'#945224');}
    for(let r=0;r<3;r++)for(let x=59;x<192;x++){const y=34+r*20+bow(x,r);R(x,y,1,3,'#7a401c');R(x,y,1,1,'#c8823c');if(x>60&&x<190)R(x,y+3,1,2,'#04141c');}
  }
  // What they're crammed with, each shelf laid out by hand, everything sitting on the bow of its board.
  function paintOddments(){
    const shelf=(r,items)=>{for(const [f,x,...a] of items)f(x,base(x+4,r),...a);};
    shelf(0,[
      [(x,y)=>{R(x,y-6,13,2,'#861a10');R(x+1,y-4,12,2,'#2e7c32');R(x,y-2,13,2,'#3838bc');R(x+1,y-6,11,1,'#ffcc40');   // books lying in a pile,
        R(x+5,y-10,3,4,'#efdcae');R(x+5,y-10,1,4,'#ffffff');R(x+8,y-7,1,1,'#efdcae');R(x+6,y-11,1,1,'#24100a');},63], // a candle stub on top
      [(x,y)=>bottle(x,y,5,14,'#3838bc','#a0bcf4'),78],
      [(x,y)=>bottle(x,y,4,8,'#2e7c32','#a4d458'),84],
      [(x,y)=>{R(x,y-2,18,2,'#603016');R(x+2,y-2,1,2,'#24100a');R(x+15,y-2,1,2,'#24100a');           // a ship in a bottle
        R(x,y-9,15,7,'#6cccca');R(x+1,y-8,13,5,'#08283a');R(x+15,y-7,2,3,'#6cccca');R(x+15,y-6,2,1,'#08283a');R(x+17,y-7,1,3,'#dc9e50');R(x+2,y-8,9,1,'#b0ece4');
        R(x+4,y-4,7,1,'#7a401c');R(x+5,y-3,5,1,'#4a2412');R(x+7,y-8,1,4,'#4a2412');poly('#efdcae',x+5,y-5,x+7,y-8,x+7,y-5);poly('#efdcae',x+8,y-7,x+10,y-5,x+8,y-5);},110],
      [(x,y)=>{poly('#de9a70',x,y,x+3,y-7,x+10,y-3,x+10,y);poly('#fcd8b4',x+1,y-1,x+3,y-6,x+6,y-1);   // a conch shell
        for(let i=0;i<3;i++)R(x+3+i*2,y-5+i,1,1,'#a05a40');R(x+8,y-2,2,2,'#eca0d8');},131],
      [(x,y)=>{R(x,y-4,7,4,'#ae682e');R(x+7,y-3,5,3,'#dc9e50');R(x+12,y-3,4,2,'#ae682e');R(x,y-4,7,1,'#ecbc70');R(x+7,y-3,5,1,'#f6da9c');R(x-1,y-4,1,4,'#603016');},147], // a brass telescope
      [(x,y)=>{skull(x,y);R(x+3,y-12,3,4,'#efdcae');R(x+3,y-12,1,4,'#ffffff');R(x+4,y-13,1,1,'#24100a');R(x+6,y-9,1,1,'#efdcae');},166],
      [urn,178],
    ]);
    shelf(1,[
      [(x,y)=>{const e=books(x,y,[[3,10,'#861a10'],[2,12,'#4a2412'],[3,9,'#2e7c32'],[2,11,'#3838bc']]);poly('#642a8c',e,y,e+2,y,e+7,y-9,e+5,y-10);line(e+1,y-1,e+6,y-9,'#ffcc40');},62],   // books, the last one leaning
      [(x,y)=>{R(x,y-11,10,11,'#0e3216');R(x+1,y-10,8,9,'#489a3c');R(x+1,y-10,1,9,'#a4d458');R(x-1,y-12,12,2,'#7a401c');   // an eye in a jar
        circ(x+5,y-5,2.6,'#efdcae');R(x+5,y-6,2,2,'#2c28a0');R(x+5,y-5,1,1,'#000000');R(x+3,y-3,1,2,'#d24024');},82],
      [(x,y)=>{R(x,y-7,12,7,'#4a2412');R(x,y-8,12,2,'#7a401c');R(x,y-8,12,1,'#ae682e');R(x+5,y-6,2,3,'#dc9e50');R(x+2,y-7,1,7,'#24100a');R(x+9,y-7,1,7,'#24100a');},96],   // a little chest
      [(x,y)=>flask(x,y,'#642a8c','#eca0d8'),112],
      [(x,y)=>{R(x,y-11,7,1,'#7a401c');R(x,y-1,7,1,'#7a401c');R(x,y-10,1,9,'#4a2412');R(x+6,y-10,1,9,'#4a2412');   // an hourglass
        poly('#b0ece4',x+1,y-10,x+6,y-10,x+4,y-6,x+3,y-6);poly('#b0ece4',x+3,y-6,x+4,y-6,x+6,y-2,x+1,y-2);R(x+2,y-3,3,1,'#dcc288');R(x+3,y-8,1,2,'#dcc288');},124],
      [(x,y)=>{for(const [dx,dy] of [[0,-4],[4,-8],[2,-12]]){R(x+dx,y+dy,14,4,'#efdcae');R(x+dx,y+dy,14,1,'#ffffff');R(x+dx+13,y+dy,2,4,'#c4a468');R(x+dx+6,y+dy,1,4,'#861a10');}},158],   // rolled scrolls, tied
      [(x,y)=>bottle(x,y,5,13,'#2e7c32','#a4d458'),178],
      [(x,y)=>{circ(x+3,y-3,3,'#7a401c');R(x+2,y-8,2,3,'#603016');R(x+4,y-7,2,1,'#603016');R(x+1,y-4,1,2,'#c8823c');},184],
    ]);
    shelf(2,[
      [skull,62],
      [(x,y)=>{poly('#46207a',x,y,x,y-8,x+2,y-11,x+8,y-11,x+10,y-8,x+10,y);R(x+1,y-9,1,8,'#b050a4');R(x+2,y-13,6,2,'#dc9e50');R(x+4,y-14,2,1,'#ffcc40');},72],   // a lidded pot
      [(x,y)=>books(x,y,[[2,11,'#3838bc'],[3,9,'#861a10'],[2,10,'#ae682e'],[3,12,'#2e7c32']]),86],
      [(x,y)=>{bottle(x,y,3,7,'#861a10','#ec6630');bottle(x+4,y,4,11,'#12607c','#6cccca');bottle(x+9,y,3,8,'#7a401c','#dc9e50');},99],
      [(x,y)=>{R(x,y-13,7,13,'#603016');R(x+1,y-12,5,1,'#945224');R(x+1,y-10,2,2,'#ffcc40');R(x+4,y-10,2,2,'#ffcc40');   // a carved idol
        R(x+2,y-7,3,2,'#24100a');R(x+3,y-6,1,1,'#efdcae');R(x+1,y-4,5,1,'#24100a');R(x,y-13,1,13,'#945224');},114],
      [(x,y)=>{for(let i=0;i<3;i++){R(x+i,y-2-i*2,11-i*2,2,i%2?'#a68450':'#c4a468');R(x+i,y-2-i*2,11-i*2,1,'#dcc288');}R(x+9,y-2,4,1,'#a68450');},126],   // a coil of rope
      [(x,y)=>{poly('#63606c',x,y-6,x+9,y-6,x+7,y,x+2,y);R(x+1,y-6,7,1,'#a19ea8');line(x+6,y-6,x+10,y-11,'#c4c2ca');line(x+7,y-6,x+11,y-11,'#807d88');},141],   // a mortar and pestle
      [(x,y)=>bottle(x,y,5,13,'#642a8c','#eca0d8'),155],
    ]);
    // a cobweb in the top corner of the middle shelf
    for(let i=0;i<6;i++){line(62,38,62+i*1.6,38+(6-i)*1.4,'rgba(200,240,240,0.35)');}line(62,41,64,38,'rgba(200,240,240,0.35)');line(62,43,67,38,'rgba(200,240,240,0.35)');
  }
  function paintShrunkenHead(now){
    if(flags().percy)return;   // in part two (secret/) he may be out
    line(146,34,146,45,'#c4a468');circ(146,51,5,'#85653c');R(141,45,11,3,'#18141f');R(140,47,2,6,'#18141f');R(143,49,2,1,'#000000');R(148,49,2,1,Math.floor(now/2200)%5===0?'#85653c':'#000000');R(145,50,2,3,'#a68450');R(143,54,6,1,'#2a1e12');R(144,53,1,3,'#efdcae');R(147,53,1,3,'#efdcae');
  }
  // Swordfish on its board.
  function paintSwordfish(){
    poly('#4a2412',212,19,262,17,264,34,214,35);
    if(!flags().fish){   // in part two it may be gone
    poly('#4650d0',214,26,224,21,248,22,258,25,248,31,226,31);poly('#a0bcf4',224,28,250,28,242,31,228,31);poly('#2c28a0',228,22,236,15,244,22);poly('#2c28a0',215,26,206,18,210,26,206,34);R(257,25,23,1,'#e4e2e8');circ(250,25,1.6,'#ffffff');R(250,25,1,1,'#000000');}
    R(205,35,60,16,'#ae682e');R(205,35,60,1,'#ecbc70');R(205,50,60,1,'#7a401c');text('THE ONE THAT',235,42,'#24100a');text('GOT AWAY',235,49,'#24100a');   // the plaque: 'the one that got away... eventually'
  }
  // Quibble behind the counter.
  function paintCounter(now){
    drawPerson('quibble',226,110,{face:-1});
    shadow(222,113,68,0.45);
    poly('#4a2412',160,89,285,89,281,112,165,112);
    for(let x=168;x<278;x+=28){R(x,93,22,15,'#603016');R(x+3,96,16,9,'#4a2412');R(x,93,22,1,'#24100a');circ(x+11,100,2,'#dc9e50');}
    poly('#ae682e',156,86,290,85,288,90,159,90);R(156,86,134,1,'#ecbc70');
    // a candle on the counter, by Quibble, in a brass holder
    R(196,84,7,2,'#ae682e');R(196,84,7,1,'#ecbc70');R(198,77,3,7,'#efdcae');R(198,77,1,7,'#ffffff');R(199,76,1,1,'#24100a');
    const cf=Math.floor(now/160)%3;R(199,73+(cf===0?1:0),1,3-(cf===0?1:0),'#ffcc40');R(199,75,1,1,'#ffffff');
  }
  function paintBiscuitJar(){
    R(171,72,16,15,'rgba(180,230,255,0.35)');R(170,69,18,3,'#945224');R(177,67,4,2,'#dc9e50');for(const [x,y] of [[173,81],[178,83],[182,80],[176,77],[181,75]]){circ(x+1,y,2.6,'#dcc288');R(x+1,y,1,1,'#85653c');}R(172,73,1,12,'#ffffff');
  }
  // Glass case with the compass.
  function paintCompassCase(){
    R(240,73,32,13,'rgba(150,210,255,0.28)');R(240,73,32,1,'#e4e2e8');R(240,73,1,13,'#a0bcf4');R(271,73,1,13,'#a0bcf4');
    poly('#861a10',246,85,251,82,262,82,267,85);circ(256,80,4.5,'#ffac30');circ(256,80,3,'#efdcae');line(256,80,258,77,'#d24024');line(256,80,254,83,'#2c28a0');line(244,75,248,83,'#ffffff');
    R(278,81,1,4,'#603016');R(275,84,7,1,'#4a2412');R(270,72,17,10,'#efdcae');R(270,81,17,1,'#c4a468');text('500',279,79,'#861a10');   // the price card, in a little holder on the counter
  }
  function paintLantern(){
    R(100,6,1,8,'#000000');R(95,13,11,2,'#18141f');R(96,15,9,9,'#ffcc40');R(99,17,3,5,'#ffffff');R(95,24,11,2,'#18141f');
  }
  // Close to us, in shadow: an old fishing net draped from the top left corner, a sea chest and a globe.
  function paintForeground(){
    layer(150,()=>{
      // foreground: an old fishing net draped from the top-left corner, close to us, with cork floats
      // a diamond mesh between the rope along the top and the net's sagging lower edge
      const netTop=x=>Math.round(1+x*0.04),netBot=x=>Math.round(44-x*0.55+4*Math.sin(x/9));
      for(let x=0;x<74;x++)for(let y=netTop(x)+1;y<netBot(x);y++){
        const a=(x+y)%7,b=(x-y+70)%7;if(a===0||b===0)R(x,y,1,1,(a===0&&b===0)?'#85653c':(y%2?'#453320':'#2a1e12'));}
      for(let x=0;x<74;x++){const y=netBot(x);R(x,y,1,1,'#2a1e12');}
      for(let x=0;x<78;x++)R(x,netTop(x)-1,1,2,'#140806');                                      // the rope it hangs from
      for(const x of [6,20,34,50,64]){const y=netBot(x);R(x-2,y,5,3,'#603016');R(x-2,y,5,1,'#ae682e');R(x+2,y+1,1,2,'#24100a');}   // cork floats
      seaChest();
      globe();
    });
  }

  // A sea chest close to us in the corner, partly out of the picture: planked, with a rounded
  // lid, iron bands and a brass latch, in shadow but its edges catching a little light.
  function seaChest(){
    for(let x=-4;x<44;x++){const u=(x+4)/48,lid=Math.round(128+4*(2*u-1)**2*1.4);         // the rounded lid
      R(x,lid,1,139-lid,'#36190e');R(x,lid,1,1,'#7a401c');if(lid<132)R(x,lid+1,1,1,'#4a2412');}
    R(-4,139,48,2,'#140806');R(-4,138,48,1,'#603016');                                     // where lid meets body
    R(-2,141,44,9,'#24100a');for(const y of [144,147])R(-2,y,44,1,'#140806');              // the planked body
    R(-2,141,44,1,'#4a2412');
    for(const x of [6,30]){for(let y=128;y<150;y++){const u=(x+4)/48;if(y>=Math.round(128+4*(2*u-1)**2*1.4))R(x,y,3,1,y===139||y===140?'#26222e':'#18141f');}
      R(x+1,131,1,1,'#63606c');R(x+1,136,1,1,'#63606c');R(x+1,143,1,1,'#63606c');R(x+1,147,1,1,'#63606c');R(x+2,129,1,21,'#36323e');}
    R(18,137,5,6,'#603016');R(18,137,5,1,'#dc9e50');R(19,139,3,3,'#ae682e');R(20,140,1,1,'#24100a');   // the brass latch
  }
  // A dried pufferfish hanging on a string, blown up round and covered in short spines, with
  // a pouting mouth, a glassy eye, a little fin and a tail; lit from the left.
  function pufferfish(cx,cy){
    line(cx,8,cx,cy-8,'#c4a468');R(cx-1,cy-9,3,1,'#85653c');
    const rx=9,ry=7.5;
    for(let a=0;a<Math.PI*2;a+=Math.PI/11){const x=cx+Math.cos(a)*(rx+1),y=cy+Math.sin(a)*(ry+1);   // the spines
      line(x,y,x+Math.cos(a)*2,y+Math.sin(a)*2,'#453320');}
    poly('#85653c',cx+rx-1,cy,cx+rx+5,cy-4,cx+rx+4,cy,cx+rx+5,cy+4);line(cx+rx+2,cy-1,cx+rx+4,cy-3,'#a68450');   // the tail
    for(let y=Math.floor(cy-ry);y<=cy+ry;y++)for(let x=Math.floor(cx-rx);x<=cx+rx;x++){
      const nx=(x+0.5-cx)/rx,ny=(y+0.5-cy)/ry,q=nx*nx+ny*ny;if(q>1)continue;
      const l=-0.6*nx-0.5*ny+0.6*Math.sqrt(1-q);
      let c=ny>0.35?(l>0.3?'#efdcae':'#c4a468'):(l>0.55?'#dcc288':l>0.25?'#c4a468':l>-0.05?'#a68450':'#85653c');
      if(ny<0.3&&noise(x*7+y*13)>0.8)c='#64492c';                                              // spots on its back
      R(x,y,1,1,c);
    }
    for(const [x,y] of [[-5,-4],[-1,-6],[3,-5],[6,-2],[-7,1],[1,-2],[5,3]])R(cx+x,cy+y,1,1,'#453320');   // spine roots
    R(cx-5,cy-3,3,3,'#efdcae');R(cx-5,cy-2,2,2,'#000000');R(cx-5,cy-3,1,1,'#ffffff');        // the glassy eye
    R(cx-rx-1,cy,2,3,'#5e100a');R(cx-rx,cy+1,1,1,'#2a1e12');                                  // the pouting mouth
    poly('#a68450',cx-1,cy+1,cx+3,cy-1,cx+3,cy+3);R(cx,cy+1,2,1,'#dcc288');                  // a little fin
  }
  // A globe on a wooden stand, close to us in the corner: the sea, continents, lit from the
  // left where the candle is, inside a brass meridian ring with a pin at each pole.
  function globe(){
    const cx=306,cy=127,r=12;
    line(296,150,303,141,'#24100a',2);line(316,150,309,141,'#24100a',2);line(306,150,306,141,'#36190e',2);   // the stand
    R(301,140,11,2,'#36190e');R(301,140,11,1,'#7a401c');
    for(let y=cy-r;y<=cy+r;y++)for(let x=cx-r;x<=cx+r;x++){
      const nx=(x+0.5-cx)/r,ny=(y+0.5-cy)/r,q=1-nx*nx-ny*ny;if(q<0)continue;
      const nz=Math.sqrt(q),lon=Math.atan2(nx,nz)+0.7,lat=Math.asin(ny);
      const land=Math.sin(lon*2+lat*3)*Math.cos(lat*2)+0.35*Math.sin(lon*5-lat*4)>0.38;
      const l=-0.55*nx-0.45*ny+0.7*nz,k=l>0.75?3:l>0.45?2:l>0.1?1:0;
      R(x,y,1,1,(land?['#2a1e12','#453320','#64492c','#85653c']:['#04141c','#08283a','#0c405a','#12607c'])[k]);
    }
    for(let a=-Math.PI*0.95;a<Math.PI*0.95;a+=0.02){const x=cx+Math.sin(a)*(r+2),y=cy-Math.cos(a)*(r+2);   // the brass ring, lit on the left
      R(Math.round(x),Math.round(y),1,1,Math.sin(a)<-0.2&&Math.cos(a)>-0.3?'#dc9e50':'#7a401c');}
    R(cx-1,cy-r-4,2,2,'#ae682e');R(cx-1,cy+r+2,2,2,'#7a401c');                            // the pins at the poles
  }
  // An old rug in perspective, lying a little askew: a dark border with a band of gold
  // diamonds, a red field with small motifs and a medallion in the middle, worn pale where
  // people stand at the counter, fringes at both ends, and the near left corner flipped up.
  function rug(){
    const y0=122,y1=144,at=(y)=>{const v=(y-y0)/(y1-y0);return [80-18*v+4*v,212+20*v+4*v,v];};
    for(const x of [0,1])for(let i=0;i<34;i++){const [xl,xr]=at(y0),fx=xl+3+i*(xr-xl-6)/33;R(fx,y0-2,1,2,i%2?'#c4a468':'#dcc288');}   // far fringe
    for(let y=y0;y<y1;y++){const [xl,xr,v]=at(y);
      for(let x=Math.floor(xl);x<xr;x++){const u=(x-xl)/(xr-xl),du=Math.min(u,1-u)*7,dv=Math.min(v,1-v);
        let c;
        if(du<0.18||dv<0.07)c='#1c0e44';                                         // the outer border
        else if(du<0.5||dv<0.2){const k=Math.floor(u*28)+Math.floor(v*6);c=((Math.floor(u*56)+Math.floor(v*12))%4===0)?'#dc9e50':(k%2?'#2e1660':'#46207a');}   // a band of gold diamonds
        else if(du<0.58||dv<0.24)c='#ae682e';                                    // a thin gold line
        else{const mu=(u-0.5)*2.6,mv=(v-0.5)*2,md=Math.abs(mu)+Math.abs(mv);
          if(md<0.42)c=md<0.18?'#dc9e50':(md<0.3?'#642a8c':'#2e1660');          // the medallion
          else if(md<0.5)c='#ae682e';
          else c=((Math.floor(u*20)+Math.floor(v*5))%3===0&&(x+y)%3===0)?'#ae2818':'#861a10';   // the field, with small motifs
        }
        if(u>0.56&&u<0.9&&v<0.6&&noise(x*13+y*7)>0.55){c=c==='#861a10'?'#ae2818':c==='#1c0e44'?'#2e1660':c;}   // worn in front of the counter
        R(x,y,1,1,c);
      }
    }
    for(let i=0;i<40;i++){const [xl,xr]=at(y1),fx=xl+2+i*(xr-xl-4)/39;R(fx,y1,1,2+(i%3===0?1:0),i%2?'#c4a468':'#dcc288');}   // near fringe
    // the near left corner, flipped up: its plain underside showing, a fold catching the light
    poly('#24100a',62,144,77,144,64,133);poly('#3c3024',63,143,75,143,64,135);line(64,134,77,143,'#c4a468');
  }

  defineRoom('shop',{
    mood:{shadow:[4,34,46],  dark:0.34,light:[255,232,170],bright:0.10}, // sea-green, one lamp
    draw:drawShop,
    atmosphere(now){ // drawn over the characters
      light(100,20,82,'255,180,80',0.2*flicker(now,5));light(199,76,46,'255,170,70',0.26*flicker(now,11));light(256,80,20,'255,215,110',0.22+Math.sin(now/500)*0.07);
      motes(now,14,20,20,280,90,'rgba(190,255,240,0.35)',0.0015);
    },
  });
}
