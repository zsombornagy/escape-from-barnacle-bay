"""What the tests of the later games share, each a page in a folder of its own that is played by
secret_player.js. STEPS is a game's walkthrough: (room, verb, thing[, item], *what he says)."""
from conftest import CLOCK, ROOT

PLAYER = (ROOT / "tests" / "secret_player.js").read_text()


def open_sequel(browser, folder):
    """That game's page, with time frozen and the player loaded."""
    pg = browser.new_page(viewport={"width": 960, "height": 800})
    pg.errors = []
    pg.on("pageerror", lambda e: pg.errors.append(str(e)))
    pg.add_init_script(CLOCK)
    pg.goto((ROOT / folder / "index.html").as_uri())
    pg.evaluate(PLAYER)
    return pg


def play(pg, steps):
    """Do the steps in turn, each of which has to be possible."""
    for step in steps:
        assert pg.evaluate("s=>P.step(s)", list(step)), f"can't {step} with {pg.evaluate('P.items')}, {pg.evaluate('P.flags')}"


def try_step(pg, step):
    """Do the step if it's possible now."""
    pg.evaluate("s=>P.step(s).catch(e=>{if(!/no way|no choice/.test(e))throw e;})", list(step))


def fumble_through(pg, steps, seed, tries=40):
    """Fumble about between the steps, and then finish the story with what's left."""
    pg.evaluate("s=>P.begin(s)", seed)
    for step in steps:
        pg.evaluate("n=>P.fumble(n)", tries)
        if pg.evaluate("P.ended"):
            return
        try_step(pg, step)
    for _ in range(8):
        for step in steps:
            if not pg.evaluate("P.ended"):
                try_step(pg, step)
    assert pg.evaluate("P.ended"), (pg.evaluate("P.items"), pg.evaluate("P.flags"))


def silent_lines(pg, steps, folder, unvoiced, seeds=(101, 102)):
    """The lines said on the way that have no clip. The clips have to be the ones in the manifest."""
    clips = set(pg.evaluate("Object.keys(VOICE_CLIPS)"))
    assert clips == {f.stem for f in (ROOT / folder / "assets/voice").glob("*.mp3")}
    silent = set()
    for seed in seeds:
        pg.evaluate("s=>P.begin(s)", seed)
        for step in steps:
            pg.evaluate("n=>P.fumble(n)", 60)
            pg.evaluate("s=>P.step(s).catch(()=>{})", list(step))
    for who, text, name in pg.evaluate("P.said.map(([w,t])=>[w,t,Voice.lineId(w,t)])"):
        if who not in unvoiced and name not in clips:
            silent.add((who, text))
    return silent


# The things in the rooms he can get to now that are too small a target, or nearly all behind others: nobody should have to hunt for them.
TINY = """()=>{const bad=[],was=state.room,got=[was];
  for(const id of got)for(const h of ROOMS[id].hotspots)if(h.exit&&visible(h)&&!got.includes(h.exit))got.push(h.exit);
  for(const id of got){state.room=id;const seen={};
    for(let y=0;y<H;y++)for(let x=0;x<W;x++){const h=hotspotAt(x,y);if(!h)continue;const s=seen[h.name]??={n:0,x0:x,x1:x,y0:y,y1:y};
      s.n++;s.x0=Math.min(s.x0,x);s.x1=Math.max(s.x1,x);s.y0=Math.min(s.y0,y);s.y1=Math.max(s.y1,y);}
    for(const name of new Set(ROOMS[id].hotspots.filter(visible).map(h=>h.name))){const s=seen[name];
      if(!s||s.n<250||s.x1-s.x0<13||s.y1-s.y0<13)bad.push(`${id}: ${name} ${s?`${s.x1-s.x0+1}x${s.y1-s.y0+1}, ${s.n} pixels`:'cannot be clicked'}`);}}
  state.room=was;return bad;}"""

# What can't be clicked or walked to, as things are at the start and with each of these sets of flags.
REACH = """sets=>{const bad=[];start(newState(),false);
  for(const set of [[],...sets])for(const id in ROOMS){
    const r=ROOMS[id];state.room=id;state.flags=Object.fromEntries(set.map(f=>[f,true]));if(!r.hotspots.length)continue;
    const all=r.paths?[]:solids();
    for(const h of r.hotspots.filter(visible)){
      const [x,y,w,t]=h.box;let n=0;
      if(!r.paths&&!free(h.stand,all))bad.push(`${id}: he can't stand at ${h.name}`);
      for(let i=0;i<w;i++)for(let j=0;j<t;j++)if(hotspotAt(x+i,y+j)===h)n++;
      if(n<60)bad.push(`${id}: ${h.name} is behind something: ${n} pixels to click`);
    }}
  return bad;}"""
