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


@pytest.mark.parametrize("late", [False, True])
@pytest.mark.parametrize("room", ROOMS)
def test_he_never_changes_sides_while_overlapping_something(game, room, late):
    """Where he can step from behind a thing to in front of it, or back, it makes no difference to the
    picture which of the two he is: or he'd seem to walk through it."""
    game("()=>T.newGame()")
    wrong = game("""([id,late])=>{
      state.room=id;if(late){%s}
      fade=0;speech=null;hero.walking=false;
      const real=layer,depths=new Set(),now=performance.now(),all=solids();
      let nudge=0,his=false;
      layer=(y,paint)=>{if(!his)depths.add(y);real(his?y+nudge:y,paint);};
      const draw=(x,y,n)=>{
        Object.assign(hero,{x,y});nudge=n;ctx.clearRect(0,0,W,H);room().draw(now);his=true;drawHero();his=false;paintLayers();
        return Screen.ctx.getImageData(0,0,W,H).data;
      };
      draw(160,room().floor[1],0);
      const wrong=[];
      for(const d of depths)if(d>room().floor[0]&&d<room().floor[1])for(let x=4;x<=W-4;x+=2)for(const face of [1,-1])if(free([x,d],all)){
        hero.face=face;
        const a=draw(x,d,-0.5),b=draw(x,d,0.5);let n=0;
        for(let i=0;i<a.length;i+=4)if(a[i]!==b[i]||a[i+1]!==b[i+1]||a[i+2]!==b[i+2])n++;
        if(n>12)wrong.push([d,x,n]);
      }
      layer=real;return wrong;}""" % LATE, [room, late])
    assert not wrong, wrong
