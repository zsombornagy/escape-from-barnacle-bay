"""The animations, played at their real speed: each one runs, ends, and leaves things as the flags say."""

import pytest

# room, flags, items, the verb, on what, with what, the motions it plays, a flag it sets
SCENES = [
    ("beach", {}, ["stick"], "use", "palm tree", "stick", ["hop", "palm shakes", "coconut falls"], "cocoDown"),
    ("beach", {"cocoDown": True, "coco": True}, ["coconut"], "give", "crab", "coconut", ["crab takes coconut", "crab runs"], "crabGone"),
    ("beach", {}, ["key"], "use", "padlock", "key", ["chain falls"], "unchained"),
    ("beach", {}, ["cork"], "use", "rowboat", "cork", ["boat rocks"], "plugged"),
    ("dock", {"rod": True}, ["rod"], "use", "water", "rod", ["cast", "bite", "reel"], "seaweed"),
    ("dock", {}, ["sform"], "give", "Dockmaster Pruitt", "sform", ["stamp"], None),
    ("tavern", {}, ["biscuit"], "give", "parrot", "biscuit", ["parrot eats"], None),
    ("jungle", {"bootEmpty": True}, ["boot"], "give", "old hermit", "boot", ["barnaby jigs"], "happy"),
]


@pytest.mark.parametrize("room,flags,items,verb,name,item,motions_,sets", SCENES, ids=[s[4] + " " + s[5] for s in SCENES])
def test_a_motion_plays_and_ends(live, room, flags, items, verb, name, item, motions_, sets):
    live.evaluate("""([room,flags,items,verb,name,item])=>{
      start(newState(),false);state.room=room;Object.assign(state.flags,flags);state.items=items;fade=0;
      window.seen=new Set();const was=animate;animate=(n,ms)=>{seen.add(n);return was(n,ms);};
      const h=ROOMS[room].hotspots.find(h=>h.name===name);[hero.x,hero.y]=h.standFor?.[item]||h.stand;hero.tx=hero.x;hero.ty=hero.y;
      say=async()=>wait(30);
      window.done=false;Promise.resolve(perform(verb,h,item)).then(()=>{window.done=true;});}""", [room, flags, items, verb, name, item])
    live.wait_for_function("done&&!busy", timeout=15000)
    assert live.evaluate("[...seen]") == motions_
    assert live.evaluate("[Object.keys(motions),hero.pose,hero.holding]") == [[], "", None]
    if sets:
        assert live.evaluate("f=>state.flags[f]", sets)
