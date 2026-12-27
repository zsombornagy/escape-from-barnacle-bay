"use strict";

/* ---------- PLACEHOLDER: two empty rooms, to try out the chapters with; the story replaces them ---------- */
defineItem('keepsake',{name:'red block',icon:[[3,3,8,8,'#ae2818'],[3,3,8,1,'#ec6630']]});
defineItem('leftover',{name:'blue block',icon:[[3,3,8,8,'#2c28a0'],[3,3,8,1,'#5a6ee0']]});
{
  const bare=(wall,floor)=>({mood:{shadow:[20,20,60],dark:0.3,light:[255,230,190],bright:0.1},floor:[112,145],entrances:{default:[40,128]},atmosphere(){},
    draw(){R(0,0,W,108,wall);R(0,108,W,H-108,floor);R(260,50,34,60,'#24100a');R(262,52,30,58,'#603016');}});
  const door=(leave)=>({name:'door',box:[260,50,34,60],stand:[276,118],open:leave});
  const block=(id,x)=>({name:ITEMS[id].name,main:'pick',box:[x,112,12,12],stand:[x+6,130],when:()=>!flags()[id],pick:()=>{flags()[id]=true;take(id);}});
  defineRoom('placeholder1',{...bare('#221c84','#4a2412'),hotspots:[block('keepsake',100),block('leftover',150),door(()=>has('keepsake')?nextChapter():null)]});
  defineRoom('placeholder2',{...bare('#1f6028','#64492c'),hotspots:[door(()=>finish())]});
  defineChapter({card:'PLACEHOLDER ONE',room:'placeholder1',at:[40,128],keeps:['keepsake']});
  defineChapter({card:'PLACEHOLDER TWO',room:'placeholder2',at:[40,128]});
}
