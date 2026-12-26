"use strict";

/* ---------- the new people, painted by code at the game's scale: a first version ----------
   figure(id,w,h,paint) makes a sprite like those in ../js/game/sprites.js, facing right. */
function figure(id,w,h,paint){
  const c=newCanvas(w,h),main=ctx;ctx=crisp(c.getContext('2d'));paint();ctx=main;
  SPRITES[id]={w,h,rows:[],colours:[],canvas:c};
}
// a head: skin in three tones, x,y its top left, 9 wide and 11 high, the face to the right
function head(x,y,[dark,mid,lit]){
  R(x+1,y,7,11,mid);R(x,y+2,1,6,dark);R(x+8,y+2,1,3,lit);R(x+4,y+1,4,4,lit);R(x+8,y+5,2,2,lit);R(x+9,y+7,1,1,mid);   // the nose sticks out
  R(x+1,y+7,2,4,dark);R(x+3,y+10,4,1,dark);R(x+6,y+4,1,2,'#0c0a14');R(x+5,y+3,3,1,dark);R(x+6,y+8,2,1,'#5a2c22');
  R(x+2,y+11,4,2,dark);   // the neck
}
const PALE=['#c47a54','#f0ba90','#fcd8b4'],TAN=['#7c4030','#c47a54','#de9a70'],PINK=['#c47a54','#de9a70','#f0ba90'];

// Inspector Grimsby: a black coat buttoned up to the chin, grey hair in a hard bun, a ledger under her arm
figure('grimsby',22,58,()=>{
  R(2,3,5,5,'#63606c');R(2,3,3,2,'#a19ea8');head(7,3,PALE);
  R(6,1,9,3,'#807d88');R(6,1,8,1,'#c4c2ca');R(6,4,3,6,'#807d88');R(7,4,1,5,'#a19ea8');
  R(12,6,4,3,'#0c0a14');R(13,7,2,1,'#cce0fc');   // spectacles
  R(7,14,8,3,'#ffffff');R(9,15,4,1,'#c4c2ca');
  poly('#18141f',5,17,16,17,18,30,17,54,4,54,4,30);R(5,18,3,34,'#26222e');R(15,20,2,32,'#0c0a14');
  for(let y=20;y<48;y+=5)R(11,y,1,2,'#ffcc40');
  R(4,31,14,2,'#36323e');R(3,18,4,15,'#26222e');R(3,18,1,14,'#4a4652');R(4,32,4,3,'#f0ba90');
  R(6,25,9,10,'#5e100a');R(6,25,9,1,'#861a10');R(14,26,1,9,'#efdcae');R(8,28,5,2,'#ffcc40');   // the ledger
  R(5,54,5,4,'#0c0a14');R(12,54,6,4,'#0c0a14');R(5,54,4,1,'#36323e');R(12,54,4,1,'#36323e');
});
// Agatha Wick: small and round, a shawl, white hair, needles, and the end of a scarf
figure('agatha',24,46,()=>{
  circ(8,4,3.6,'#e4e2e8');R(6,1,3,2,'#ffffff');head(8,5,PINK);
  R(7,4,9,3,'#c4c2ca');R(7,4,8,1,'#ffffff');R(7,6,2,6,'#c4c2ca');
  R(12,8,2,3,'#807d88');R(15,8,2,3,'#807d88');R(13,9,1,1,'#cce0fc');R(16,9,1,1,'#cce0fc');
  poly('#46207a',5,18,17,18,20,30,21,43,3,43,4,30);poly('#642a8c',6,19,13,19,13,42,5,42);
  poly('#b050a4',4,18,18,18,20,26,11,31,3,26);poly('#d474bc',5,18,13,18,12,24,6,24);for(let i=0;i<5;i++)R(5+i*3,26+i%2,1,3,'#8a3a98');
  R(14,28,6,3,'#f0ba90');line(16,31,23,25,'#e4e2e8');line(15,26,23,31,'#a19ea8');
  for(let i=0;i<8;i++)R(18,30+i*2,5,2,i%2?'#ae2818':'#ffcc40');
  R(6,43,5,3,'#4a2412');R(13,43,6,3,'#4a2412');
});
// Mortimer: long and thin, all in black with a very tall hat, and the happiest face on the island
figure('mortimer',22,66,()=>{
  R(6,0,9,10,'#18141f');R(6,0,2,10,'#36323e');R(6,8,9,2,'#642a8c');R(3,10,16,2,'#26222e');R(3,10,12,1,'#4a4652');
  head(7,12,PINK);R(6,12,3,7,'#ae682e');R(13,20,3,1,'#5a2c22');R(12,19,1,1,'#5a2c22');R(15,18,1,1,'#d24024');
  R(8,24,6,3,'#ffffff');R(10,25,2,3,'#642a8c');
  poly('#18141f',5,26,16,26,17,46,4,46);R(5,27,3,18,'#36323e');R(12,29,1,14,'#4a4652');
  R(3,27,3,18,'#26222e');R(3,27,1,17,'#4a4652');R(3,45,3,3,'#f0ba90');R(15,28,3,14,'#0c0a14');R(16,41,3,3,'#f0ba90');
  R(6,46,4,17,'#26222e');R(11,46,4,17,'#18141f');R(6,46,1,17,'#36323e');
  R(5,63,6,3,'#4a2412');R(11,63,7,3,'#4a2412');R(5,65,13,1,'#24100a');
});
// Captain Barnacle: a ghost, with a cook's hat, a captain's beard and nothing much below the knees
figure('barnacle',30,58,()=>{
  const g=['#3838bc','#5a6ee0','#7894ec','#a0bcf4','#cce0fc'];
  circ(13,5,5,g[4]);circ(19,5,4.5,g[4]);circ(9,7,3.5,g[3]);R(8,8,14,5,g[3]);R(9,8,6,5,g[4]);R(8,12,14,1,g[1]);
  R(10,13,11,9,g[3]);R(17,14,4,4,g[4]);R(21,17,2,2,g[4]);R(17,16,2,2,'#100e4e');R(16,14,4,1,g[1]);
  poly(g[2],7,16,11,20,22,19,23,26,18,34,10,32,7,26);poly(g[3],9,20,12,21,20,21,20,26,15,31,11,28);R(17,21,4,1,'#221c84');
  poly(g[1],5,28,23,28,27,42,25,50,21,46,18,56,14,48,10,55,8,47,3,51,4,40);poly(g[2],8,29,20,29,22,44,18,47,14,44,10,46,7,43);
  R(10,31,9,12,g[4]);R(10,31,9,1,g[3]);R(12,34,5,1,g[2]);
  R(22,30,5,3,g[2]);R(25,29,4,4,g[4]);R(2,31,4,10,g[2]);R(2,40,4,3,g[4]);
});
// Wilf: the lookout, in a striped jersey and a cap with a bobble
figure('wilf',20,56,()=>{
  R(7,1,9,5,'#2c28a0');R(7,1,8,1,'#5a6ee0');R(6,5,11,2,'#4650d0');circ(11,1,1.6,'#ffffff');
  head(7,6,PINK);R(6,8,3,5,'#ec6630');R(15,10,1,1,'#ff8a28');R(13,14,3,1,'#5a2c22');
  R(5,19,11,17,'#e4e2e8');for(let y=20;y<36;y+=4)R(5,y,11,2,'#2c28a0');R(5,19,2,17,'#a19ea8');
  R(3,20,3,13,'#c4c2ca');for(let y=21;y<33;y+=4)R(3,y,3,2,'#221c84');R(3,33,3,3,'#f0ba90');
  R(5,36,5,17,'#453320');R(11,36,5,17,'#64492c');R(5,36,1,17,'#64492c');
  R(4,53,6,3,'#24100a');R(11,53,7,3,'#24100a');
});
const wilfsLog=(x,y)=>{R(x,y-30,8,10,'#2c28a0');R(x+1,y-29,6,2,'#f0f0e8');R(x+7,y-29,1,9,'#efdcae');R(x+5,y-24,4,3,'#f0ba90');line(x-9,y-34,x,y-25,'#c4c2ca',3);};

// Percy's face, wherever he is: the head from Quibble's shelf
function paintPercy(x,y){circ(x,y,5,'#85653c');R(x-5,y-6,11,3,'#18141f');R(x-6,y-4,2,6,'#18141f');R(x-3,y-2,2,1,'#fff290');R(x+2,y-2,2,1,'#fff290');R(x-1,y-1,2,3,'#a68450');R(x-3,y+3,6,mouthOpen('percy')?2:1,'#24100a');}

// The goat: shaggy, brown and white, with a great deal of horn. chewing moves its jaw.
function paintGoat(x,y,now,{chewing=false,combed=false}={}){
  shadow(x,y,18,0.35);const c=['#453320','#85653c','#c4a468','#dcc288'],jaw=chewing&&Math.floor(now/180)%2;
  for(const u of [-13,-8,6,11]){R(x+u,y-11,3,11,c[0]);R(x+u,y-2,3,2,'#0c0a14');}
  for(let u=-16;u<16;u++){const t=1-(u/17)**2,top=y-28-Math.round(3*t),end=y-10+(combed?0:Math.round(noise(u*3.1)*6));R(x+u,top,1,end-top,noise(u*7.7)<0.35?c[1]:noise(u*5.1)<0.5?c[2]:c[3]);R(x+u,top,1,2,'#efdcae');}
  R(x-22,y-38,9,14,c[2]);R(x-27,y-36,8,8,c[2]);R(x-27,y-36,8,2,c[3]);R(x-28,y-32+jaw,5,3,c[1]);R(x-27,y-33,1,1,'#0c0a14');   // the head, to the left
  R(x-20,y-35,2,2,'#ffe45c');R(x-20,y-34,2,1,'#0c0a14');R(x-23,y-28+jaw,3,6,'#efdcae');R(x-14,y-37,5,3,c[1]);
  line(x-19,y-38,x-15,y-46,'#807d88',2);line(x-15,y-46,x-9,y-46,'#a19ea8',2);line(x-9,y-45,x-7,y-41,'#807d88',2);
  R(x+15,y-31,4,3,c[3]);
  speaksAt('goat',x-20,y-52);
}
