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
  const lines=new Set(), add=(w,t)=>{if(t)lines.add(JSON.stringify([w,t]));};
  let pool=[],prefix=[],pos=0; const STOP={};
  Math.random=()=>0.5; window.setTimeout=f=>{queueMicrotask(f)}; save=()=>{};
  rnd=a=>{pool=a;return a[0];};
  nth=(k,a)=>{pool=a;return a[0];};
  greet=async(w,k,a)=>{a.forEach(t=>add(w,t));};
  say=async(w,t)=>{if(pool.includes(t))pool.forEach(x=>add(w,x));pool=[];add(w,t);};
  choose=async list=>{if(pos<prefix.length)return prefix[pos++];throw {stop:STOP,n:list.length};};
  LAME.forEach(t=>add('P',t));

  const key=s=>JSON.stringify([s.room,[...s.inv].sort(),Object.keys(s.f).filter(k=>s.f[k]&&k!=='boatT').sort()]);
  const states=[newState()], seen=new Set([key(states[0])]);
  const speak=(f,fallback)=>typeof f==='function'?f():say('P',typeof f==='string'?f:Array.isArray(f)?nth('',f):rnd(fallback));

  S=newState(); start(S,true); await chain;
  for(let i=0;i<states.length;i++){
    const base=JSON.stringify(states[i]); S=JSON.parse(base); if(S.f.launched)continue;
    const acts=[];
    ROOMS[S.room].hot.forEach(h=>{if(h.show&&!h.show())return;
      for(const [v] of VERBS){acts.push(()=>perform(v,h,null));if(v==='use'||v==='give')S.inv.forEach(it=>acts.push(()=>perform(v,h,it)));}});
    for(const id of S.inv){
      const d=INV[id];
      for(const v of ['look','pick','open','push','close','talk'])acts.push(()=>speak(d[v],INVDEF[v]||DEF[v]));
      acts.push(()=>speak(d.use1||d.open,NO_USE1),()=>speak(null,NO_USE),()=>say('P',"Give it to my own pocket? I'm generous, but not that generous."));
    }
    for(const act of acts){
      const queue=[[]];
      while(queue.length){
        prefix=queue.pop();pos=0;S=JSON.parse(base);ended=false;pool=[];
        try{await act();}
        catch(e){if(e.stop!==STOP)throw e;if(prefix.length<4)for(let c=0;c<e.n;c++)queue.push([...prefix,c]);}
        const k=key(S);if(!seen.has(k)){seen.add(k);states.push(S);}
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
