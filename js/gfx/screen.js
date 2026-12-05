"use strict";

/* ---------- low-resolution screen with a fixed palette and ordered dithering ----------
   Everything is painted at 320x150, snapped to a limited palette (dithering the
   in-between shades, as VGA artwork did), then scaled up with hard pixel edges. */
const Screen=(()=>{
  const ramps=[
    '000000 0c0a14 18141f 26222e 36323e 4a4652 63606c 807d88 a19ea8 c4c2ca e4e2e8 ffffff',
    '05041c 0a0834 100e4e 181468 221c84 2c28a0 3838bc 4650d0 5a6ee0 7894ec a0bcf4 cce0fc',
    '1c0e44 2e1660 46207a 642a8c 8a3a98 b050a4 d474bc eca0d8',
    '04141c 08283a 0c405a 12607c 1c849c 34aab4 6cccca b0ece4',
    '04120a 082010 0e3216 15481e 1f6028 2e7c32 489a3c 70b848 a4d458 d4ec84',
    '140806 24100a 36190e 4a2412 603016 7a401c 945224 ae682e c8823c dc9e50 ecbc70 f6da9c',
    '2a1e12 453320 64492c 85653c a68450 c4a468 dcc288 efdcae',
    '3c0806 5e100a 861a10 ae2818 d24024 ec6630',
    'ff8a28 ffac30 ffcc40 ffe45c fff290 fffbd0',
    '5a2c22 7c4030 a05a40 c47a54 de9a70 f0ba90 fcd8b4',
    '2a2018 3c3024 524436 6c5c4a 887664',
  ].join(' ').split(' ').map(h=>[0,2,4].map(i=>parseInt(h.substr(i,2),16)));

  // nearest palette entry for every colour, at 5 bits per channel
  const lut=new Uint32Array(32768);
  for(let i=0;i<32768;i++){
    const r=(i>>10)*8+4,g=(i>>5&31)*8+4,b=(i&31)*8+4;let best=0,bd=1e9;
    for(const [pr,pg,pb] of ramps){const m=(r+pr)/2,d=(2+m/256)*(r-pr)**2+4*(g-pg)**2+(3-m/256)*(b-pb)**2;if(d<bd){bd=d;best=0xff000000|pb<<16|pg<<8|pr;}}
    lut[i]=best>>>0;
  }
  const BAYER=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5].map(v=>Math.round((v/16-0.47)*14));

  const low=document.createElement('canvas');low.width=W;low.height=H;
  const lc=low.getContext('2d',{willReadFrequently:true});
  const out=cv.getContext('2d');
  const clamp=v=>v<0?0:v>255?255:v;

  function present(){
    const img=lc.getImageData(0,0,W,H),d=img.data,px=new Uint32Array(d.buffer);
    for(let y=0,i=0;y<H;y++)for(let x=0;x<W;x++,i++){
      const t=BAYER[(y&3)*4+(x&3)],j=i*4;
      px[i]=lut[clamp(d[j]+t)>>3<<10|clamp(d[j+1]+t)>>3<<5|clamp(d[j+2]+t)>>3];
    }
    lc.putImageData(img,0,0);
    out.imageSmoothingEnabled=false;out.drawImage(low,0,0,cv.width,cv.height);
  }

  // crosshair pointers, brighter over something you can interact with
  function crosshair(colour){
    const c=document.createElement('canvas');c.width=c.height=30;const g=c.getContext('2d');
    for(const [col,grow] of [['#000',2],[colour,0]]){
      g.fillStyle=col;
      for(const [x,y,w,h] of [[14,0,2,10],[14,20,2,10],[0,14,10,2],[20,14,10,2],[14,14,2,2]])g.fillRect(x-grow/2,y-grow/2,w+grow,h+grow);
    }
    return 'url('+c.toDataURL()+') 15 15, crosshair';
  }
  cv.style.setProperty('--cursor',crosshair('#c4c2ca'));
  cv.style.setProperty('--cursor-hot',crosshair('#fff290'));

  return {ctx:lc,out,present};
})();
ctx=Screen.ctx;
