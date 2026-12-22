"use strict";

/* ---------- walking: finding the way, and going it ----------
   A walk is a list of points. On a map they lie along its paths (js/engine/map.js), and in any other
   room they lead round what stands on the floor (js/engine/floor.js). */
const far=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
// The shortest way from start to goal, as the points to walk through after start. onwards(p) gives
// the points that can be walked to straight from p.
function shortestWay(start,goal,onwards){
  const todo=[{p:start,length:0,way:[]}],done=new Set();
  while(todo.length){
    todo.sort((a,b)=>b.length-a.length);
    const {p,length,way}=todo.pop(),key=String(p);   // the nearest one not looked at yet
    if(way.length&&key===String(goal))return way;
    if(done.has(key))continue;
    done.add(key);
    for(const q of onwards(p))todo.push({p:q,length:length+far(p,q),way:[...way,q]});
  }
  return [goal];
}

// Send the hero to x,y, or as near it as he can get; arrive() runs when he's there.
function walkTo(x,y,arrive){
  const r=room(),from=[hero.x,hero.y];
  hero.route=r.paths?routeAlong(r.paths,from,[x,y]):routeRound(from,[x,y]);
  [hero.tx,hero.ty]=hero.route.shift();hero.arrive=arrive||null;hero.walking=true;
}
// Walk him on by step pixels, along his route.
function moveHero(step){
  const dx=hero.tx-hero.x,dy=hero.ty-hero.y,d=Math.hypot(dx,dy);
  if(d>step){
    hero.x+=dx/d*step;hero.y+=dy/d*step;hero.walked+=step;
    if(Math.abs(dx)>0.3)hero.face=dx>0?1:-1;
    return;
  }
  hero.x=hero.tx;hero.y=hero.ty;
  if(hero.route.length){[hero.tx,hero.ty]=hero.route.shift();return;}
  hero.walking=false;const arrived=hero.arrive;hero.arrive=null;if(arrived)arrived();
}
