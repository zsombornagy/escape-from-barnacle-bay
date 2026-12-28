"use strict";

/* ---------- another language on the screen ----------
   What's spoken stays English, and so does the story's own text: a game that loads this file can lay
   other languages over whatever is shown. defineLanguage(id,{name (its own name for itself), verbs,
   words:{English:theirs} (buttons, signs and the like), names:{English:[forms]}, sentence(verb,item,thing)
   (which gets those forms, or null), to:{person:{English:theirs}} (what the hero says
   differently to that person)}), and defineLines(id,who,{English:theirs}) for what who says.
   Whatever has no translation is shown in English. It can be changed at any time, even in the middle of
   a line: with L, on the title or in the settings. The choice is remembered. See shown() in core.js. */
const LANGUAGES={},LANGUAGE_KEY='barnacle_bay_language_v1';
function defineLanguage(id,def){LANGUAGES[id]=Object.assign({id,lines:{}},def);}
function defineLines(id,who,lines){Object.assign(LANGUAGES[id].lines[who]??={},lines);}

// The texts that are in the page itself, to go back to.
const PAGE_TEXTS=[];
for(const el of document.querySelectorAll('#top,#hint,#restart,#title h1,#end h1,#again')){
  const texts=document.createTreeWalker(el,NodeFilter.SHOW_TEXT);
  while(texts.nextNode())if(texts.currentNode.nodeValue.trim())PAGE_TEXTS.push([texts.currentNode,texts.currentNode.nodeValue]);
}
function useLanguage(id){
  Language=LANGUAGES[id]||null;
  try{localStorage.setItem(LANGUAGE_KEY,id);}catch(e){}
  showLanguage();
}
// Everything that's on the screen now, again, in the language that's on.
function showLanguage(){
  document.documentElement.lang=Language?.id||'en';
  for(const [node,t] of PAGE_TEXTS)node.nodeValue=word(t);
  if(titleShown())showTitle();
  renderVerbs();itemsChanged();renderSound();renderChoices();nameFullScreen();
  languageButton.textContent=otherLanguage().name;
  placeTitle();placeEnd();
}
// The one to change to: with two, always the other.
function otherLanguage(){const all=[{id:'en',name:'English'},...Object.values(LANGUAGES)];return all[(all.findIndex(l=>l.id===(Language?.id||'en'))+1)%all.length];}
const changeLanguage=()=>useLanguage(otherLanguage().id);
const languageButton=newButton('',changeLanguage);
languageButton.id='language';$('controls').prepend(languageButton);
document.addEventListener('keydown',e=>{if(e.key.toLowerCase()==='l'&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&!e.repeat)changeLanguage();});
// Once they're all defined: the one that was on last time.
function startLanguage(){let kept='en';try{kept=localStorage.getItem(LANGUAGE_KEY)||'en';}catch(e){}Language=LANGUAGES[kept]||null;showLanguage();}
