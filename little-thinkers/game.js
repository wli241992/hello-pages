'use strict';
// Each puzzle has one answer supported by the explanation shown after solving it.
const worlds = [
 {id:'patterns',name:'Pattern Garden',icon:'🌼',description:'Look closely. What comes next?',questions:[
  {q:'What comes next?',visual:'🍓 🍋 🍓 🍋 🍓 ❔',answers:['🍋 Lemon','🍓 Strawberry','🍎 Apple'],correct:0,why:'Strawberry and lemon take turns. Lemon comes next.'},
  {q:'Which shape comes next?',visual:'🔵 🔵 🟡 🔵 🔵 🟡 🔵 🔵 ❔',answers:['🔵 Blue','🟡 Yellow','🔴 Red'],correct:1,why:'The pattern repeats: two blue, then one yellow.'},
  {q:'What number comes next?',visual:'2  ·  4  ·  6  ·  8  ·  ❔',answers:['9','10','11'],correct:1,why:'The numbers go up by two each time.'},
  {q:'Which animal comes next?',visual:'🐱 🐶 🐶 🐱 🐶 🐶 🐱 ❔',answers:['🐱 Cat','🐸 Frog','🐶 Dog'],correct:2,why:'The pattern is one cat, then two dogs.'},
  {q:'What comes next?',visual:'⭐ 🌙 ⭐ 🌙 ⭐ ❔',answers:['🌙 Moon','⭐ Star','☁️ Cloud'],correct:0,why:'The star and moon alternate.'},
  {q:'What number is missing?',visual:'3  ·  6  ·  9  ·  ❔  ·  15',answers:['10','12','13'],correct:1,why:'Count forward by threes: 3, 6, 9, 12, 15.'}
 ]},
 {id:'numbers',name:'Number Meadow',icon:'🔢',description:'Count, compare, and solve.',questions:[
  {q:'How many apples are there?',visual:'🍎 🍎 🍎 🍎 🍎 🍎 🍎',answers:['6','7','8'],correct:1,why:'Count each apple once. There are seven apples.'},
  {q:'You have 5 berries and get 3 more. How many now?',visual:'🫐 🫐 🫐 🫐 🫐  +  🫐 🫐 🫐',answers:['7','8','9'],correct:1,why:'Five plus three makes eight.'},
  {q:'Which number is the greatest?',visual:'14   ·   9   ·   17',answers:['14','9','17'],correct:2,why:'Seventeen is greater than fourteen and nine.'},
  {q:'There are 9 balloons. Three fly away. How many remain?',visual:'🎈 🎈 🎈 🎈 🎈 🎈 🎈 🎈 🎈',answers:['5','6','7'],correct:1,why:'Nine minus three leaves six.'},
  {q:'Which two numbers add up to 10?',visual:'Make 10 ✨',answers:['4 + 5','3 + 7','6 + 5'],correct:1,why:'Three and seven together make ten.'},
  {q:'You have 12 blocks and share 4. How many do you keep?',visual:'🧱 12  −  4',answers:['7','8','9'],correct:1,why:'Twelve minus four equals eight.'}
 ]},
 {id:'food',name:'Food Explorer',icon:'🍉',description:'Discover food through clues.',questions:[
  {q:'Which of these is a fruit?',visual:'🍌    🧀    🥛',answers:['Banana','Cheese','Milk'],correct:0,why:'A banana grows on a plant and is a fruit.'},
  {q:'Which food is usually sour?',visual:'🍋    🍯    🧁',answers:['Lemon','Honey','Cupcake'],correct:0,why:'Lemons usually taste sour. Tastes can vary, so ask a grown-up before trying a food.'},
  {q:'Which food is made from milk?',visual:'🧀    🍎    🥕',answers:['Apple','Cheese','Carrot'],correct:1,why:'Cheese is usually made from milk.'},
  {q:'Which food grows underground?',visual:'🥕    🍌    🍇',answers:['Carrot','Banana','Grapes'],correct:0,why:'The part of a carrot we eat is a root that grows underground.'},
  {q:'Which choice is usually a drink?',visual:'💧    🍞    🍓',answers:['Bread','Water','Strawberry'],correct:1,why:'Water is a drink. Our bodies need water.'},
  {q:'Which food comes from a plant?',visual:'🍎    🥚    🧀',answers:['Apple','Egg','Cheese'],correct:0,why:'Apples grow on apple trees.'}
 ]},
 {id:'logic',name:'Thinking Trail',icon:'🧩',description:'Follow clues and think it through.',questions:[
  {q:'Which one does not belong?',prompt:'Find the one that is not an animal.',visual:'🐶    🐱    🚲',answers:['Dog','Cat','Bicycle'],correct:2,why:'A dog and a cat are animals. A bicycle is a vehicle.'},
  {q:'What should you use to keep dry in the rain?',visual:'🌧️',answers:['☂️ Umbrella','🕶️ Sunglasses','🩴 Sandals'],correct:0,why:'An umbrella helps keep rain off you.'},
  {q:'A red box is bigger than a blue box. Which box is smaller?',visual:'🟥   >   🟦',answers:['Red box','Blue box','They are the same size'],correct:1,why:'If red is bigger than blue, blue is smaller than red.'},
  {q:'What comes first when planting a seed?',visual:'🌱',answers:['Put a seed in soil','Pick ripe fruit','Eat the fruit'],correct:0,why:'First put the seed in soil. A plant needs time to grow.'},
  {q:'Mia is ahead of Sam. Sam is ahead of Lee. Who is in the middle?',visual:'Mia  →  Sam  →  Lee',answers:['Mia','Sam','Lee'],correct:1,why:'Sam is between Mia and Lee.'},
  {q:'Which one can roll most easily?',visual:'⚽    📦    📕',answers:['A ball','A box','A book'],correct:0,why:'A ball is round, so it can roll easily.'}
 ]}
];
const $=id=>document.getElementById(id), KEY='little-thinkers-progress-v1';
function load(){try{const data=JSON.parse(localStorage.getItem(KEY));return Array.isArray(data)?data.filter(id=>worlds.some(w=>w.id===id)):[];}catch(_){return [];}}
let completed=load(), world=null, index=0, solved=false;
function save(){try{localStorage.setItem(KEY,JSON.stringify(completed));}catch(_){}}
function show(id){['home','play','finished'].forEach(name=>{$(name).hidden=name!==id;});window.scrollTo(0,0);}
function home(){if(window.speechSynthesis)window.speechSynthesis.cancel();$('world-list').replaceChildren();$('total-progress').textContent=`${new Set(completed).size} of ${worlds.length} adventures explored`;worlds.forEach(w=>{const b=document.createElement('button');b.type='button';b.className='world';const icon=document.createElement('span');icon.className='world-icon';icon.textContent=w.icon;const title=document.createElement('h3');title.textContent=w.name;const desc=document.createElement('p');desc.textContent=w.description;const bottom=document.createElement('span');bottom.className='world-bottom';bottom.textContent=`${w.questions.length} puzzles   ${completed.includes(w.id)?'✓ Explored':'Let’s play →'}`;b.append(icon,title,desc,bottom);b.addEventListener('click',()=>start(w));$('world-list').append(b);});show('home');}
function start(w){world=w;index=0;show('play');render();}
function render(){if(window.speechSynthesis)window.speechSynthesis.cancel();const item=world.questions[index];solved=false;$('step').textContent=`Puzzle ${index+1} of ${world.questions.length}`;$('progress-fill').style.width=`${index/world.questions.length*100}%`;$('world-icon').textContent=world.icon;$('world-title').textContent=world.name;$('question').textContent=item.q;$('prompt').textContent=item.prompt||'Choose the answer that fits best.';$('visual').textContent=item.visual;$('feedback').textContent='';$('next').hidden=true;$('answers').replaceChildren();item.answers.forEach((answer,i)=>{const b=document.createElement('button');b.className='answer';b.type='button';b.textContent=answer;b.addEventListener('click',()=>answerQuestion(i,b));$('answers').append(b);});}
function answerQuestion(choice,button){if(solved)return;const item=world.questions[index];if(choice!==item.correct){button.classList.add('wrong');$('feedback').textContent='Not quite—take another look and try again. You can do it!';return;}solved=true;button.classList.add('correct');Array.from($('answers').children).forEach(b=>{b.disabled=true;});$('feedback').textContent=`You got it! ${item.why}`;$('next').hidden=false;}
function next(){if(!solved)return;index++;if(index<world.questions.length){render();return;}if(!completed.includes(world.id)){completed.push(world.id);save();}$('finish-message').textContent=`You explored all ${world.questions.length} puzzles in ${world.name}. Every try helps your brain grow!`;show('finished');}
$('next').addEventListener('click',next);$('back').addEventListener('click',home);$('finish-home').addEventListener('click',home);$('replay').addEventListener('click',()=>start(world));$('read').addEventListener('click',()=>{if(!window.speechSynthesis||typeof SpeechSynthesisUtterance==='undefined'){$('feedback').textContent='Read aloud is not available in this browser. Ask a grown-up to read the question.';return;}window.speechSynthesis.cancel();const p=world.questions[index];window.speechSynthesis.speak(new SpeechSynthesisUtterance(`${p.q} ${p.prompt||''} Choices: ${p.answers.join(', ')}`));});
$('reset').addEventListener('click',()=>{$('reset-dialog').hidden=false;$('reset-cancel').focus();});$('reset-cancel').addEventListener('click',()=>{$('reset-dialog').hidden=true;$('reset').focus();});$('reset-confirm').addEventListener('click',()=>{completed=[];save();$('reset-dialog').hidden=true;home();$('reset').focus();});home();
