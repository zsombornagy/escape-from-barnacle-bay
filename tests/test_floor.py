"""Walking round what stands on a room's floor (js/engine/floor.js)."""
import pytest

LATE = "Object.assign(state.flags,{crabGone:true,bottle:true,stick:true,rod:true,cocoDown:true,happy:true,unchained:true})"
ROOMS = ("beach", "dock", "jungle", "tavern", "shop")


@pytest.mark.parametrize("late", [False, True])
@pytest.mark.parametrize("room", ROOMS)
def test_he_can_get_everywhere_without_walking_through_things(game, room, late):
    game("()=>T.newGame()")
    wrong = game("""([id,late])=>{
      state.room=id;if(late){%s}
      const r=room(),all=solids(),wrong=[];
      const spots=[...r.hotspots.filter(visible).flatMap(h=>[h.stand,...Object.values(h.standFor||{})]),...Object.values(r.entrances).map(e=>e.slice(0,2))];
      for(const p of spots)if(!free(p,all)&&free(p,[]))wrong.push(['has to stand in something',p]);
      const points=[...spots];
      for(let x=4;x<W;x+=26)for(let y=r.floor[0];y<=r.floor[1];y+=8)points.push([x,y]);
      for(const a of spots)for(const b of points){
        const from=nearestFree(a,all),goal=nearestFree(b,all),way=[from,...routeRound(from,b)];
        if(far(way.at(-1),goal)>0.01)wrong.push(['does not arrive',a,b]);
        for(let i=1;i<way.length;i++)if(all.some(s=>crosses(way[i-1],way[i],s)))wrong.push(['walks through something',a,b]);
      }
      return wrong;}""" % LATE, [room, late])
    assert not wrong, wrong[:5]


def test_he_walks_round_the_palm_and_straight_when_nothing_is_there(game):
    game("()=>T.newGame()")
    game("()=>{state.room='beach';}")
    assert len(game("()=>routeRound([200,131],[290,131])")) > 1
    assert game("()=>routeRound([200,142],[290,142])") == [[290, 142]]


def test_the_crab_leaves_its_place_free(game):
    game("()=>T.newGame()")
    game("()=>{state.room='beach';}")
    assert len(game("()=>routeRound([120,121],[200,121])")) > 1
    game("()=>{flags().crabGone=flags().bottle=true;}")
    assert game("()=>routeRound([120,121],[200,121])") == [[200, 121]]
