"""The script: every line the game can speak, found by exploring all reachable states in a headless
browser, and the id that names each line's clip."""
import os
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]


def line_id(who, text):
    """32-bit FNV-1a over UTF-16 code units; must match lineId() in js/audio/voice.js."""
    h = 0x811C9DC5
    data = f"{who}|{text}".encode("utf-16-le")
    for i in range(0, len(data), 2):
        h = ((h ^ int.from_bytes(data[i:i + 2], "little")) * 0x01000193) & 0xFFFFFFFF
    return f"{h:08x}"


EXPLORE = r"""async()=>{
  // Every action in every reachable state, with each conversation explored choice by choice.
  // Lines picked at random or in turn from a list count as the whole list.
  const lines=new Set(), add=(w,t)=>{if(t)lines.add(JSON.stringify([w,t]));};
  let pool=[],prefix=[],pos=0; const STOP={};
  Math.random=()=>0.5; window.setTimeout=f=>{queueMicrotask(f)}; save=()=>{};
  oneOf=a=>{pool=a;return a[0];};
  inTurn=(k,a)=>{pool=a;return a[0];};
  greet=async(w,k,a)=>{a.forEach(t=>add(w,t));};
  say=async(w,t)=>{if(pool.includes(t))pool.forEach(x=>add(w,x));pool=[];add(w,t);};
  choose=async list=>{if(pos<prefix.length)return prefix[pos++];throw {stop:STOP,n:list.length};};
  LAME.forEach(t=>add(GAME.hero,t));

  // a state is its room, items and flags, less those that only time a picture (boatT) or change
  // wording that's reached another way too (heardImpound: Pruitt giving the key does the same)
  const IGNORE=['boatT','heardImpound'];
  const key=s=>JSON.stringify([s.room,[...s.items].sort(),Object.keys(s.flags).filter(k=>s.flags[k]&&!IGNORE.includes(k)).sort()]);
  start(newState(),true); await scripts;
  const states=[JSON.parse(JSON.stringify(newState()))], seen=new Set([key(states[0])]);
  for(let i=0;i<states.length;i++){
    const base=JSON.stringify(states[i]); state=JSON.parse(base); if(state.flags.launched)continue;
    const acts=[];
    room().hotspots.forEach(h=>{if(!visible(h))return;
      for(const [v] of VERBS){acts.push(()=>perform(v,h,null));if(v==='use'||v==='give')state.items.forEach(it=>acts.push(()=>perform(v,h,it)));}});
    for(const id of state.items){
      for(const v of ['look','pick','open','push','close','talk','use'])acts.push(()=>performOnItem(v,id));
      for(const o of state.items)if(o!==id)acts.push(()=>performOnItem('use',id,o),()=>performOnItem('give',id,o));
    }
    for(const act of acts){
      const queue=[[]];
      while(queue.length){
        prefix=queue.pop();pos=0;state=JSON.parse(base);ended=false;pool=[];
        try{await act();}
        catch(e){if(e.stop!==STOP)throw e;if(prefix.length<4)for(let c=0;c<e.n;c++)queue.push([...prefix,c]);}
        const k=key(state);if(!seen.has(k)){seen.add(k);states.push(state);}
      }
    }
  }
  return [...lines].map(l=>JSON.parse(l));
}"""


NARRATION = "card=>narrationText(card)"


def written_lines():
    """Lines spelled out in the source, including rare ones the explorer may not reach."""
    found = []
    for path in sorted(ROOT.glob("js/**/*.js")):
        found += re.findall(r"""say\('(\w+)',"([^"\\]*)"\)""", path.read_text())
    return found


def collect():
    """Every (speaker, line) pair. Uses Playwright's Chromium, or the browser named by $CHROMIUM."""
    from playwright.sync_api import sync_playwright
    with sync_playwright() as p:
        browser = p.chromium.launch(executable_path=os.environ.get("CHROMIUM") or None)
        page = browser.new_page()
        page.goto((ROOT / "index.html").as_uri())
        lines = page.evaluate(EXPLORE)
        cards = {("narrator", page.evaluate(NARRATION, card)) for card in ("title", "end")}
        browser.close()
    return sorted({tuple(line) for line in lines} | set(written_lines()) | cards)
