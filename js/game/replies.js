"use strict";

/* ---------- what the hero says when nothing more particular is written ----------
   From a list, one line is picked at random. */
const REPLIES={
  look:["Nothing special about it.","Yep. That's definitely a thing."],
  pick:["I don't think I can pick that up.","Nah.","It's not going anywhere, and neither am I with it."],
  open:["That doesn't open.","I can't open that."],
  close:["That doesn't close.","It's not open."],
  push:["It won't budge.","Pushing it achieves nothing. Story of my life.","I push. It doesn't. We're at an impasse.","I've kneaded dough with more give than this.","It's pushing back. Politely, but firmly.","I'd push harder, but I'm saving my strength for complaining."],
  talk:["I don't think it's much of a talker.","Talking to objects. The island is getting to me."],
  // for verbs used on something in the pockets
  item:{pick:["I already have it."],talk:["It's not much of a conversationalist."],push:["I push it around my pocket. Fun."],close:["It's not open."],open:["It doesn't open."]},
  cantUse:["That doesn't work.","I don't see how those go together.","That would be silly. Even for me."],
  cantUseAlone:["I can't use that by itself.","Use it how, exactly?"],
  unwanted:["I don't think they want that.","They don't seem interested."], // giving a person something they don't want
  keepIt:"I'd rather keep it.", // giving a thing something
  giveWhat:"Give what? I should pick something from my pockets first.",
  givePocket:"Give it to my own pocket? I'm generous, but not that generous.",
};
