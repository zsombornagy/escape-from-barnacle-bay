"use strict";

/* ---------- maps: a room seen from above, where the hero keeps to the paths ----------
   A room with paths is a map: {paths:[[[x,y],[x,y],...],...]}, lines that meet where they share
   a point. He's drawn tiny, there are no verbs, and a click anywhere sends him to the nearest bit
   of path. The places (its hotspots) are known by how they look: pointing at one names it on the
   sentence line. */
let drawTiny=()=>{};   // how the hero looks from up there, at x,y: set by the game's map
// The nearest point to p on the paths: {at:[x,y], ends: the two points it lies between}.
function ontoPath(paths,p){
  let best=null,near=Infinity;
  for(const line of paths)for(let i=1;i<line.length;i++){
    const a=line[i-1],b=line[i],dx=b[0]-a[0],dy=b[1]-a[1];
    const t=clamp(((p[0]-a[0])*dx+(p[1]-a[1])*dy)/(dx*dx+dy*dy),0,1),at=[a[0]+dx*t,a[1]+dy*t];
    if(far(at,p)<near){near=far(at,p);best={at,ends:[a,b]};}
  }
  return best;
}
// The shortest way along the paths from one point to another: the points to walk through.
function routeAlong(paths,from,to){
  const a=ontoPath(paths,from),b=ontoPath(paths,to),same=(p,q)=>String(p)===String(q);
  const onwards=p=>[
    ...paths.flatMap(line=>line.flatMap((q,i)=>same(p,q)?[line[i-1],line[i+1]].filter(Boolean):[])),
    ...(same(p,a.at)?a.ends:[]),
    ...(b.ends.some(q=>same(p,q))||same(p,a.at)&&same(a.ends,b.ends)?[b.at]:[]),
  ];
  return [a.at,...shortestWay(a.at,b.at,onwards)];
}
