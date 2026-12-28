"""Part three, in return/: it can be played to the end, whatever is tried on the way, its chapters
leave behind what they should, and all of it can be read in Polish."""
import re
import sys

import pytest
from conftest import ROOT
from return_walkthrough import STEPS
from sequel import REACH, TINY, fumble_through, open_sequel, play, silent_lines

sys.path.insert(0, str(ROOT / "tools"))


@pytest.fixture
def three(browser):
    pg = open_sequel(browser, "return")
    yield pg
    pg.close()
    assert not pg.errors, pg.errors


def test_it_can_be_played_to_the_end(three):
    three.evaluate("P.begin()")
    play(three, STEPS)
    assert three.evaluate("P.ended")


@pytest.mark.parametrize("seed", range(1, 13))
def test_nothing_that_is_tried_spoils_it(three, seed):
    fumble_through(three, STEPS, seed)


def test_every_line_has_its_voice(three):
    from secret import UNVOICED
    assert not silent_lines(three, STEPS, "return", UNVOICED)


def test_everything_can_be_clicked_and_walked_to(three):
    one = ["gooseFed", "towerKey", "towerOpen", "odoWet", "umbrella", "anchor", "bucket", "ovenAnchor", "hatGiven", "crumbs", "owls", "weight", "cog"]
    two = ["dreamt", "cupT", "kettleT", "spoonT", "clothT", "sockT", "clothFlag", "crookT", "sun", "warm", "fed", "handOpen", "lanternT", "shroom"]
    assert three.evaluate(REACH, [["gooseFed", "odoWet", "sun"], one + ["fed"], one + ["noon"] + two,
        ["pumpkinOn", "dogHelps", "crabDown", "tubFull", "turnipOut", "tapOpen"], ["pumpkinOn", "dogHelps", "crabDown", "tubFull", "turnipOut", "tapOpen", "ringOn", "glassesT", "moleSpecs", "moleReads", "sisters", "boatFree", "trowelT", "canT", "boneDug"],
        ["showing", "drumOn", "shellT", "buttonT"], ["showDone", "drumOn"],
        ["bowSeen", "pickFree", "sheetT"], ["bowSeen", "pickT", "sailOn", "saltT", "kettleT5"]]) == []


def test_nothing_is_too_small_to_find(three):
    """At every step of the story, everything there is a big enough target."""
    three.evaluate("P.begin()")
    bad = set(three.evaluate(TINY))
    for step in STEPS[:-1]:
        play(three, [step])
        bad |= set(three.evaluate(TINY))
    assert not bad


def test_every_room_can_be_drawn(three):
    """The title, and then a frame of each room, with him in it."""
    three.evaluate("()=>{window.__now=1000;__frame(1000);P.begin();}")
    three.evaluate("()=>{for(const id in ROOMS)for(const t of [2000,9000]){state.room=id;hero.hidden=false;window.__now=t;__frame(t);}}")


def test_no_room_belongs_to_two_chapters(three):
    """The doors of one chapter never lead to the rooms of another: there's no way back, and none ahead."""
    assert three.evaluate("""()=>{const reach=c=>{const got=new Set([c.room]),todo=[c.room];
        while(todo.length)for(const h of ROOMS[todo.pop()].hotspots)if(h.exit&&!got.has(h.exit)){got.add(h.exit);todo.push(h.exit);}return [...got];};
      const all=CHAPTERS.flatMap(reach);return all.filter((r,i)=>all.indexOf(r)!==i);}""") == []


def test_leaving_a_chapter_empties_the_pockets(three):
    """Only what the chapter says is kept comes along."""
    three.evaluate("P.begin()")
    got = three.evaluate("""async()=>{const all=[];
      for(let i=0;i<CHAPTERS.length-1;i++){state.items=Object.keys(ITEMS);await runScript(nextChapter);all.push([[...state.items].sort(),[...CHAPTERS[i].keeps||[]].sort()]);}
      return all;}""")
    assert all(has == keeps for has, keeps in got)


def test_an_opening_that_was_cut_short_is_shown_again(three):
    """The page may be closed at the end of a chapter: the next one then opens from its beginning."""
    three.evaluate("P.begin()")
    first, again, after = three.evaluate("""async()=>{
      let shown=0;const was=CHAPTERS[1].opening;CHAPTERS[1].opening=async()=>{shown++;};
      state.items=[];await runScript(nextChapter);const first=shown,saved=JSON.parse(JSON.stringify(state));
      start(JSON.parse(JSON.stringify(saved)),false);await scripts;const after=shown;
      saved.flags.opened=0;start(saved,false);await scripts;const again=shown;CHAPTERS[1].opening=was;return [first,again,after];}""")
    assert (first, after, again) == (1, 1, 2)


def test_each_game_has_a_save_of_its_own(browser):
    keys = []
    for folder in ("secret", "return"):
        pg = open_sequel(browser, folder)
        keys.append(pg.evaluate("GAME.saveKey"))
        pg.close()
    assert len({*keys, "barnacle_bay_save_v1"}) == 3


# Everything that can be shown and has no Polish: what's said (given from the files), names, buttons and cards.
ENGLISH_ONLY = """said=>{const pl=LANGUAGES.pl,out=[];
  for(const [who,t] of said)if(!pl.lines[who]?.[t])out.push(`${who}: ${t}`);
  const names=[...Object.values(ROOMS).flatMap(r=>r.hotspots.map(h=>h.name)),...Object.values(CAST).filter(c=>c.stranger&&Object.values(ROOMS).some(r=>r.hotspots.some(h=>h.person===c.id))).flatMap(c=>[c.name,c.stranger]),...Object.values(ITEMS).map(i=>i.name)];
  for(const n of names)if(!(pl.names[n]?.length>=5))out.push('name: '+n);
  for(const t of [...VERBS.map(v=>v[1]),...CHAPTERS.map(c=>c.card),...PAGE_TEXTS.map(([,t])=>t)])if(!pl.words[t])out.push('word: '+t);
  return out;}"""


def test_everything_has_its_polish(three):
    from secret import spoken
    cast, said = three.evaluate("""()=>{const out=[],hero=t=>{if(typeof t==='string')out.push(['fennimore',t]);else for(const k in t)hero(t[k]);};
        hero(REPLIES);return [Object.keys(CAST),out];}""")
    for path in (ROOT / "return/js").glob("**/*.js"):
        if path.parent.name != "polish" and not path.name.startswith(("voice-", "music")):
            source = path.read_text()
            said += [s for s in map(list, spoken(source, cast)) if s[1] != "use strict"]
            said += [list(m) for m in re.findall(r"say\('(\w+)','([^']+)'\)", source)]   # what has no voice
    assert len(said) > 1500
    assert three.evaluate(ENGLISH_ONLY, said) == []


def test_every_polish_letter_can_be_drawn(three):
    """In both alphabets, the one for speech and buttons and the one for signs; and nothing is too long for its place."""
    assert three.evaluate("""()=>{const pl=LANGUAGES.pl,bad=[],all=[...Object.values(pl.words),...Object.values(pl.names).flat(),...Object.values(pl.lines).flatMap(l=>Object.values(l))];
        for(const t of all)for(const c of t)if(!GLYPHS[c])bad.push(c+' in '+t);
        for(const e of [...CHAPTERS.map(c=>c.card),'BREAD','TOES','WOOF','TING'])for(const c of pl.words[e])if(!TINY[c]&&!TINY_MARKS[c])bad.push(c+' on '+e);
        for(const i of Object.values(ITEMS))if(Pixel.width(pl.names[i.name][0])>78)bad.push('long: '+i.name);
        return bad;}""") == []


def test_the_language_can_be_changed_at_any_time(three):
    """In the middle of a line and of a choice; the story goes on as it was, and the voice's own line stays English."""
    three.evaluate("()=>{localStorage.clear();useLanguage('en');P.begin();}")
    seen = three.evaluate("""()=>{const out=[],mayor=ROOMS.square.hotspots.find(h=>h.person==='mayor');
        state.room='square';busy=false;take('towerkey');over=mayor;chooseVerb('use',true);picked='towerkey';
        speech={who:'odo',t:"I drink at three.",res(){},until:Infinity};
        const now=()=>[sentence(),shown(speech.who,speech.t),speech.t,$('verbs').textContent.includes('Give'),$('inv').textContent];
        out.push(now());changeLanguage();out.push(now());state.seen['name/mayor']=1;out.push(sentence());changeLanguage();out.push(now());
        useLanguage('pl');out.push(localStorage.getItem(LANGUAGE_KEY),document.documentElement.lang);useLanguage('en');return out;}""")
    english = ["Use big key with man with scissors", "I drink at three.", "I drink at three.", True, "empty jarrope endbig key"]
    assert seen[0] == english and seen[3] == ["Use big key with the Mayor", *english[1:]]
    assert seen[1] == ["Użyj dużego klucza z panem z nożyczkami", "Piję o trzeciej.", "I drink at three.", False, "pusty słoikkoniec linyduży klucz"]
    assert seen[2] == "Użyj dużego klucza z burmistrzem" and seen[4:] == ["pl", "pl"]


def test_everybody_is_spoken_to_properly(three):
    """Who are you? isn't the same question to a man, a woman and a child in Polish."""
    assert three.evaluate("""()=>{useLanguage('pl');const out=['odo','lull','tilda'].map(w=>{partner=w;return shown('fennimore',"Who are you?");});partner=null;useLanguage('en');return out;}""") == ["Kim pan jest?", "Kim pani jest?", "Kim jesteś?"]


def test_a_choice_is_read_in_the_language_that_is_on(browser):
    """The buttons change with it, and picking one still picks the same answer."""
    pg = browser.new_page()
    pg.goto((ROOT / "return" / "index.html").as_uri())
    texts = pg.evaluate("""async()=>{start(newState(),false);useLanguage('en');const picked=choose(["Who are you?","Goodbye."],1),of=()=>[...$('dialog').children].map(b=>b.textContent);
        const out=[of()];useLanguage('pl');out.push(of());$('dialog').children[1].click();out.push(await picked);return out;}""")
    pg.close()
    assert texts == [["Who are you?", "Goodbye."], ["Kim pan jest?", "Do widzenia."], 1]
