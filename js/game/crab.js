"use strict";

/* ---------- the crab: on the beach, and at the end, twice more ----------
   Its body stays low and its claws move by themselves: left and right are how far each is from its
   place, [across, up], and the wrists stretch to follow. step lifts it off the sand as it runs. */
function paintCrab(x,y,{step=0,left=[0,0],right=[0,0]}={}){
  shadow(x,y,9,0.3);
  drawSpritePart('crab',x,y,[0,6,19,7],0,-step);drawSpritePart('crab',x,y,[5,0,9,6],0,-step);
  for(const [sx,wrist,[dx,up]] of [[0,3,left],[14,15,right]]){
    drawSpritePart('crab',x,y,[sx,0,5,6],dx,-step-up);
    for(let i=0;i<up;i++)R(Math.round(x-9.5)+wrist+Math.round(dx*(i+1)/(up+1)),Math.round(y-13)+5-step-i,2,1,i%2?'#861a10':'#ae2818');
  }
}
// Running with something held over its head, p of the way there: which way its legs go just then.
const crabCarries=step=>({step,left:[2,2],right:[-2,2]});
