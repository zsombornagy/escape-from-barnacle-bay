"use strict";

/* ---------- engine ---------- */
let chain=Promise.resolve();
function run(fn){chain=chain.then(async()=>{busy=true;updUI();try{await fn();}catch(e){console.error(e);}busy=false;save();updUI();});return chain;}
function walkTo(x,y,cb){
  const r=ROOMS[S.room];y=Math.max(r.floor[0],Math.min(r.floor[1],y));x=Math.max(4,Math.min(316,x));
  P.tx=x;P.ty=y;P.arrive=cb||null;P.walking=true;
}
async function go(room){
  if(ROOMS[room]!==ROOMS[S.room])Sound.sfx('door');
  const from=S.room;S.room=room;const e=ENTRY[room][from]||ENTRY[room].def;
  P.x=P.tx=e[0];P.y=P.ty=e[1];P.walking=false;
  P.face=e[2]||(e[0]<W/2?1:-1); // into the room, unless the entrance says otherwise
  P.arrive=null;fade=1;hover='';save();
  if(ROOMS[room].onEnter){await wait(250);await ROOMS[room].onEnter();}
}
function hotAt(x,y){const hs=ROOMS[S.room].hot;for(let i=hs.length-1;i>=0;i--){const h=hs[i];if(h.show&&!h.show())continue;const [a,b,c,d]=h.r;if(x>=a&&x<a+c&&y>=b&&y<b+d)return h;}return null;}
async function perform(v,h,it){
  if(h.exit&&(v==='walk'||v==='open'||v==='use')&&!it)return go(h.exit);
  if(v==='walk')return;
  if(v==='use'&&it){const f=h.use&&h.use[it];if(!f)return say('fennimore',rnd(NO_USE));return typeof f==='string'?say('fennimore',f):f();}
  if(v==='give'){if(!it)return say('fennimore',"Give what? I should pick something from my pockets first.");const f=h.give&&h.give[it];if(!f)return say('fennimore',h.person?rnd(NO_GIVE_P):"I'd rather keep it.");return typeof f==='string'?say('fennimore',f):f();}
  if(v==='use'){const f=h.use1;if(!f)return say('fennimore',rnd(NO_USE1));return typeof f==='string'?say('fennimore',f):f();}
  const f=h[v];if(typeof f==='function')return f();if(typeof f==='string')return say('fennimore',f);if(Array.isArray(f))return say('fennimore',nth(S.room+'/'+h.name+'/'+v,f));
  return say('fennimore',rnd(DEF[v]));
}
function act(h,x,y,v){
  const it=item1;doing=h&&v!=='walk'?sentence():'';resetVerb();
  if(!h){walkTo(x,y);return;}
  const cx=h.r[0]+h.r[2]/2;
  const arrived=()=>{doing='';run(()=>perform(v,h,it));};
  if(v==='look'){if(Math.abs(cx-P.x)>2)P.face=cx>P.x?1:-1;arrived();return;}
  walkTo(h.at[0],h.at[1],()=>{P.face=h.face||(cx>P.x?1:-1);arrived();});
}
function invClick(id){
  if(busy||speech||ended)return;
  const d=INV[id];
  if((verb==='use'||verb==='give')&&item1&&item1!==id){
    const a=item1,v=verb;resetVerb();
    if(v==='give')return run(()=>say('fennimore',"Give it to my own pocket? I'm generous, but not that generous."));
    const f=(INV[a].with&&INV[a].with[id])||(d.with&&d.with[a]);
    return run(()=>f?f():say('fennimore',rnd(NO_USE)));
  }
  if(verb==='use'||verb==='give'){
    if(item1===id){item1=null;renderInv();updSentence();return;}
    item1=id;renderInv();updSentence();return;
  }
  const v=verb==='walk'?'look':verb;resetVerb();
  run(()=>{const f=d[v];if(typeof f==='function')return f();if(typeof f==='string')return say('fennimore',f);if(Array.isArray(f))return say('fennimore',nth('inv/'+id+'/'+v,f));return say('fennimore',rnd(INVDEF[v]||DEF[v]));});
}
// Double-clicking an item uses it on its own.
function invDbl(id){if(busy||speech||ended)return;const d=INV[id];resetVerb();run(()=>d.use1?(typeof d.use1==='string'?say('fennimore',d.use1):d.use1()):(d.open?(typeof d.open==='string'?say('fennimore',d.open):d.open()):say('fennimore',rnd(NO_USE1))));}
