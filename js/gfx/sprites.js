"use strict";

/* ---------- sprites ----------
   Pixel pictures drawn at the game's own scale, made from art/sprites/*.png by tools/sprites.py,
   which writes them as defineSprite calls: the colours used, and one letter per pixel ('.' is clear).
   Each is turned into a small canvas the first time it is drawn.                                  */
const SPRITES={};
function defineSprite(id,colours,rows){SPRITES[id]={colours,rows,w:rows[0].length,h:rows.length,canvas:null};}

// the colour of a sprite's pixel, or null where it's clear
function spritePixel(id,x,y){
  const s=SPRITES[id],ch=s.rows[y]&&s.rows[y][x];
  return !ch||ch==='.'?null:s.colours['abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'.indexOf(ch)];
}

function spriteCanvas(id){
  const s=SPRITES[id];
  if(!s.canvas){
    s.canvas=document.createElement('canvas');s.canvas.width=s.w;s.canvas.height=s.h;
    const g=s.canvas.getContext('2d');
    for(let y=0;y<s.h;y++)for(let x=0;x<s.w;x++){const c=spritePixel(id,x,y);if(c){g.fillStyle=c;g.fillRect(x,y,1,1);}}
  }
  return s.canvas;
}

// Draw part of sprite id (the box [sx,sy,w,h] of its pixels) where it would be if the whole sprite
// stood at x,y, moved by dx,dy: so a head can bob or a claw lift while the rest stays put.
function drawSpritePart(id,x,y,[sx,sy,w,h],dx,dy){
  const s=SPRITES[id];
  ctx.drawImage(spriteCanvas(id),sx,sy,w,h,Math.round(x-s.w/2)+sx+dx,Math.round(y-s.h)+sy+dy,w,h);
}

// Draw sprite id with its bottom middle at x,y, facing right (face 1) or mirrored (face -1).
function drawSprite(id,x,y,face){
  const s=SPRITES[id],c=spriteCanvas(id),left=Math.round(x-s.w/2),top=Math.round(y-s.h);
  if(face<0){ctx.save();ctx.translate(left*2+s.w,0);ctx.scale(-1,1);}
  ctx.drawImage(c,left,top);
  if(face<0)ctx.restore();
}
