"use strict";

/* ---------- scenery brushes: textures painted from a few colours and a seed ---------- */
// a boulder or cobble: dark body, lit top-left
function rock(x,y,rx,ry,dark,mid,lit){
  oval(x,y,rx,ry,dark);oval(x-rx*0.15,y-ry*0.2,rx*0.75,ry*0.65,mid);oval(x-rx*0.35,y-ry*0.45,rx*0.35,ry*0.25,lit);
}
// leaded window glowing from inside, optionally arched
function lattice(x,y,w,h,arch,now,frame){
  const warm=Math.sin(now/260+x)>0.9?'#ffe45c':'#ffcc40';
  const shape=(grow,c)=>{ctx.fillStyle=c;ctx.beginPath();
    if(arch){ctx.moveTo(x-grow,y+h+grow);ctx.lineTo(x-grow,y+w/2);ctx.arc(x+w/2,y+w/2,w/2+grow,Math.PI,0);ctx.lineTo(x+w+grow,y+h+grow);}
    else ctx.rect(x-grow,y-grow,w+grow*2,h+grow*2);
    ctx.fill();};
  shape(2,frame||'#0c0a14');shape(0,warm);
  ctx.save();ctx.clip();
  R(x,y+h*0.6,w,h,'#ff8a28');
  for(let i=-h;i<w;i+=5){line(x+i,y,x+i+h,y+h,'#945224');line(x+i+h,y,x+i,y+h,'#945224');}
  ctx.restore();R(x+Math.floor(w/2),y,1,h,'#36190e');
}
function sparkle(x,y,now,k){
  const a=(Math.sin(now/500+k*7)+1)/2;
  R(x,y,1,1,'#ffffff');
  if(a>0.35){R(x-1,y,3,1,'#a0bcf4');R(x,y-1,1,3,'#a0bcf4');R(x,y,1,1,'#ffffff');}
  if(a>0.8){R(x-2,y,1,1,'#5a6ee0');R(x+2,y,1,1,'#5a6ee0');R(x,y-2,1,1,'#5a6ee0');R(x,y+2,1,1,'#5a6ee0');}
}
function nightSky(now,y1,cols){
  grad(cols[0],cols[1],0,y1,true);
  for(let i=0;i<110;i++){const x=Math.floor(noise(i)*W),y=Math.floor(noise(i+200)*noise(i+400)*y1);R(x,y,1,1,i%5?'#5a6ee0':'#c4c2ca');}
  for(let i=0;i<7;i++)sparkle(Math.floor(noise(i+31)*W),3+Math.floor(noise(i+77)*y1*0.55),now,i);
}
// Floorboards running away from the viewer, towards a vanishing point above x=vx. Each plank
// has its own tone (base, or alt for some), broken grain lines along it, a joint or two across
// just that plank, and the odd knot. gap is the crack between planks, hi the lit edge beside it.
function boards(y0,y1,base,gap,hi,vx,alt){
  alt=alt||base;
  const edge=(i,y)=>vx+i*(17+21*(y-y0)/(y1-y0));
  for(let i=-14;i<14;i++){
    const tone=noise(i*3.3+vx)>0.62?alt:base,grain=tone===alt?gap:alt;
    poly(tone,edge(i,y0),y0,edge(i+1,y0),y0,edge(i+1,y1),y1,edge(i,y1),y1);
    for(const f of [0.3,0.62])for(let y=y0+1;y<y1;){
      const run=3+Math.floor(noise(i*7+y+f*50)*7);
      if(noise(i*13+y*0.7+f*90)>0.35){const at=v=>edge(i,v)+(edge(i+1,v)-edge(i,v))*f,e=Math.min(y1-1,y+run);line(at(y),y,at(e),e,grain);}
      y+=run+2;
    }
    for(let j=0;j<2;j++)if(noise(i*5+j*19+vx)>0.45){ // a joint across this plank only
      const y=Math.round(y0+3+noise(i*11+j*7)*(y1-y0-6)),l=edge(i,y),r=edge(i+1,y);
      R(l+1,y,r-l-1,1,gap);R(l+1,y+1,r-l-1,1,hi);
    }
    if(noise(i*17+vx)>0.75){const y=Math.round(y0+4+noise(i*23)*(y1-y0-8)),x=(edge(i,y)+edge(i+1,y))/2;R(x-1,y,3,1,gap);R(x,y-1,1,1,hi);}
  }
  for(let i=-14;i<=14;i++){line(edge(i,y0),y0,edge(i,y1),y1,gap);line(edge(i,y0)+1,y0,edge(i,y1)+2,y1,hi);}
}

/* ---------- foliage ----------
   A clump is a mass of small overlapping leaves, not an ellipse: a dark body, then leaves
   placed from the top down so each row's shadowed underside peeks out below the next.
   Leaves facing the light (lx,ly points towards it) take lighter colours from cols (dark→light),
   dim darkens a whole clump (one lower down, in the canopy's shade);
   leaves near the rim poke past the body and give it a ragged, leafy outline. */
function leaf(x,y,c,under,shine){
  R(x-1,y,3,1,c);R(x-2,y+1,5,1,c);R(x-2,y+2,5,1,under);
  if(shine)R(x-1,y,1,1,shine);
}
function foliage(cx,cy,rx,ry,cols,seed,lx,ly,dim){
  lx=lx===undefined?-0.75:lx;ly=ly===undefined?-0.65:ly;
  oval(cx,cy+ry*0.1,rx*0.85,ry*0.8,cols[0]);
  const leaves=[],n=Math.round(rx*ry*0.3)+4,top=cols.length-1;
  for(let i=0;i<n;i++){
    const a=noise(seed+i*3)*Math.PI*2,d=Math.sqrt(noise(seed+i*3+1)),dx=Math.cos(a)*d,dy=Math.sin(a)*d;
    leaves.push([cx+dx*rx,cy+dy*ry,(dx*lx+dy*ly)*1.2+(noise(seed+i*3+2)-0.5)*0.5-(dim||0)]);
  }
  leaves.sort((a,b)=>a[1]-b[1]);
  for(const [x,y,lit] of leaves){
    const k=Math.max(1,Math.min(top,Math.round(1+(lit+0.8)/1.8*(top-1))));
    leaf(x,y,cols[k],cols[k-1],lit>0.55&&k<top?cols[k+1]:null);
  }
}


/* ---------- boulders ----------
   An irregular lump with a flat base, shaded in facets: the outline wobbles, the surface
   is split into a few flat planes each lit as a whole, and a coarse 2x2 grain breaks up
   the planes into clusters (never lone pixels). cols run dark→light; (lx,ly) points at the light. */
function boulder(cx,cy,rx,ry,cols,seed,lx,ly){
  lx=lx===undefined?-0.75:lx;ly=ly===undefined?-0.65:ly;
  const top=cols.length-1,base=cy+ry*0.55,facets=5+Math.floor(noise(seed)*3);
  const wob=a=>1+0.12*Math.sin(a*3+seed)+0.07*Math.sin(a*5+seed*2);
  for(let y=Math.floor(cy-ry*1.2);y<base;y++)for(let x=Math.floor(cx-rx*1.2);x<cx+rx*1.2;x++){
    const dx=(x+0.5-cx)/rx,dy=(y+0.5-cy)/ry,d=Math.hypot(dx,dy),a=Math.atan2(dy,dx);
    if(d>wob(a))continue;
    // the facet this pixel belongs to: its middle direction stands in for the surface normal
    const f=(Math.floor((a/Math.PI/2+0.5)*facets+noise(seed+3)*0.5)+0.5)/facets*Math.PI*2-Math.PI,
          rim=Math.min(1,d/wob(a)),nx=Math.cos(f)*rim,ny=Math.sin(f)*rim,nz=Math.sqrt(Math.max(0,1-rim*rim));
    const grain=(noise(seed+(x>>1)*7.1+(y>>1)*13.3)-0.5)*0.5;
    let s=(nx*lx+ny*ly)*1.0+nz*0.4+grain-(y>base-2?0.6:0);
    if(rim>0.8&&nx*lx+ny*ly<-0.2)s=-1; // a dark rim on the side away from the light
    R(x,y,1,1,cols[Math.max(0,Math.min(top,Math.round((s+0.4)/1.7*top)))]);
  }
}

/* ---------- masonry ----------
   Courses of rounded stones of uneven width in dark mortar, each lit along its top and
   left edges and shadowed along its bottom and right. cols run dark→light, cols[0] is mortar;
   size scales the stones (0.6 makes bricks). */
function stones(x0,y0,w,h,cols,seed,size){
  size=size||1;
  const top=cols.length-1;
  R(x0,y0,w,h,cols[0]);
  for(let row=0,y=y0;y<y0+h;row++){
    const ch=Math.max(3,Math.round((5+Math.floor(noise(seed+row*3.7)*3))*size));
    for(let x=x0-Math.floor(noise(seed+row)*8),i=0;x<x0+w;i++){
      const sw=Math.max(3,Math.round((6+Math.floor(noise(seed+row*17+i*5.3)*7))*size)),body=Math.max(2,top-2+Math.round(noise(seed+row*7+i*3.1)-0.3));
      const l=Math.max(x0,x+1),r=Math.min(x0+w,x+sw),b=Math.min(y0+h,y+ch);
      if(r-l>1&&b-y>2){
        R(l,y+1,r-l,b-y-1,cols[body]);                       // face
        R(l+1,y+1,r-l-2,1,cols[Math.min(top,body+1)]);        // lit top edge
        R(l,y+2,1,b-y-3,cols[Math.min(top,body+1)]);          // lit left edge
        R(l+1,b-1,r-l-1,1,cols[body-1]);R(r-1,y+2,1,b-y-3,cols[body-1]); // shadowed bottom and right
        if(r-l>4&&noise(seed+row*5+i)>0.4)R(l+2+Math.floor(noise(seed+i*9+row)*(r-l-4)),y+2+Math.floor(noise(seed+i+row*9)*(b-y-4)),2,1,cols[body-1]); // a pit
      }
      x+=sw;
    }
    y+=ch;
  }
}

/* ---------- plaster ----------
   Mottling: n small irregular patches of colour c (a few pixels each, never single pixels),
   for weathered plaster, packed earth or sand. */
function mottle(x,y,w,h,n,c,k){
  for(let i=0;i<n;i++){
    let px=Math.floor(x+noise(i*2+k)*w),py=Math.floor(y+noise(i*2+k+1)*h);
    const len=3+Math.floor(noise(i+k*3)*5);
    for(let j=0;j<len;j++){
      R(px,py,2,1,c);
      const d=noise(i*7+j+k);px+=d<0.4?1:d<0.6?-1:0;py+=d>0.75?1:0;
    }
  }
}
// a ragged patch where the plaster has fallen off and bricks show: a dark rim, bricks, a lit lip on top
function brickPatch(cx,cy,rx,ry,wall,lip,bricks,seed){
  const edge=g=>{ctx.beginPath();for(let i=0;i<14;i++){const a=i/14*Math.PI*2,k=0.7+noise(seed+i)*0.5+g;ctx.lineTo(cx+Math.cos(a)*rx*k,cy+Math.sin(a)*ry*k);}ctx.closePath();};
  edge(0.15);ctx.fillStyle=wall;ctx.fill();
  ctx.save();edge(0);ctx.clip();stones(cx-rx*1.3,cy-ry*1.3,rx*2.6,ry*2.6,bricks,seed,0.65);ctx.restore();
  for(let i=7;i<=14;i++){const a=i/14*Math.PI*2,k=0.7+noise(seed+(i%14))*0.5+0.15;R(cx+Math.cos(a)*rx*k,cy+Math.sin(a)*ry*k-1,2,1,lip);}
}

/* ---------- undergrowth ----------
   No two plants alike: each is built from its seed. cols run dark→light. */
// A fern: arching fronds that droop under their own weight, leaflets shrinking towards each tip.
// Side fronds are drawn first and darker, so the middle ones stand in front of them.
function fern(x,y,s,cols,seed){
  const n=5+Math.floor(noise(seed)*4),fronds=[];
  for(let f=0;f<n;f++){
    const a=-Math.PI/2+((f+0.5)/n-0.5)*2.6+(noise(seed+f)-0.5)*0.35;
    fronds.push([a,s*(0.65+noise(seed+f*3)*0.5)]);
  }
  fronds.sort((p,q)=>Math.abs(Math.cos(q[0]))-Math.abs(Math.cos(p[0])));
  for(const [a,L] of fronds){
    const back=Math.abs(Math.cos(a))>0.6,dark=cols[back?0:1],lit=cols[back?1:2],tip=cols[Math.min(cols.length-1,back?2:3)];
    const droop=L*0.55*Math.abs(Math.cos(a)),steps=Math.ceil(L);
    let px=x,py=y;
    for(let k=1;k<=steps;k++){
      const t=k/steps,nx=x+Math.cos(a)*L*t,ny=y+Math.sin(a)*L*t+droop*t*t;
      line(px,py,nx,ny,dark);
      if(k%2===0&&t<0.95){ // a pair of leaflets, angled towards the tip
        const dx=nx-px,dy=ny-py,d=Math.hypot(dx,dy)||1,ux=dx/d,uy=dy/d,ll=1+(1-t)*s*0.16;
        line(nx,ny,nx+(-uy+ux*0.6)*ll,ny+(ux+uy*0.6)*ll,lit);
        line(nx,ny,nx+(uy+ux*0.6)*ll,ny+(-ux+uy*0.6)*ll,dark);
      }
      px=nx;py=ny;
    }
    R(px,py,1,1,tip);
  }
}
// A toadstool standing on (x,y), size s from 0 (a button) to 3: a dome lit on the
// side facing the light (lit=1 right, -1 left), dark at the rim, gills under it, a few pale spots;
// the stem shaded on its far side, swelling at the foot. lean tips the cap a pixel to one side.
function mushroom(x,y,s,seed,lit,lean){
  const r=Math.round(s*0.8)+2,h=s+2,sh=s+3,top=y-sh-h,cx=x+(lean||0);
  R(x-r+1,y,2*r-1,1,'#04120a');                                                        // its shadow
  R(x-(s>2?1:0),y-sh,s>2?3:2,sh,'#efdcae');R(lit>0?x-(s>2?1:0):x+(s>2?1:1),y-sh,1,sh,'#c4a468');
  R(x-(s>2?2:1),y-1,s>2?5:4,1,'#dcc288');                                              // the bulb at its foot
  R(cx-r+1,top+h,2*r-1,1,'#64492c');                                                   // gills, in the cap's shadow
  for(let dy=0;dy<h;dy++){
    const half=Math.round(r*Math.sqrt(1-Math.pow((h-1-dy)/h,2))+0.2),y0=top+dy;
    R(cx-half,y0,2*half+1,1,dy===h-1?'#861a10':'#ae2818');
    if(dy<h-1){const lw=Math.max(1,Math.round(half*0.6));R(lit>0?cx+half-lw+1:cx-half,y0,lw,1,'#d24024');}
  }
  R(lit>0?cx+1:cx-1-(s>1?1:0),top,s>1?2:1,1,'#ec6630');                               // the highlight on the crown
  for(let i=0;i<1+s;i++){const sx=cx+Math.round((noise(seed+i)-0.5)*(2*r-3)),sy=top+1+Math.floor(noise(seed+i*7)*(h-1));
    R(sx,sy,1,1,noise(seed*3+i)>0.4?'#efdcae':'#ffffff');}
}
// A broadleaf plant: a few long pointed leaves, each lit on one side of its midrib.
function broadleaf(x,y,s,cols,seed){
  const n=3+Math.floor(noise(seed)*3);
  for(let f=0;f<n;f++){
    const a=-Math.PI/2+((f+0.5)/n-0.5)*2.2+(noise(seed+f*5)-0.5)*0.4,L=s*(0.7+noise(seed+f*2)*0.4),wd=L*0.22;
    const droop=L*0.4*Math.abs(Math.cos(a)),pt=t=>[x+Math.cos(a)*L*t,y+Math.sin(a)*L*t+droop*t*t];
    const side=sgn=>{const p=[];for(let k=0;k<=10;k++){const t=k/10,[cx,cy]=pt(t),w=Math.sin(Math.PI*Math.min(1,t*1.15))*wd*sgn;p.push(cx-Math.sin(a)*w,cy+Math.cos(a)*w);}return p;};
    const mid=[];for(let k=10;k>=0;k--)mid.push(...pt(k/10));
    poly(cols[1],...side(1),...mid);poly(cols[2],...side(-1),...mid);
    for(let k=1;k<10;k++){const [a0,b0]=pt((k-1)/10),[a1,b1]=pt(k/10);line(a0,b0,a1,b1,cols[0]);}
  }
}

/* ---------- shingle roof ----------
   A pitched roof seen from the eaves: rows of shingles from the ridge down, each row
   staggered against the one above and casting a thin shadow on it, the odd shingle a
   different tone or slipped; a ridge cap along the top; at the eaves the fascia board and
   the overhang's shadow on the wall. The ridge and eaves can sag in the middle, as old
   roofs do. Top edge from rl to rr at y top; eaves from el to er at y eave.
   cols run dark→light: shadow, joint, two shingle tones, lit edge, ridge. */
function roof(rl,rr,top,el,er,eave,sag,cols,seed){
  const [shade,joint,c0,c1,lit,cap]=cols,H=3,SW=7;
  const sagAt=x=>{const u=(x-el)/(er-el);return sag*4*u*(1-u);};
  for(let y=Math.floor(top);y<eave+Math.ceil(sag)+1;y++){
    for(let x=Math.floor(el);x<er;x++){
      const yt=top+sagAt(x),ye=eave+sagAt(x);if(y<yt||y>=ye)continue;
      const t=(y-yt)/(ye-yt),xl=rl+(el-rl)*t,xr=rr+(er-rr)*t;if(x<xl||x>=xr)continue;
      const d=y-yt,k=Math.floor(d/H),r=d-k*H,shift=(k%2)*2.5+noise(seed+k)*2,si=Math.floor((x+shift)/SW),key=seed+k*37+si;
      let c=noise(key)<0.8?c0:c1;
      if(noise(key*1.3)>0.97)c=joint;                                    // a dark gap where one has slipped
      if(r===H-1)c=shade;else if(Math.floor((x+1+shift)/SW)!==si)c=joint;else if(r===0)c=c1;
      if(x<xl+1||x>=xr-1)c=lit;                                          // the verge
      if(d<2)c=d<1?cap:shade;                                            // the ridge cap
      R(x,y,1,1,c);
    }
  }
  for(let x=Math.floor(el);x<er;x++){const ye=Math.floor(eave+sagAt(x));
    R(x,ye,1,2,joint);R(x,ye,1,1,shade);R(x,ye+2,1,2,'rgba(0,0,20,0.45)');}  // fascia, and the overhang's shadow
}

/* ---------- planking ----------
   Wall boards of uneven width, each lit along its leading edge with a dark seam on the other,
   a tone of its own, short connected grain streaks, the odd joint and knot.
   Upright boards for panelling, or across (across=true) as clapboard siding, where each
   board's lower edge casts a thin shadow on the one beneath. cols run dark→light. */
function planks(x0,y0,w,h,cols,seed,across){
  const top=cols.length-1,len=across?w:h,span=across?h:w;
  // draw in board space: u runs along a board, v across the boards
  const px=(u,v,lu,lv,c)=>across?R(x0+u,y0+v,lu,lv,c):R(x0+v,y0+u,lv,lu,c);
  for(let v=0,i=0;v<span;i++){
    const bw=across?4+Math.floor(noise(seed+i*3.1)*2):6+Math.floor(noise(seed+i*3.1)*4);
    const body=Math.max(1,Math.min(top-1,top-1-Math.round(noise(seed+i*7.7)*1.4))),bv=Math.min(bw,span-v);
    px(0,v,len,bv,cols[body]);
    px(0,v,len,1,cols[body+1]);                                  // lit edge
    px(0,v+bv-1,len,1,cols[Math.max(0,body-2)]);                  // seam (or shadow under the board above)
    for(let u=Math.floor(noise(seed+i)*9);u<len;){                // grain
      const run=4+Math.floor(noise(seed+i*13+u)*10);
      if(bv>3&&noise(seed+i*5+u*0.3)>0.45)px(u,v+1+Math.floor(noise(seed+u+i)*(bv-2)),run,1,cols[body-1]);
      u+=run+3+Math.floor(noise(seed+u*3+i)*8);
    }
    for(let u=Math.floor(noise(seed+i*11)*90);u<len;u+=70+Math.floor(noise(seed+u+i*17)*90)){ // joints
      px(u,v,1,bv,cols[Math.max(0,body-2)]);px(u+1,v,1,bv,cols[body+1]);
    }
    if(bv>4&&noise(seed+i*19)>0.7){const u=Math.floor(noise(seed+i*23)*(len-4));px(u,v+2,2,1,cols[Math.max(0,body-2)]);px(u,v+1,2,1,cols[body+1]);} // knot
    v+=bw;
  }
}

/* ---------- fog ----------
   Long soft wisps, thinning to nothing at the edges through a dither, so that what's behind shows
   between its pixels. */
const FOG_DITHER=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5];
// A smooth noise, 0 to 1, with bumps w wide and h high; it repeats after the picture's width.
function wisps(x,y,w,h,seed){
  const n=Math.round(W/w),u=x/W*n,v=y/h,i=Math.floor(u),j=Math.floor(v),s=t=>t*t*(3-2*t),a=s(u-i),b=s(v-j);
  const at=(p,q)=>noise(((p%n)+n)%n*57.3+q*131.9+seed),mix=(p,q,t)=>p+(q-p)*t;
  return mix(mix(at(i,j),at(i+1,j),a),mix(at(i,j+1),at(i+1,j+1),a),b);
}
// Paint fog once as layer key: thick(x,y) says how thick it is, 0 (none) to 1 (nothing shows through);
// cols run from its shaded underside to its lit top.
function paintFog(key,thick,cols,seed){
  still(key,()=>{
    for(let y=0;y<H;y++)for(let x=0;x<W;x++){
      const d=thick(x,y),t=(FOG_DITHER[(y&3)*4+(x&3)]+0.5)/16;if(d<=t)continue;
      const lit=(d-thick(x,y-3))*1.3+wisps(x,y,32,3,seed)*0.9+0.1+(t-0.5)*0.3;   // brighter where it thins out above
      R(x,y,1,1,cols[Math.max(0,Math.min(cols.length-1,Math.floor(lit*cols.length)))]);
    }
  });
}
// A row of billows, as layer key, standing on row foot and drifting with driftFog: rounded heads of
// all sizes up to h high, each lit on top and darker further down (cols run from lit to shaded), and
// a foot that thins out over the water.
function fogRow(key,foot,h,cols,seed){
  if(STILL[key])return;
  const heads=[];
  for(let x=0,i=seed;x<W;i++){const r=h*(0.7+noise(i*3.1)*1.5);heads.push([x+r*0.6,r,foot-h*(0.25+noise(i*5.3)*0.45)]);x+=r*(0.7+noise(i*7.7)*0.8);}
  still(key,()=>{
    for(let x=0;x<W;x++){
      const over=[];   // the heads over this column, and how high each one's edge is here
      for(const [cx,r,cy] of heads){const dx=Math.abs(((x-cx+W*1.5)%W)-W/2)/r;if(dx<1)over.push([cy-Math.sqrt(1-dx*dx)*r*0.42,cy]);}
      for(let y=foot-h*2;y<foot+4;y++){
        y=Math.round(y);let shade=9,top=foot-h*0.3+wisps(x,0,32,1,seed)*3;
        for(const [edge] of over){if(y>=edge)shade=Math.min(shade,(y-edge)/(h*0.8));top=Math.min(top,edge);}   // the head in front is the one whose edge is nearest above
        if(y<top)continue;
        const t=(FOG_DITHER[(y&3)*4+(x&3)]+0.5)/16,deep=(y-foot+h*0.5)/h;
        if(y-top<1.5&&wisps(x,y,10,2,seed+3)<0.45)continue;                  // a soft, broken edge
        if(y>foot-3&&(y-foot+3)/7+wisps(x,y,20,2,seed+7)*0.5>t+0.35)continue;   // the foot
        const k=Math.min(shade,1)*0.55+Math.max(0,deep)*0.6+(wisps(x,y,40,3,seed+1)-0.5)*0.35;
        R(x,y,1,1,cols[Math.max(0,Math.min(cols.length-1,Math.floor(k*cols.length+(t-0.5)*0.8)))]);
      }
    }
  });
}
// Draw that layer moved along by `by` pixels, round and round: it drifts without a seam.
function driftFog(key,by){
  const c=STILL[key],x=Math.round(((by%W)+W)%W);
  ctx.drawImage(c,x,0);ctx.drawImage(c,x-W,0);
}
