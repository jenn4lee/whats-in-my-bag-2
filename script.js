const $ = (id) => document.getElementById(id);
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const sparkle = new Audio('sparkle.wav');
const spill = new Audio('spill.mp3');
function play(sound) {
  sound.currentTime = 0;
  sound.play().catch(() => {});
}

const frames = document.querySelectorAll('.frame');
const walk = new Audio('walk.wav');    
const crash = new Audio('crash.wav');   


function placeHotspot() {
  const scale = Math.max(innerWidth / 1672, innerHeight / 941);
  const offsetX = (innerWidth - 1672 * scale) * 0.15;
  const offsetY = (innerHeight - 941 * scale) * 0.85;
  const help = $('help').style;
  help.left = offsetX + 0 * scale + 'px';        
  help.top = offsetY + 545 * scale + 'px';
  help.width = 730 * scale + 'px';
  help.height = (900 - 545) * scale + 'px';
}
window.addEventListener('resize', placeHotspot);
placeHotspot();

async function runIntro() {
  play(walk);                               

  await sleep(1000);
  frames[1].classList.add('on');            
  await sleep(900);
  frames[2].classList.add('on');            
  walk.pause();
  play(crash);
  $('stage').classList.add('shake');
  await sleep(1300);
  $('help').classList.add('show');          
}

$('help').addEventListener('click', () => {
  play(spill);                              
  $('intro').classList.add('hidden');
  $('bag').classList.remove('hidden');
  document.querySelectorAll('.item').forEach((btn) => {   
    btn.classList.add('spill');
    btn.addEventListener('animationend', () => btn.classList.remove('spill'), { once: true });
  });
});

// ---------- scene 2: build the pile from items.js ----------
ITEMS.forEach((item, i) => {
  const btn = document.createElement('button');
  btn.className = 'item';
  btn.setAttribute('aria-label', item.name);
  btn.style.setProperty('--x', item.x);
  btn.style.setProperty('--y', item.y);
  btn.style.setProperty('--w', item.w);
  btn.style.setProperty('--rot', item.rot + 'deg');
  btn.style.setProperty('--i', i);         
  btn.innerHTML = `<img src="${item.img}" alt="">`;
  btn.addEventListener('click', () => openItem(item, btn));
  $('area').appendChild(btn);
});

const TYPE_SPEED = 10;   
let currentRun = 0;      
const seen = new Set();

async function type(el, text, cursorEl, run) {
  cursorEl.classList.add('typing');
  for (const letter of text) {
    if (run !== currentRun) return false;
    el.textContent += letter;
    await sleep(TYPE_SPEED);
  }
  cursorEl.classList.remove('typing');
  return true;
}

async function openItem(item, btn) {
  play(sparkle);
  const run = ++currentRun;

  document.querySelectorAll('.item').forEach((b) => b.classList.remove('selected'));
  void btn.offsetWidth;
  btn.classList.add('selected', 'seen');

  $('hint').hidden = true;
  $('card').classList.add('show');
  $('name').classList.remove('typing');
  $('name').textContent = '';
  $('lines').innerHTML = '';
  $('spot').src = item.img;
  $('spot').classList.remove('pop');
  void $('spot').offsetWidth;
  $('spot').classList.add('pop');

  seen.add(item.id);
  $('count').textContent = `${seen.size} / ${ITEMS.length} found`;

  // type the name, then each line: bold label first, then the text
  if (!(await type($('name'), item.name, $('name'), run))) return;
  for (const [label, text] of item.info) {
    const p = document.createElement('p');
    const b = document.createElement('b');
    const span = document.createElement('span');
    p.append(b, span);
    $('lines').appendChild(p);
    if (!(await type(b, label + ': ', p, run))) return;
    if (!(await type(span, text, p, run))) return;
  }
  if (seen.size === ITEMS.length) $('count').textContent += ' (that\'s everything in the bag)';
}

$('play').addEventListener('click', () => {
  $('play').classList.add('gone');
  runIntro();
});
