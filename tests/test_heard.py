"""The list, on F2, of what was just heard (js/audio/heard.js)."""


def test_what_was_heard_can_be_played_and_copied(live):
    live.evaluate("""()=>{
      window.copied=[];window.played=[];
      Object.defineProperty(navigator,'clipboard',{value:{writeText:async t=>{copied.push(t);}}});
      const play=HTMLMediaElement.prototype.play;
      HTMLMediaElement.prototype.play=function(){if(!this.src.startsWith("data:audio/wav"))played.push(this.src);return play.call(this);};
      start(newState(),false);fade=0;}""")
    live.mouse.click(400, 300)   # sound may start
    live.wait_for_function("Sound.debug.samples.plop&&Sound.debug.context.state==='running'")
    live.evaluate("Sound.sfx('plop');speak('barnaby',\"Again? And they say MY memory's bad.\");0")
    live.keyboard.press("F2")
    row = live.locator("#heardList > div", has_text="voice c9817eb7 barnaby: Again?")
    assert row.count() == 1
    assert live.evaluate("!!speech")   # looking doesn't skip the line
    live.evaluate("skipSpeech();played.length=0")
    row.get_by_text("Play").click()
    assert live.evaluate("played") == ["".join([live.evaluate("new URL('assets/voice/',location).href"), "c9817eb7.mp3"])]
    row.get_by_text("Copy").click()
    sound = live.locator("#heardList > div").filter(has=live.get_by_text("sound plop", exact=True))
    sound.get_by_text("Play").click()
    assert live.evaluate("played.at(-1)").startswith("data:audio/mpeg")
    sound.get_by_text("Copy").click()
    assert live.evaluate("copied") == ["voice c9817eb7 barnaby: Again? And they say MY memory's bad.", "sound plop"]
    # the list keeps still under the pointer, and catches up when it leaves
    before = live.locator("#heardList > div").first.inner_text()
    live.evaluate("Heard.add('stamp')")
    assert live.locator("#heardList > div").first.inner_text() == before
    live.mouse.move(5, 700)
    assert "sound stamp" in live.locator("#heardList > div").first.inner_text()
    live.click("#heardClose")
    assert not live.is_visible("#heard")
    live.keyboard.press("F2")
    assert live.is_visible("#heard")
    live.keyboard.press("F2")
    assert not live.is_visible("#heard")
