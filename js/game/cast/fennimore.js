"use strict";

/* ---------- Fennimore Pike: the hero, ship's cook of the Gilded Gull, left behind ---------- */
defineCharacter('fennimore',{
  name:'Fennimore Pike',colour:'#ffffff',
  eye:[11,15],mouth:[11,18,2],walk:{hip:47,top:36,legs:'fennimore-legs',body:'fennimore-walk'},
  // the pictures in fennimore-poses, side by side: which one, how far his head has moved in it, and where his hand is
  poses:{sprite:'fennimore-poses',w:43,frames:{
    half:{n:0,head:[0,0],hand:[18,34]},reach:{n:1,head:[0,0],hand:[24,28]},up:{n:2,head:[0,0],hand:[22,18]},
    bend:{n:3,head:[2,5],hand:[20,41]},kneel:{n:4,head:[4,12],hand:[24,53]}}},
});
