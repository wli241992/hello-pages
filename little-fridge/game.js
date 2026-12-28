'use strict';

const levels = [
  { title: 'A fresh start', categories: ['Fruit', 'Drinks'], items: [['🍎', 'Apple', 'Fruit'], ['🥛', 'Milk', 'Drinks'], ['🍊', 'Orange', 'Fruit'], ['🧃', 'Juice', 'Drinks'], ['🍓', 'Strawberry', 'Fruit'], ['💧', 'Water', 'Drinks']] },
  { title: 'The weekly shop', categories: ['Fruit', 'Vegetables', 'Drinks'], items: [['🥕', 'Carrot', 'Vegetables'], ['🍋', 'Lemon', 'Fruit'], ['🥛', 'Milk', 'Drinks'], ['🥦', 'Broccoli', 'Vegetables'], ['🍇', 'Grapes', 'Fruit'], ['🧃', 'Juice', 'Drinks'], ['🥒', 'Cucumber', 'Vegetables'], ['🍐', 'Pear', 'Fruit']] },
  { title: 'Everything in its place', categories: ['Vegetables', 'Dairy', 'Treats'], items: [['🧀', 'Cheese', 'Dairy'], ['🍰', 'Cake', 'Treats'], ['🥬', 'Lettuce', 'Vegetables'], ['🧈', 'Butter', 'Dairy'], ['🍪', 'Cookie', 'Treats'], ['🌽', 'Corn', 'Vegetables'], ['🍨', 'Ice cream', 'Treats'], ['🥛', 'Milk', 'Dairy'], ['🫑', 'Pepper', 'Vegetables']] },
  { title: 'A colorful harvest', categories: ['Fruit', 'Vegetables', 'Dairy'], items: [['🍅','Tomato','Vegetables'],['🍉','Watermelon','Fruit'],['🧀','Cheese','Dairy'],['🥑','Avocado','Fruit'],['🥕','Carrot','Vegetables'],['🥛','Milk','Dairy'],['🍑','Peach','Fruit'],['🥦','Broccoli','Vegetables'],['🧈','Butter','Dairy']] },
  { title: 'Picnic preparations', categories: ['Drinks', 'Fruit', 'Treats'], items: [['🍪','Cookie','Treats'],['🍓','Strawberry','Fruit'],['🧃','Juice','Drinks'],['🍰','Cake','Treats'],['🍌','Banana','Fruit'],['💧','Water','Drinks'],['🍫','Chocolate','Treats'],['🍇','Grapes','Fruit'],['🥤','Smoothie','Drinks']] },
  { title: 'The big tidy', categories: ['Fruit', 'Vegetables', 'Dairy', 'Drinks'], items: [['🍎','Apple','Fruit'],['🥕','Carrot','Vegetables'],['🧀','Cheese','Dairy'],['🧃','Juice','Drinks'],['🍊','Orange','Fruit'],['🥦','Broccoli','Vegetables'],['🥛','Milk','Dairy'],['💧','Water','Drinks'],['🍓','Strawberry','Fruit'],['🥒','Cucumber','Vegetables'],['🧈','Butter','Dairy'],['🥤','Smoothie','Drinks']] }
];

// Later rounds require planning the order of items as well as their category.
const extraRounds = [
  ['Market morning', ['Fruit', 'Vegetables', 'Drinks']],
  ['A little planning', ['Fruit', 'Vegetables', 'Dairy']],
  ['Snack attack', ['Fruit', 'Drinks', 'Treats']],
  ['Fresh and crisp', ['Vegetables', 'Dairy', 'Treats']],
  ['The corner shop', ['Fruit', 'Vegetables', 'Drinks', 'Treats']],
  ['Lunch for friends', ['Fruit', 'Vegetables', 'Dairy', 'Drinks']],
  ['Backwards day', ['Fruit', 'Vegetables', 'Dairy']],
  ['Dinner party', ['Vegetables', 'Dairy', 'Drinks', 'Treats']],
  ['The busy fridge', ['Fruit', 'Vegetables', 'Dairy', 'Treats']],
  ['Weekend shopping', ['Fruit', 'Vegetables', 'Drinks', 'Treats']],
  ['Full shelves', ['Fruit', 'Vegetables', 'Dairy', 'Drinks']],
  ['The grand tidy', ['Fruit', 'Vegetables', 'Dairy', 'Drinks', 'Treats']]
];
const catalog = {
  Fruit: [['🍎','Apple'],['🍌','Banana'],['🍇','Grapes'],['🍋','Lemon'],['🍊','Orange'],['🍐','Pear'],['🍓','Strawberry'],['🍉','Watermelon']],
  Vegetables: [['🥦','Broccoli'],['🥕','Carrot'],['🌽','Corn'],['🥒','Cucumber'],['🥬','Lettuce'],['🫑','Pepper'],['🍅','Tomato']],
  Dairy: [['🧈','Butter'],['🧀','Cheese'],['🍦','Cream'],['🥛','Milk'],['🥣','Yogurt']],
  Drinks: [['☕','Coffee'],['🧃','Juice'],['🥤','Smoothie'],['🍵','Tea'],['💧','Water']],
  Treats: [['🍰','Cake'],['🍫','Chocolate'],['🍪','Cookie'],['🍩','Donut'],['🍮','Pudding']]
};
extraRounds.forEach(([title, categories], round) => {
  const items = [];
  categories.forEach((category, categoryIndex) => {
    const choices = catalog[category];
    const count = 3 + (round >= 4 ? 1 : 0);
    for (let i = 0; i < count; i++) {
      const [emoji, name] = choices[(round + categoryIndex + i) % choices.length];
      items.push([emoji, name, category]);
    }
  });
  // Interleave categories so each basket contains a mix.
  items.sort((a, b) => a[1].length - b[1].length || a[1].localeCompare(b[1]));
  levels.push({ title, categories, items, order: round >= 6 ? 'descending' : 'ascending' });
});

const $ = id => document.getElementById(id);
const STORAGE_KEY = 'little-fridge-progress-v1';
function loadProgress() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (!saved || !Number.isInteger(saved.level) || saved.level < 0 || saved.level >= levels.length || !Array.isArray(saved.placed)) return null;
    const ids = saved.placed;
    if (new Set(ids).size !== ids.length || ids.some(id => !Number.isInteger(id) || id < 0 || id >= levels[saved.level].items.length)) return null;
    return saved;
  } catch (_) { return null; }
}
let savedProgress = loadProgress();
let levelIndex = savedProgress ? savedProgress.level : 0;
let selected = null;
let mistakes = 0;
let hintsUsed = 0;
let remaining = [];
let sorted = {};

function startLevel(restore = false) {
  const level = levels[levelIndex];
  remaining = level.items.map((item, id) => ({ id, emoji: item[0], name: item[1], category: item[2] }));
  sorted = Object.fromEntries(level.categories.map(category => [category, []]));
  if (restore && savedProgress) {
    for (const id of savedProgress.placed) {
      const item = remaining.find(entry => entry.id === id);
      sorted[item.category].push(item);
      remaining = remaining.filter(entry => entry.id !== id);
    }
  }
  mistakes = restore && Number.isInteger(savedProgress?.mistakes) && savedProgress.mistakes >= 0 ? savedProgress.mistakes : 0;
  hintsUsed = restore && Number.isInteger(savedProgress?.hintsUsed) && savedProgress.hintsUsed >= 0 ? savedProgress.hintsUsed : 0;
  selected = null;
  $('complete').hidden = true;
  $('feedback').textContent = 'Take your time. There’s no rush here. ✨';
  render();
  if (!remaining.length) showComplete();
  saveProgress();
}

function saveProgress() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify({ level: levelIndex, placed: Object.values(sorted).flat().map(item => item.id), mistakes, hintsUsed })); } catch (_) { /* The game still works if storage is disabled. */ }
}

function render() {
  const level = levels[levelIndex];
  $('level-label').textContent = `LEVEL ${levelIndex + 1} OF ${levels.length}`;
  $('level-title').textContent = level.title;
  $('instruction').textContent = level.order
    ? `Sort each shelf ${level.order === 'ascending' ? 'A → Z' : 'Z → A'} by item name. Pick an item, then its shelf.`
    : 'Pick an item, then tap its matching shelf. Your progress is saved on this device.';
  $('challenge').textContent = level.order ? `SHELF ORDER · ${level.order === 'ascending' ? 'A → Z' : 'Z → A'}` : 'SORT BY CATEGORY';
  $('score').textContent = `Mistakes: ${mistakes} · Hints: ${hintsUsed}`;
  $('items').replaceChildren();
  remaining.forEach(item => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = `item${selected === item.id ? ' selected' : ''}`;
    button.setAttribute('aria-pressed', String(selected === item.id));
    const emoji = document.createElement('span');
    emoji.className = 'emoji'; emoji.textContent = item.emoji; emoji.setAttribute('aria-hidden', 'true');
    const name = document.createElement('span'); name.className = 'name'; name.textContent = item.name;
    button.append(emoji, name);
    button.addEventListener('click', () => { selected = item.id; $('feedback').textContent = `${item.name} picked up. Choose a shelf!`; render(); });
    $('items').append(button);
  });
  $('shelves').replaceChildren();
  level.categories.forEach(category => {
    const shelf = document.createElement('button'); shelf.type = 'button'; shelf.className = 'shelf';
    shelf.setAttribute('aria-label', `${category} shelf, ${sorted[category].length} items`);
    const label = document.createElement('strong'); label.textContent = category.toUpperCase();
    const contents = document.createElement('span'); contents.className = 'shelf-items';
    contents.textContent = sorted[category].map(item => item.emoji).join(' ');
    shelf.append(label, contents);
    shelf.addEventListener('click', () => placeItem(category));
    $('shelves').append(shelf);
  });
  const count = level.items.length - remaining.length;
  $('progress-text').textContent = `${count} of ${level.items.length} items put away`;
  $('progress-bar').style.width = `${count / level.items.length * 100}%`;
}

function placeItem(category) {
  const item = remaining.find(entry => entry.id === selected);
  if (!item) { $('feedback').textContent = 'First, pick an item from the basket.'; return; }
  if (item.category !== category) {
    mistakes++; saveProgress(); render();
    $('feedback').textContent = `Not quite! ${item.name} belongs on a different shelf. Try again.`; return;
  }
  const order = levels[levelIndex].order;
  if (order) {
    const choices = remaining.filter(entry => entry.category === category).sort((a, b) => a.name.localeCompare(b.name));
    const expected = order === 'ascending' ? choices[0] : choices[choices.length - 1];
    if (item.id !== expected.id) {
      mistakes++; saveProgress(); render();
      $('feedback').textContent = `${item.name} belongs here, but another ${category.toLowerCase()} item comes first ${order === 'ascending' ? 'A → Z' : 'Z → A'}.`;
      return;
    }
  }
  sorted[category].push(item);
  remaining = remaining.filter(entry => entry.id !== item.id);
  selected = null;
  $('feedback').textContent = `Lovely! ${item.name} is right at home. ✨`;
  render();
  saveProgress();
  if (!remaining.length) showComplete();
}

function showComplete() {
    const last = levelIndex === levels.length - 1;
    $('complete-title').textContent = last ? 'You did it!' : 'Looking good!';
    const stars = mistakes === 0 && hintsUsed === 0 ? '★★★' : mistakes <= 2 && hintsUsed <= 1 ? '★★☆' : '★☆☆';
    $('complete-description').textContent = `${stars}  ·  ${mistakes} mistakes, ${hintsUsed} hints. ${last ? 'You finished every level!' : 'Everything is right where it belongs.'}`;
    $('next').textContent = last ? 'Play again ↻' : 'Next level →';
    $('complete').hidden = false;
}

$('hint').addEventListener('click', () => {
  if (!remaining.length) return;
  const item = remaining.find(entry => entry.id === selected);
  if (!item) { $('feedback').textContent = 'Pick an item first, then ask for a hint.'; return; }
  hintsUsed++; saveProgress(); render();
  const choices = remaining.filter(entry => entry.category === item.category).sort((a, b) => a.name.localeCompare(b.name));
  const order = levels[levelIndex].order;
  const next = order === 'descending' ? choices[choices.length - 1] : choices[0];
  $('feedback').textContent = order && item.id !== next.id
    ? `${item.name} belongs on ${item.category}. Put ${next.name} there first.`
    : `${item.name} belongs on the ${item.category} shelf.`;
});
$('restart').addEventListener('click', () => startLevel());
$('next').addEventListener('click', () => { levelIndex = (levelIndex + 1) % levels.length; startLevel(); });
startLevel(true);
