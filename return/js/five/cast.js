"use strict";

/* ---------- Salt Rock, and home again: what's said there ---------- */
defineCharacter('pearl',{name:'Pearl',stranger:'old woman',colour:'#6cccca',mouth:[10,14,3],breath:34,eye:[9,10,2,3],
  again:["I've got time to say it twice. I've got nothing but time.","Come here, I'll say it into the other ear.","It's still true, love."],
  talk(){const f=flags();return conversation(()=>f.bowSeen?[
    ["Are you ready to go?",()=>tell('pearl',"I've packed! One bag. Socks, mostly. He never remembers his socks.")],
    !f.saltT?["May I take some salt?",()=>tell('pearl',"Take all you like! But it's as hard as stone. You've got to break it, and then you've got to grind it. That's what the mill's for.")]:["I've got the salt.",()=>tell('pearl',"Then what are we waiting for? Into the boat with you!")],
    ["Tell me about Wilf.",()=>tell('pearl',"He could tie his shoes when he was four! Nothing else. Just shoes. He tied the cat to the table, and the table to the door.")],
    ["Goodbye.",null]]:[
    ["Who are you?",()=>tell('pearl',"I'm Pearl. I live here with the salt. It doesn't say much, and it keeps for ever.")],
    ["Where am I?",()=>tell('pearl',"Salt Rock, love. It's the last stop. After this, there's only the fog.")],
    ["The fog? Which way is it?",()=>tell('pearl',"Right there, behind you. It comes and it goes. Nobody knows what's in it.",'fennimore',"I do! That's home! I live in there!",'pearl',"Nobody LIVES in there. And you're not going in.")],
    ["Can I have my oars back?",()=>tell('pearl',"No. I took them while you were asleep, and I'm keeping them.","My grandson's ship sailed into that fog in the spring, and it never came back. I won't let it have another one.")],
    ["What's your grandson's name?",()=>tell('pearl',"Wilfred. He was a lookout on a ship. He's a good boy. He's not a clever boy, but he's a GOOD boy.")],
    ["I know him! He's alive!",()=>tell('pearl',"That's what they all say, to make an old woman happy. The last one wanted my kettle.","If you really know him, you'd have something that's his. Something only my Wilfred could have done.")],
    ["Goodbye.",null]],()=>greet('pearl','hi-pearl',f.bowSeen?["Is it time? Have you got everything?","There you are. Have you eaten? You don't look it."]:["You're awake! Good. You were floating past, and snoring. I pulled you in.","Back from your walk? It's a small rock. You always get back.","Sit down, love. You look like a wet sock."]));},
});
// What he's brought from the other islands has something to say to her as well.
async function showBow(){
  const f=flags();await tell("There's this. It's the end of a rope. He tied it to my boat, so that I'd find my way home.");
  await tell('pearl',"Let me see. That's a... that's a BOW.",'fennimore',"Yes. It didn't hold.",'pearl',"Two ears, once round, and pull. That's how I taught him. For his SHOES.");await wait(700);
  await tell('pearl',"He ties everything like that. He always did. Oh, my Wilfred. He's alive, and he's still got no idea about knots.");f.bowSeen=true;fade=0.6;
  await tell('pearl',"Here are your oars. And wait for me! I'm coming with you! I'll just get my bag. ...I've had it packed since the spring.");
}
