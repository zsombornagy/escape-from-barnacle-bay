// Plays part two for its tests (tests/test_secret.py). A step says what is done, and where; the way there
// goes through the doors and paths that are open just then. No waiting, and every line is kept.
window.P=(()=>{
  const said=[],answers=[];let any=false;
  wait=async()=>{};speak=async(who,t)=>{if(t)said.push([who,t]);};save=()=>{};
  choose=async list=>{
    if(any)return Math.floor(P.random()*list.length);
    const want=answers.shift(),i=list.findIndex(t=>want&&t.includes(want));
    if(i<0)throw new Error(`no choice like ${want} in ${JSON.stringify(list)}`);return i;};
  const run=async f=>{let bad=null;await runScript(async()=>{try{await f();}catch(e){bad=e;}});if(bad)throw bad;};
  const doors=id=>ROOMS[id].hotspots.filter(h=>h.exit&&visible(h));
  async function go(to){
    if(state.room===to)return;
    const seen={[state.room]:[]},todo=[state.room];
    while(todo.length&&!seen[to]){const at=todo.shift();for(const h of doors(at))if(!seen[h.exit]){seen[h.exit]=[...seen[at],h];todo.push(h.exit);}}
    if(!seen[to])throw new Error(`no way from ${state.room} to ${to}`);
    for(const h of seen[to])await run(()=>perform('walk',h,null));
  }
  const find=name=>room().hotspots.find(h=>h.name===name&&visible(h));
  // Does the step, and says whether it could be done at all just now.
  async function step([where,verb,thing,item,...picks]){
    if(where==='item'){if(!has(thing)||!has(item))return false;answers.push(...picks);await run(()=>performOnItem(verb,thing,item));answers.length=0;return true;}
    if(item&&!has(item))return false;
    await go(where);const h=find(thing);if(!h)return false;
    answers.push(...picks);await run(()=>perform(verb,h,item||null));answers.length=0;return true;
  }
  let seed=1;
  return {said,go,step,
    random(){seed=(seed*1103515245+12345)%2147483648;return seed/2147483648;},
    async begin(s=1){seed=s;Math.random=P.random;localStorage.clear();start(newState(),false);await run(opening);return state.items.join();},
    get items(){return [...state.items];},get flags(){return Object.keys(state.flags).filter(k=>state.flags[k]);},get ended(){return ended;},get room(){return state.room;},
    // Tries n things at random, like somebody who has no idea: any verb, thing, item or answer. At most 30 answers each.
    async fumble(n){any=true;let asked=0;const pick=choose;choose=async l=>{if(++asked>30){return l.length-1;}return pick(l);};
      try{for(let i=0;i<n&&!ended;i++){asked=0;
        const hs=room().hotspots.filter(visible),v=VERBS[Math.floor(P.random()*VERBS.length)][0],h=hs[Math.floor(P.random()*hs.length)],it=state.items[Math.floor(P.random()*state.items.length)];
        const what=`${state.room}: ${v} ${h.name} ${it}`;
        try{
          if(P.random()<0.15&&state.items.length>1){const o=state.items[Math.floor(P.random()*state.items.length)];await run(()=>performOnItem(v==='give'||v==='walk'?'use':v,it,o!==it&&P.random()<0.7?o:null));}
          else if(room().paths||P.random()<0.12){const d=doors(state.room);if(d.length)await run(()=>perform('walk',d[Math.floor(P.random()*d.length)],null));}
          else await run(()=>perform(v,h,(v==='use'||v==='give')&&P.random()<0.8?it:null));
        }catch(e){throw new Error(what+': '+(e.stack||e));}
      }}finally{any=false;choose=pick;}},
  };
})();
