// Play the whole game: every action in every reachable state, with each conversation explored
// choice by choice (four deep). Run in the game's page, it returns
//   {lines: [[speaker, line], ...] every line the game can say,
//    states: how many different states it reached, runs: how many scripts it ran,
//    silent: ["room: hotspot verb", ...] actions that say nothing and change nothing,
//    stuck: states from which the boat can no longer leave, stuckExamples: a few of them}
// and throws if any action fails, naming the room, the action and the state.
// Used by tools/voice.py (the lines to voice) and the tests (tests/test_explore.py).
//
// A state is the room, the items carried and the flags set. Thousands of states are reachable,
// but what an action does depends only on the room and on the few flags and items it looks at:
// so each run records what it read and what it changed, and in a later state where those are
// the same, the action isn't run again but its outcome reused. Each different behaviour runs
// once, not once per state, which is what makes this take seconds rather than minutes.
async()=>{
  const lines=new Set(), add=(w,t)=>{if(t)lines.add(JSON.stringify([w,t]));};
  // Lines picked at random or in turn from a list count as the whole list.
  let pool=[],prefix=[],pos=0,spoke=false; const STOP={};
  Math.random=()=>0.5; window.setTimeout=f=>{queueMicrotask(f)}; save=()=>{};
  oneOf=a=>{pool=a;return a[0];};
  inTurn=(k,a)=>{pool=a;return a[0];};
  greet=async(w,k,a)=>{spoke=true;a.forEach(t=>add(w,t));};
  speak=async(w,t)=>{spoke=true;if(pool.includes(t))pool.forEach(x=>add(w,x));pool=[];add(w,t);};
  choose=async list=>{if(pos<prefix.length)return prefix[pos++];throw {stop:STOP,n:list.length};};
  Object.values(CAST).forEach(c=>(c.again||[]).forEach(t=>add(c.id,t)));   // only on asking again, in a later conversation
  LAME.forEach(t=>add(GAME.hero,t));

  // Flags left out of a state: those that only time a picture (boatT), or change wording that's
  // reached another way too (heardImpound: Pruitt giving the key does the same).
  const IGNORE=['boatT','heardImpound'];
  const key=s=>JSON.stringify([s.room,[...s.items].sort(),Object.keys(s.flags).filter(k=>s.flags[k]&&!IGNORE.includes(k)).sort()]);

  // While an action runs, the state's flags and items note what it reads (before writing) and writes.
  // Of the items it's noted which ones were asked for with has(); itemsChanged only draws them all.
  let seen=null;   // {flags: {name: value read}, items: {id: whether he had it}, writes: Set, whole: read them all}
  itemsChanged=()=>{};
  const pockets=t=>new Proxy(t,{get(t,k){
    if(k==='push'||k==='filter')return t[k].bind(t);   // take() and drop(): what they do shows afterwards
    if(!seen)return t[k];
    if(k==='includes')return id=>{const had=t.includes(id);if(!(id in seen.items))seen.items[id]=seen.before.includes(id);return had;};
    seen.whole=true;return t[k];}});
  const watched=s=>{let items=pockets(s.items);return {...s,
    flags:new Proxy(s.flags,{
      get(t,k){if(seen&&typeof k==='string'&&!seen.writes.has(k)&&!(k in seen.flags))seen.flags[k]=t[k];return t[k];},
      has(t,k){if(seen&&!seen.writes.has(k)&&!(k in seen.flags))seen.flags[k]=t[k];return k in t;},
      set(t,k,v){if(seen)seen.writes.add(k);t[k]=v;return true;},
      deleteProperty(t,k){if(seen)seen.writes.add(k);delete t[k];return true;},
      ownKeys(t){if(seen)seen.whole=true;return Reflect.ownKeys(t);}}),
    get items(){return items;},set items(list){items=pockets(list);}};};
  const memo=new Map();   // room|action|choices -> outcomes, each with what it read
  const fits=(o,s)=>!o.whole&&Object.keys(o.items).every(id=>s.items.includes(id)===o.items[id])&&Object.keys(o.flags).every(k=>s.flags[k]===o.flags[k]);

  start(newState(),true); await scripts;
  const states=[JSON.parse(JSON.stringify(newState()))], known=new Map([[key(states[0]),0]]);
  const next=[new Set()], silent=new Set();   // where each state leads; actions that do nothing
  let runs=0;
  for(let i=0;i<states.length;i++){
    const base=states[i]; if(base.flags.launched)continue;   // the boat has left: the end
    const baseJSON=JSON.stringify(base);
    state=JSON.parse(baseJSON);
    const acts=[];   // [name, script]
    room().hotspots.forEach((h,n)=>{if(!visible(h))return;
      for(const [v] of VERBS){acts.push([`${n}:${h.name} ${v}`,()=>perform(v,h,null)]);
        if(v==='use'||v==='give')state.items.forEach(it=>acts.push([`${n}:${h.name} ${v} ${it}`,()=>perform(v,h,it)]));}});
    for(const id of state.items){
      for(const v of ['look','pick','open','push','close','talk','use'])acts.push([`${id} ${v}`,()=>performOnItem(v,id)]);
      for(const o of state.items)if(o!==id)acts.push([`${id} use ${o}`,()=>performOnItem('use',id,o)],[`${id} give ${o}`,()=>performOnItem('give',id,o)]);
    }
    for(const [name,act] of acts){
      const queue=[[]];
      while(queue.length){
        prefix=queue.pop();
        const mk=base.room+'|'+name+'|'+prefix,past=memo.get(mk)||[];
        let o=past.find(o=>fits(o,base));
        if(!o){
          runs++;pos=0;ended=false;pool=[];spoke=false;
          const raw=JSON.parse(baseJSON);state=watched(raw);
          seen={flags:{},items:{},before:base.items,writes:new Set(),whole:false};
          let stop=0;
          try{await act();}
          catch(e){if(e.stop!==STOP){seen=null;throw new Error(`${base.room}: ${name} [${prefix}] in ${key(base)}: ${e.stack||e}`);}stop=e.n;}
          const reads=seen;seen=null;
          const got=[...state.items].filter(id=>!base.items.includes(id)),lost=base.items.filter(id=>!state.items.includes(id));
          o={flags:reads.flags,items:reads.items,got,lost,whole:reads.whole,stop,room:state.room,silent:!spoke&&!stop,
             writes:Object.fromEntries([...reads.writes].map(k=>[k,raw.flags[k]]))};
          o.same=o.room===base.room&&!Object.keys(o.writes).length&&!got.length&&!lost.length;
          past.push(o);memo.set(mk,past);
        }
        if(o.stop&&prefix.length<4)for(let c=0;c<o.stop;c++)queue.push([...prefix,c]);
        if(o.same){if(o.silent&&!/ walk$/.test(name))silent.add(`${base.room}: ${name.replace(/^\d+:/,'')}`);continue;}
        const after={...base,room:o.room,flags:{...base.flags},items:[...base.items.filter(id=>!o.lost.includes(id)),...o.got]};
        for(const k in o.writes){if(o.writes[k]===undefined)delete after.flags[k];else after.flags[k]=o.writes[k];}
        const k=key(after);if(!known.has(k)){known.set(k,states.length);states.push(after);next.push(new Set());}
        next[i].add(known.get(k));
      }
    }
  }
  // dead ends: states from which no way leads to the boat leaving
  const back=states.map(()=>[]);next.forEach((n,i)=>n.forEach(j=>back[j].push(i)));
  const done=new Set(states.flatMap((s,i)=>s.flags.launched?[i]:[])),todo=[...done];
  while(todo.length)for(const j of back[todo.pop()])if(!done.has(j)){done.add(j);todo.push(j);}
  const stuck=states.filter((s,i)=>!done.has(i));
  return {lines:[...lines].map(l=>JSON.parse(l)),states:states.length,runs,silent:[...silent].sort(),
          stuck:stuck.length,stuckExamples:stuck.slice(0,5).map(key)};
}
