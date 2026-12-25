"use strict";

/* ---------- fishing off the quay: the rod, the line and what comes up on it ---------- */
let fish;   // the script for using the rod on the water
{
  const FLOAT=[186,141];   // where the float lands
  let hooked='';           // the item on the hook as it comes up
  // He keeps one of each. Then there's nothing left worth keeping, whatever comes up: these in turn, each with its line.
  const HAUL=['seaweed','tin','seaweed','fork','seaweed','bones','seaweed'];
  const HAUL_LINES=["More seaweed. Back it goes. One is plenty.","Another tin. Two more and I'd have a drum kit.",
    "Seaweed again. I'm almost sure this one waved.","Another fork. Somewhere down there is a very messy dinner party.",
    "Seaweed. It must be on special today.","More fish bones. Somebody down there is eating better than I am.",
    "Seaweed, seaweed, seaweed. The fish must be laughing themselves sick."];
  // Back over his shoulder, then out over the water; the line flies out, hangs there, and is pulled in.
  function drawRod(x,y,face){
    const cast=during('cast'),bite=during('bite'),reel=during('reel'),swing=cast===null?1:part(cast,0.25,0.5);
    const a=(-125+85*swing)*Math.PI/180+(bite===null?0:Math.abs(Math.sin(bite*14))*0.14)-(reel===null?0:0.25*reel);
    const tx=x+Math.cos(a)*30*face,ty=y+Math.sin(a)*30;
    line(x-Math.cos(a)*6*face,y-Math.sin(a)*6,tx,ty,'#603016');line(x,y-1,tx,ty-1,'#c8823c');R(x-1,y+1,2,2,'#a19ea8');
    if(hooked){   // coming up, then dangling from the rod
      const p=reel===null?1:reel,hx=FLOAT[0]+(tx-FLOAT[0])*p,hy=FLOAT[1]+(ty+16-FLOAT[1])*p;
      line(tx,ty,hx,hy,'#c4c2ca');
      for(const [bx,by,w,h,c] of ITEMS[hooked].icon)R(Math.round(hx)-7+bx,Math.round(hy)+by,w,h,c);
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
    await wait(2600);   // nothing yet... the float just bobs
  }
  async function reelIn(what){
    await animate('bite',650);
    Sound.sfx('splash');hooked=what;await animate('reel',800);
  }

  // Junk first: the boot is the third thing on the hook, and the other things he keeps are only good for jokes.
  fish=async()=>{
    const f=flags(),keep=async(id,t)=>{await reelIn(id);await say('fennimore',t);take(id);};
    await cast();
    if(!has('seaweed'))await keep('seaweed',"Seaweed. The harbour's idea of a salad. I'll keep it. I've cooked with worse.");
    else if(!has('fork'))await keep('fork',"A bent fork. The dockmaster was right: only junk. Still, a cook never leaves a fork behind.");
    else if(!f.boot){
      await Promise.all([animate('bite',1600),say('fennimore',"Something's biting! It's heavy! It's...")]);
      f.boot=true;await keep('boot',"...a boot. A soggy old left boot. Thrilling.");
    }
    else if(!has('tin'))await keep('tin',"A tin can. Empty. Even the junk down there has been eaten.");
    else if(!has('bones'))await keep('bones',"A fish! ...The bones of one, anyway. Somebody got here first.");
    else{const t=inTurn('fishing',HAUL_LINES);await reelIn(HAUL[HAUL_LINES.indexOf(t)]);await say('fennimore',t);}
    await unpose();
  };
}
