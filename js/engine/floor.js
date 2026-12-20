"use strict";

/* ---------- walking round things ----------
   What stands on a room's floor is listed in its solid: [{box:[x,y,w,h], when()}], the patch of
   ground each takes up, as wide as the thing is at its widest, so that he never goes from behind it
   to in front of it while he overlaps it; while when(), if given, returns true. The hero keeps
   his feet off those patches, and walks round them by the shortest way. */
const FEET=[7,2];   // how far his feet reach to the sides, and up and down, of the point he's at
// The patches the point he's at has to keep out of, as [left,top,right,bottom]; their edges are free.
const solids=()=>(room().solid||[]).filter(visible).map(({box:[x,y,w,h]})=>[x-FEET[0],y-FEET[1],x+w+FEET[0],y+h+FEET[1]]);
const within=([x,y],[l,t,r,b])=>x>l&&x<r&&y>t&&y<b;
const onFloor=([x,y])=>x>=4&&x<=W-4&&y>=room().floor[0]&&y<=room().floor[1];
const free=(p,all)=>onFloor(p)&&!all.some(s=>within(p,s));

// Whether the straight line from p to q goes through a patch: the stretch of it, from 0 to 1, that
// is between its left and right sides and between its top and bottom.
function crosses([px,py],[qx,qy],[l,t,r,b]){
  let from=0,to=1;
  for(const [at,d,low,high] of [[px,qx-px,l,r],[py,qy-py,t,b]]){
    if(!d){if(at<=low||at>=high)return false;continue;}
    const u=(low-at)/d,v=(high-at)/d;from=Math.max(from,Math.min(u,v));to=Math.min(to,Math.max(u,v));
  }
  return to-from>1e-9;
}
// The nearest place to p where he can be: p itself, or at the edge of what's there.
function nearestFree(p,all){
  p=[Math.max(4,Math.min(W-4,p[0])),Math.max(room().floor[0],Math.min(room().floor[1],p[1]))];
  if(free(p,all))return p;
  const edges=all.flatMap(([l,t,r,b])=>[[l,p[1]],[r,p[1]],[p[0],t],[p[0],b],[l,t],[r,t],[l,b],[r,b]]).filter(q=>free(q,all));
  return edges.sort((a,b)=>far(a,p)-far(b,p))[0]||p;
}
// The way from one point to another, or as near it as he can be: the points to walk through. The
// shortest way round things always bends at their corners.
function routeRound(from,to){
  const all=solids(),start=nearestFree(from,all),goal=nearestFree(to,all);   // he may be where something is now
  const corners=all.flatMap(([l,t,r,b])=>[[l,t],[r,t],[l,b],[r,b]]).filter(p=>free(p,all));
  const todo=[{p:start,length:0,way:far(start,from)>0.5?[start]:[]}],left=new Set([...corners,goal]);
  while(todo.length){
    todo.sort((a,b)=>b.length-a.length);
    const {p,length,way}=todo.pop();
    if(p===goal)return way;
    if(p!==start&&!left.delete(p))continue;
    for(const q of left)if(!all.some(s=>crosses(p,q,s)))todo.push({p:q,length:length+far(p,q),way:[...way,q]});
  }
  return [goal];
}
