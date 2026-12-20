"use strict";

/* ---------- low-resolution screen with a fixed palette ----------
   Everything is painted at 320x150, snapped to the nearest colour of a limited palette,
   then scaled up with hard pixel edges. Dithering is not applied across the frame: like
   a pixel artist, a scene asks for it only where it wants a smooth blend (see ditherGrad). */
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
  ].map(r=>r.split(' ').map(h=>[0,2,4].map(i=>parseInt(h.substr(i,2),16))));
  // every palette entry, and which ramp it sits on and how far up
  const PAL=[],RAMP=[],POS=[],RAMPS=ramps.map((r,k)=>r.map((c,p)=>{RAMP.push(k);POS.push(p);return PAL.push(c)-1;}));
  const COL=new Uint32Array(PAL.map(([r,g,b])=>(0xff000000|b<<16|g<<8|r)>>>0));

  // nearest palette entry for every colour, at 5 bits per channel
  const near=(r,g,b)=>{let best=0,bd=1e9;PAL.forEach(([pr,pg,pb],k)=>{const m=(r+pr)/2,d=(2+m/256)*(r-pr)**2+4*(g-pg)**2+(3-m/256)*(b-pb)**2;if(d<bd){bd=d;best=k;}});return best;};
  const idx=new Uint8Array(32768);
  for(let i=0;i<32768;i++)idx[i]=near((i>>10)*8+4,(i>>5&31)*8+4,(i&31)*8+4);
  const lut=new Uint32Array(32768).map((_,i)=>COL[idx[i]]);

  /* Each room's own palette: the shared one, graded for the room's mood. Dark colours lean
     towards the room's shadow hue and bright ones towards its highlight hue, the more so the
     darker or brighter they are, so every ramp shifts hue along its length (deep purple or blue
     shadows, warm highlights) as hand-made palettes do. Scenes, lighting and ramps all work on
     the shared palette; only the colours finally shown change. A room gives its grade as its
     mood: {shadow:[r,g,b], dark, light:[r,g,b], bright}. */
  // the palette's colours as graded for mood m, as [r,g,b]
  const graded=m=>PAL.map(([r,g,b])=>{
    if(!m)return [r,g,b];
    const L=(0.299*r+0.587*g+0.114*b)/255,s=m.dark*(1-L)*(1-L),h=m.bright*L*L,k=1-s-h;
    return [0,1,2].map(i=>Math.round([r,g,b][i]*k+m.shadow[i]*s+m.light[i]*h));
  });
  let shown=COL,mood=null;
  function grade(m){
    if(m===mood)return;mood=m;
    shown=!m?COL:new Uint32Array(graded(m).map(([R,G,B])=>(0xff000000|B<<16|G<<8|R)>>>0));
  }
  // the order in which the pixels of each 4x4 square give way in a dither
  const ORDER=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5];
  const SPREAD=ORDER.map(v=>Math.round(((v+0.5)/16-0.5)*30)); // a full palette step, for deliberate blends

  const low=document.createElement('canvas');low.width=W;low.height=H;
  const lc=crisp(low.getContext('2d',{willReadFrequently:true}));
  const out=cv.getContext('2d');
  const clamp=v=>v<0?0:v>255?255:v;

  /* Lighting, the palette way: a light doesn't blend a glow over the picture, it moves each
     colour some steps up its own ramp. The steps fade with distance,
     and only a narrow band where one step meets the next is dithered, like a hand-drawn pool of light.
     A light may also carry a tint, which warms or cools the fairly neutral colours it lights
     (stone, wood, skin); strongly coloured things just get brighter along their own ramp. */
  let lights=[];
  /* The lights are part of the scenery behind the hero, so they don't reach him, or he'd have their
     rings painted across him: what paint() draws here keeps its own colours, wherever it's still
     seen in the finished picture. */
  let unlitPixels=null;
  const alone=document.createElement('canvas');alone.width=W;alone.height=H;const ac=crisp(alone.getContext('2d',{willReadFrequently:true}));
  function unlit(paint){
    // painted on its own first, to know which pixels are its, even those the colour of what's behind;
    // paint() may draw mirrored, but the whole picture is cleared and put back as it stands
    const flat=f=>{lc.save();lc.setTransform(1,0,0,1,0,0);f();lc.restore();};
    const behind=lc.getImageData(0,0,W,H);flat(()=>lc.clearRect(0,0,W,H));paint();
    const own=lc.getImageData(0,0,W,H);ac.clearRect(0,0,W,H);ac.putImageData(own,0,0);
    lc.putImageData(behind,0,0);flat(()=>lc.drawImage(alone,0,0));
    const now=new Uint32Array(lc.getImageData(0,0,W,H).data.buffer),mine=new Uint32Array(own.data.buffer);
    unlitPixels??=new Uint32Array(W*H);
    for(let i=0;i<mine.length;i++)if(mine[i]>>>24)unlitPixels[i]=now[i];
  }
  const level=new Float32Array(W*H),tintOf=new Int16Array(W*H),best=new Float32Array(W*H);
  const tints=[],stepped=new Map();
  function light(x,y,r,steps,rgb){
    let t=-1;if(rgb){t=tints.indexOf(rgb);if(t<0)t=tints.push(rgb)-1;}
    lights.push([x,y,r,steps,t]);
  }
  // palette entry p moved k steps along its ramp, tinted
  const sat=([r,g,b])=>{const hi=Math.max(r,g,b);return hi?(hi-Math.min(r,g,b))/hi:0;};
  function step(p,k,t){
    const key=(p*64+k+32)*64+t+1;let v=stepped.get(key);
    if(v===undefined){
      const ramp=RAMPS[RAMP[p]];v=ramp[Math.max(0,Math.min(ramp.length-1,POS[p]+k))];
      if(t>=0&&k>0&&sat(PAL[v])<0.5){const f=Math.min(0.3,0.1*k),[r,g,b]=PAL[v],c=tints[t].split(',').map(Number);v=near(r+(c[0]-r)*f,g+(c[1]-g)*f,b+(c[2]-b)*f);}
      stepped.set(key,v);
    }
    return v;
  }
  function gatherLight(){
    level.fill(0);tintOf.fill(-1);best.fill(0);
    for(const [lx,ly,r,steps,t] of lights){
      for(let y=Math.max(0,Math.floor(ly-r));y<Math.min(H,Math.ceil(ly+r));y++)for(let x=Math.max(0,Math.floor(lx-r));x<Math.min(W,Math.ceil(lx+r));x++){
        const d=Math.hypot(x+0.5-lx,y+0.5-ly);if(d>=r)continue;
        const i=y*W+x,v=steps*(1-d/r);level[i]+=v;if(v>best[i]){best[i]=v;tintOf[i]=t;}
      }
    }
    lights=[];
  }

  // dim: how far the finished picture is faded to black, for the fade between rooms. It's applied
  // after the palette, so colours dim smoothly instead of hopping between palette entries.
  function present(dim){
    gatherLight();const own=unlitPixels;unlitPixels=null;
    const img=lc.getImageData(0,0,W,H),d=img.data,px=new Uint32Array(d.buffer);
    for(let y=0,i=0;y<H;y++)for(let x=0;x<W;x++,i++){
      const o=(y&3)*4+(x&3),j=i*4;
      let p=idx[d[j]>>3<<10|d[j+1]>>3<<5|d[j+2]>>3];
      const L=level[i];
      if(L&&!(own&&own[i]===px[i])){const n=Math.floor(L),f=Math.min(1,Math.max(0,(L-n-0.5)*4+0.5)),k=n+(f>(ORDER[o]+0.5)/16?1:0);if(k)p=step(p,k,tintOf[i]);}
      px[i]=shown[p];
    }
    lc.putImageData(img,0,0);
    out.imageSmoothingEnabled=false;out.drawImage(low,0,0,cv.width,cv.height);
    if(dim>0){out.fillStyle='rgba(0,0,0,'+dim+')';out.fillRect(0,0,cv.width,cv.height);}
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

  // A vertical blend from colour a to colour b, dithered between palette colours.
  // Rows are worked out once and kept, since the same blends are painted every frame.
  const hex=c=>[1,3,5].map(i=>parseInt(c.substr(i,2),16));
  const blends={};
  function ditherGrad(a,b,y0,y1){
    const key=a+b+y0+','+y1;let c=blends[key];
    if(!c){
      const h=y1-y0,A=hex(a),B=hex(b);
      c=blends[key]=document.createElement('canvas');c.width=W;c.height=h;
      const g=c.getContext('2d'),img=g.createImageData(W,h),px=new Uint32Array(img.data.buffer);
      for(let y=0,i=0;y<h;y++){
        const f=h>1?y/(h-1):0,col=A.map((v,k)=>v+(B[k]-v)*f);
        for(let x=0;x<W;x++,i++){
          const t=SPREAD[((y0+y)&3)*4+(x&3)];
          px[i]=lut[clamp(col[0]+t)>>3<<10|clamp(col[1]+t)>>3<<5|clamp(col[2]+t)>>3];
        }
      }
      g.putImageData(img,0,0);
    }
    lc.drawImage(c,0,y0);
  }

  return {ORDER,ctx:lc,out,present,ditherGrad,light,unlit,grade,ramps:RAMPS.map(r=>r.map(p=>PAL[p])),graded};
})();
ctx=Screen.ctx;
