"use strict";

/* ---------- fishing off the quay: the rod, the line and what comes up on it ---------- */
let fish;   // the script for using the rod on the water
{
  const FLOAT=[186,141];   // where the float lands
  let hooked='';           // what is on the hook as it comes up: an item, or one of the CATCHES
  const CATCHES={
    seaweed:[[6,0,2,13,'#2e7c32'],[3,3,2,9,'#1f6028'],[9,2,2,10,'#1f6028'],[4,1,6,2,'#489a3c'],[2,10,2,4,'#489a3c'],[11,9,1,5,'#2e7c32'],[7,11,2,3,'#70b848']],
    fork:[[4,0,1,5,'#c4c2ca'],[6,0,1,5,'#c4c2ca'],[8,0,1,5,'#a19ea8'],[4,5,5,1,'#c4c2ca'],[6,6,1,4,'#a19ea8'],[7,9,1,4,'#807d88'],[8,12,2,1,'#807d88']],
  };
  // Back over his shoulder, then out over the water; the line flies out, hangs there, and is pulled in.
  function drawRod(x,y,face){
    const cast=during('cast'),bite=during('bite'),reel=during('reel'),swing=cast===null?1:part(cast,0.25,0.5);
    const a=(-125+85*swing)*Math.PI/180+(bite===null?0:Math.abs(Math.sin(bite*14))*0.14)-(reel===null?0:0.25*reel);
    const tx=x+Math.cos(a)*30*face,ty=y+Math.sin(a)*30;
    line(x-Math.cos(a)*6*face,y-Math.sin(a)*6,tx,ty,'#603016');line(x,y-1,tx,ty-1,'#c8823c');R(x-1,y+1,2,2,'#a19ea8');
    if(hooked){   // coming up, then dangling from the rod
      const p=reel===null?1:reel,hx=FLOAT[0]+(tx-FLOAT[0])*p,hy=FLOAT[1]+(ty+16-FLOAT[1])*p;
      line(tx,ty,hx,hy,'#c4c2ca');
      for(const [bx,by,w,h,c] of CATCHES[hooked]||ITEMS[hooked].icon)R(Math.round(hx)-7+bx,Math.round(hy)+by,w,h,c);
      drip(hx,hy+14);
      return;
    }
    const out=cast===null?1:part(cast,0.5,1);
    if(!out)return;
    const now=performance.now(),tug=bite===null?0:Math.max(0,Math.sin(bite*14))*4;
    const fx=tx+(FLOAT[0]-tx)*out,fy=ty+(FLOAT[1]-ty)*out-18*out*(1-out)+(out===1?Math.sin(now/300)*0.8+tug:0);
    const slack=bite===null?4:0,at=t=>[tx+(fx-tx)*t+slack*Math.sin(Math.PI*t),ty+(fy-ty)*t];
    for(let i=0;i<8;i++)line(...at(i/8),...at((i+1)/8),'#a19ea8');
    R(fx-1,fy-2,2,2,'#d24024');R(fx-1,fy,2,1,'#ffffff');
    if(out===1){const w=bite===null?3+Math.floor(now/400)%2:5+Math.floor(now/90)%3;R(fx-w,fy+2,w*2,1,'#5a6ee0');}   // ripples
  }
  // Water running off it: each drop swells, falls faster and faster, and leaves a ring where it lands.
  function drip(x,y){
    const now=performance.now(),sea=FLOAT[1]+1;
    for(let i=0;i<5;i++){
      const beat=now/(1000+i*130)+i*0.37,t=beat%1,at=Math.round(x-4+noise(i*7+Math.floor(beat)*3)*8);   // from another spot each time
      if(t<0.25)R(at,y-1,1,1,'#6cccca');
      else if(t<0.75){const u=(t-0.25)/0.5,fy=y+(sea-y)*u*u;if(y<sea)R(at,fy,1,u>0.4?2:1,u>0.4?'#b0ece4':'#6cccca');}
      else{const r=1+Math.floor((t-0.75)*16);R(at-r,sea,2,1,'#5a6ee0');R(at+r-1,sea,2,1,'#5a6ee0');}
    }
  }
  async function cast(){
    hooked='';hero.holding=drawRod;
    wait(150).then(()=>Sound.sfx('cast'));   // the swish peaks as the rod comes over
    await Promise.all([animate('cast',900),pose('reach')]);
    Sound.sfx('plop');
  }
  async function reelIn(what){
    await animate('bite',650);
    Sound.sfx('splash');hooked=what;await animate('reel',800);
  }

  // Junk first: the boot is the third thing on the hook. Once it's out there's only seaweed.
  fish=async()=>{
    const f=flags();
    await cast();
    if(f.boot){await wait(2600);await reelIn('seaweed');await say('fennimore',"More seaweed. I think the harbour's run out of junk.");return unpose();}
    await wait(2600);   // nothing yet... the float just bobs
    if(!f.seaweed){await reelIn('seaweed');f.seaweed=true;await say('fennimore',"Seaweed. The harbour's idea of a salad. There must be something better down there.");}
    else if(!f.fork){await reelIn('fork');f.fork=true;await say('fennimore',"A bent fork. Pruitt was right: only junk. One more try.");}
    else{
      await Promise.all([animate('bite',1600),say('fennimore',"Something's biting! It's heavy! It's...")]);
      await reelIn('boot');f.boot=true;await say('fennimore',"...a boot. A soggy old left boot. Thrilling.");take('boot');
    }
    await unpose();
  };
}
