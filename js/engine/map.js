"use strict";

/* ---------- maps: a room seen from above, where the hero keeps to the paths ----------
   A room with paths is a map: {paths:[[[x,y],[x,y],...],...]}, lines that meet where they share
   a point. He's drawn tiny, there are no verbs, and a click anywhere sends him to the nearest bit
   of path. Pointing at a place (a hotspot) names it on the sentence line; on a phone, where
   nothing is pointed at, the names are written by the places instead: a hotspot's label:[x,y] is
   where its name goes, the middle of it. */
let drawTiny=()=>{};   // how the hero looks from up there, at x,y: set by the game's map
const far=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
// The nearest point to p on the paths: {at:[x,y], ends: the two points it lies between}.
function ontoPath(paths,p){
  let best=null,near=Infinity;
  for(const line of paths)for(let i=1;i<line.length;i++){
    const a=line[i-1],b=line[i],dx=b[0]-a[0],dy=b[1]-a[1];
    const t=Math.max(0,Math.min(1,((p[0]-a[0])*dx+(p[1]-a[1])*dy)/(dx*dx+dy*dy))),at=[a[0]+dx*t,a[1]+dy*t];
    if(far(at,p)<near){near=far(at,p);best={at,ends:[a,b]};}
  }
  return best;
}
// The shortest way along the paths from one point to another: the points to walk through.
function routeAlong(paths,from,to){
  const a=ontoPath(paths,from),b=ontoPath(paths,to);
  if(String(a.ends)===String(b.ends))return [a.at,b.at];
  const best=new Map(),todo=a.ends.map(p=>({p,length:far(a.at,p),way:[a.at,p]}));   // point -> the shortest way there
  while(todo.length){
    const {p,length,way}=todo.pop(),key=String(p);
    if(best.has(key)&&best.get(key).length<=length)continue;
    best.set(key,{length,way});
    for(const line of paths)line.forEach((q,i)=>{if(String(q)===key)for(const n of [line[i-1],line[i+1]])if(n)todo.push({p:n,length:length+far(p,n),way:[...way,n]});});
  }
  const ways=b.ends.map(p=>best.get(String(p))).filter(Boolean).map((w,i)=>({...w,total:w.length+far(w.way.at(-1),b.at)}));
  return [...ways.sort((v,w)=>v.total-w.total)[0].way,b.at];
}

// The places' names, at the size of the speech's letters (and out of its way: not while he speaks); the one pointed at lights up.
function drawLabels(){
  const s=view.text,r=view.scale/s;
  for(const h of room().hotspots)if(h.label&&visible(h)){
    const w=Pixel.width(h.name),left=Math.max(3,Math.min(W*r-w-3,h.label[0]*r-w/2));
    Pixel.outlined(Screen.out,h.name,Math.round(left)*s,Math.round(h.label[1]*r)*s,s,over===h?'#fff290':'#e4e2e8');
  }
}
