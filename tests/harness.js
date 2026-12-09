// Test helpers, added to the page by tests/conftest.py. This is the one place that knows the
// engine's internals, so a refactor only has to update this file, not every test.
window.T=(()=>{
  const said=[];let answers=[];
  // No waiting: lines end at once, pauses take no time, and choices come from answer().
  wait=async()=>{};
  say=async(who,t)=>{if(t)said.push([who,t]);};
  choose=async list=>{
    if(T.anyChoice)return list.length-1; // the last option, which is how conversations end
    const want=answers.shift();
    if(want===undefined)throw new Error('Unexpected choice: '+JSON.stringify(list));
    // an answer is part of an option's text, or {not:[...]}: any option without those
    const i=want.not?list.findIndex(t=>!want.not.some(n=>t.includes(n))):list.findIndex(t=>t===want||t.includes(want));
    if(i<0)throw new Error('No choice like '+JSON.stringify(want)+' in '+JSON.stringify(list));
    return i;
  };
  const hotspot=name=>{
    const h=ROOMS[S.room].hot.find(h=>h.name===name&&(!h.show||h.show()));
    if(!h)throw new Error('No hotspot "'+name+'" in '+S.room+' now');
    return h;
  };
  return {
    said,
    newGame(){localStorage.clear();start(newState(),false);said.length=0;},
    answer(...a){answers.push(...a);},
    get state(){return JSON.parse(JSON.stringify(S));},
    get room(){return S.room;},
    // verb on a thing in the room, with an item for use and give: as if clicked, minus the walk
    async act(verb,name,item){await run(()=>perform(verb,hotspot(name),item||null));if(answers.length)throw new Error('Unused answers: '+answers);},
    // verb on an item in the pockets, or one item used on another
    async inv(verb,id,other){
      if(!has(id))throw new Error('Not carrying '+id);
      verb_(verb,id,other);await chain;
    },
    async talk(name,...picks){answers.push(...picks);await this.act('talk',name);},
    hotspots(){return ROOMS[S.room].hot.filter(h=>!h.show||h.show()).map(h=>h.name);},
    rooms:()=>Object.keys(ROOMS),
    exits:()=>Object.values(ROOMS).flatMap(r=>r.hot.filter(h=>h.exit).map(h=>h.name)),
    lines(){return said.splice(0);},
    anyChoice:false,
    // Draw one frame of the room at a frozen moment, with Fennimore at x,y, and return it as a PNG.
    frame(room,flags,x,y,line){
      S.room=room;Object.assign(S.f,flags||{});
      P.x=P.tx=x;P.y=P.ty=y;P.walking=false;P.face=1;fade=0;
      speech=line?{who:line[0],t:line[1],res(){},until:Infinity}:null;
      window.__now=123456;window.__frame(123456);
      return cv.toDataURL('image/png');
    },
    // Every verb on every thing in every room, and on every item carried, from the current state.
    // Each try starts again from that state. Returns what was tried and the lines it gave.
    async tryEverything(){
      const base=JSON.stringify(S),out=[];T.anyChoice=true;
      const tries=[];
      for(const room of Object.keys(ROOMS)){
        S=JSON.parse(base);S.room=room;
        for(const h of ROOMS[room].hot)if(!h.show||h.show())for(const [v] of VERBS){
          tries.push([room,v,h.name,null]);
          if(v==='use'||v==='give')for(const it of S.inv)tries.push([room,v,h.name,it]);
        }
      }
      for(const it of JSON.parse(base).inv)for(const [v] of VERBS){
        tries.push([null,v,it,null]);
        if(v==='use')for(const o of JSON.parse(base).inv)if(o!==it)tries.push([null,v,it,o]);
      }
      for(const [room,v,name,it] of tries){
        S=JSON.parse(base);ended=false;
        if(room){S.room=room;await T.act(v,name,it);}else{verb_(v,name,it);await chain;}
        out.push([room,v,name,it,said.splice(0)]);
      }
      T.anyChoice=false;S=JSON.parse(base);
      return out;
    },
  };
  function verb_(v,id,other){
    if(other){verb=v;item1=id;invClick(other);return;}
    verb=v;item1=null;invClick(id);
  }
})();
