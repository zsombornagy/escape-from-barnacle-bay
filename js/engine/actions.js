"use strict";

/* ---------- scripts, walking, rooms, and what the verbs do ---------- */
let busy=false; // a script is running: the player can't act until it ends

// Scripts run one after another. While one runs the interface is locked; afterwards the game is saved.
let scripts=Promise.resolve();
function runScript(fn){
  scripts=scripts.then(async()=>{busy=true;interfaceChanged();try{await fn();}catch(e){console.error(e);}busy=false;save();interfaceChanged();});
  return scripts;
}

// Walk the hero towards x,y (kept on the room's floor, or a map's paths); arrive() runs on getting there.
function walkTo(x,y,arrive){
  const r=room();hero.route=[];
  if(r.paths){hero.route=routeAlong(r.paths,[hero.x,hero.y],[x,y]);[x,y]=hero.route.shift();hero.tx=x;hero.ty=y;hero.arrive=arrive||null;hero.walking=true;return;}
  y=Math.max(r.floor[0],Math.min(r.floor[1],y));x=Math.max(4,Math.min(W-4,x));
  hero.tx=x;hero.ty=y;hero.arrive=arrive||null;hero.walking=true;
}
let fade=0; // how dark the screen still is after entering a room, 1 to 0
async function goTo(id){
  const was=room(),r=ROOMS[id];
  if(r!==was&&!r.paths&&!was.paths)Sound.sfx('door');
  // Off a map he comes in by the way from the place before it; if that's this same place, where he left it.
  const left=was.paths?state.left:null,from=left?left.room:state.room;
  if(r.paths)state.left={room:state.room,x:hero.x,y:hero.y};
  state.room=id;
  const e=left&&left.room===id?[left.x,left.y]:r.entrances[from]||r.entrances.default;
  hero.x=hero.tx=e[0];hero.y=hero.ty=e[1];hero.walking=false;hero.arrive=null;hero.route=[];
  hero.face=e[2]||(e[0]<W/2?1:-1); // into the room, unless the entrance says otherwise
  fade=1;over=null;save();
  if(r.onEnter){await wait(250);await r.onEnter();}
}

const visible=h=>!h.when||h.when();
function hotspotAt(x,y){
  const hs=room().hotspots;
  for(let i=hs.length-1;i>=0;i--){const h=hs[i];if(!visible(h))continue;const [a,b,c,d]=h.box;if(x>=a&&x<a+c&&y>=b&&y<b+d)return h;}
  return null;
}

// What a verb's answer does: a line for the hero, lines said in turn (counted under key), or a script.
function respond(answer,key){
  if(typeof answer==='function')return answer();
  if(Array.isArray(answer))return heroSays(inTurn(key,answer));
  return heroSays(answer);
}
// Do something to hotspot h that takes a hand: the hero reaches up, ahead or down on one knee, by
// where it is, or as its reach says (false: the script moves him itself, or he keeps still).
function reachFor(h,deed){
  if(h.reach===false)return deed();
  const above=hero.y-(h.box[1]+h.box[3]/2);
  return gesture(h.reach||(h.person?'reach':above>45?'up':above<20?'kneel':'reach'),deed);
}
// Do verb v to hotspot h in this room, with item it for Use and Give.
async function perform(v,h,it){
  if(h.exit&&(v==='walk'||v==='open'||v==='use')&&!it)return goTo(h.exit);
  if(v==='walk')return;
  if(v==='give'&&!it)return heroSays(REPLIES.giveWhat);
  if(it){
    const answer=v==='use'&&h.use?.[it]||h.give?.[it];   // using something on someone is giving it to them
    if(answer)return typeof answer==='function'?reachFor(h,answer):respond(answer);
    return heroSays(h.person||h.give?oneOf(REPLIES.unwanted):v==='use'?oneOf(REPLIES.cantUse):REPLIES.keepIt);
  }
  const answer=v==='use'?h.useAlone:v==='talk'&&h.person&&!h.talk?CAST[h.person].talk:h[v];
  if(v==='pick'&&typeof answer==='function')return reachFor(h,answer);
  if(answer)return respond(answer,state.room+'/'+h.name+'/'+v);
  return heroSays(oneOf(v==='use'?REPLIES.cantUseAlone:REPLIES[v]));
}
// Do verb v to item id in the pockets, with another item it for Use and Give.
function performOnItem(v,id,it){
  const d=ITEMS[id];
  if(it){
    if(v==='give')return heroSays(REPLIES.givePocket);
    const answer=d.use?.[it]||ITEMS[it].use?.[id];
    return answer?respond(answer):heroSays(oneOf(REPLIES.cantUse));
  }
  const answer=v==='use'?d.useAlone||d.open:d[v];
  if(answer)return respond(answer,'item/'+id+'/'+v);
  return heroSays(oneOf(v==='use'?REPLIES.cantUseAlone:REPLIES.item[v]||REPLIES[v]));
}

// The player clicked hotspot h (or the floor, if h is null) with verb v and the picked item:
// walk over, face it, then do it. Looking needs no walk.
function act(h,x,y,v){
  const it=picked;doing=h?sentence():'';resetVerb();
  if(!h){walkTo(x,y);return;}
  const cx=h.box[0]+h.box[2]/2;
  const arrived=()=>{doing='';runScript(()=>perform(v,h,it));};
  if(v==='look'){if(Math.abs(cx-hero.x)>2)hero.face=cx>hero.x?1:-1;arrived();return;}
  walkTo(...(it&&h.standFor?.[it]||h.stand),()=>{hero.face=h.face||(cx>hero.x?1:-1);arrived();});
}
// The player clicked item id in the pockets: with Use or Give it is picked (or used on the one
// already picked, or on its own if it's that one); with any other verb it is acted on, and with no
// verb it is looked at.
function actOnItem(id){
  if(busy||speech||ended)return;
  if((verb==='use'||verb==='give')&&picked&&picked!==id){
    const it=picked,v=verb;resetVerb();
    return runScript(()=>performOnItem(v,it,id));
  }
  if(verb==='use'&&picked===id){resetVerb();return runScript(()=>performOnItem('use',id));}
  if(verb==='use'||verb==='give'){picked=picked===id?null:id;itemsChanged();return;}
  const v=verb==='walk'?'look':verb;resetVerb();
  runScript(()=>performOnItem(v,id));
}
// A right-click or a double tap on an item: its main verb, which is usually to start using it on something.
function doMainItem(id){if(busy||speech||ended)return;chooseVerb(mainVerb(ITEMS[id]),true);actOnItem(id);}
