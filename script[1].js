// Mobile menu
const menu = document.getElementById('menu');
const nav = document.getElementById('nav');
menu.addEventListener('click', () => {
  menu.setAttribute('aria-expanded', nav.classList.toggle('open'));
});
nav.addEventListener('click', () => {
  nav.classList.remove('open');
  menu.setAttribute('aria-expanded', 'false');
});

// Publications (sample data: replace with your own)
const papers = [
  { title: 'Learning from small data in low-resource languages', area: 'Language', year: 2026 },
  { title: 'Reading complex documents with visual models', area: 'Vision', year: 2026 },
  { title: 'Teaching robot arms from five demonstrations', area: 'Robotics', year: 2025 },
  { title: 'Finding hidden failure modes before release', area: 'Safety', year: 2025 }
];
const list = document.getElementById('papers');
const search = document.getElementById('search');
let area = 'all';

function render() {
  const query = search.value.trim().toLowerCase();
  const found = papers.filter(p =>
    (area === 'all' || p.area === area) && p.title.toLowerCase().includes(query));
  list.innerHTML = found
    .map(p => `<li>${p.title}<span>${p.area}, ${p.year}</span></li>`)
    .join('');
  document.getElementById('empty').hidden = found.length > 0;
}
search.addEventListener('input', render);
document.getElementById('filters').addEventListener('click', e => {
  if (!e.target.dataset.area) return;
  area = e.target.dataset.area;
  document.querySelectorAll('#filters button').forEach(b =>
    b.setAttribute('aria-pressed', b === e.target));
  render();
});
render();

// Signup (demo only: connect to a server to save emails)
document.getElementById('signup').addEventListener('submit', e => {
  e.preventDefault();
  document.getElementById('message').textContent =
    'This is a demo form, so your email was not saved.';
  e.target.reset();
});

// Hero animation: points moving downhill, like a model training
const canvas = document.getElementById('field');
const ctx = canvas.getContext('2d');
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
let w, h, goal, dots, frame = 0;

function scatter() {
  dots = Array.from({ length: 90 }, () => ({ x: Math.random() * w, y: Math.random() * h }));
  frame = 0;
}
function resize() {
  w = canvas.width = canvas.clientWidth;
  h = canvas.height = canvas.clientHeight;
  goal = { x: w * 0.75, y: h * 0.35 };
  scatter();
  draw();
}
function draw() {
  ctx.clearRect(0, 0, w, h);
  ctx.strokeStyle = 'rgba(255,255,255,.18)';
  for (let r = 40; r < Math.max(w, h); r += 60) {
    ctx.beginPath();
    ctx.ellipse(goal.x, goal.y, r * 1.4, r, -0.4, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.fillStyle = '#ffc341';
  dots.forEach(d => ctx.fillRect(d.x, d.y, 4, 4));
}
function animate() {
  if (frame++ < 300) {
    dots.forEach(d => {
      d.x += (goal.x - d.x) * 0.01 + (Math.random() - 0.5) * 2;
      d.y += (goal.y - d.y) * 0.01 + (Math.random() - 0.5) * 2;
    });
    draw();
  }
  requestAnimationFrame(animate);
}
canvas.addEventListener('click', e => {
  goal = { x: e.offsetX, y: e.offsetY };
  scatter();
  draw();
});
addEventListener('resize', resize);
resize();
if (!still) animate();

// Research library (sample entries: replace with your own)
const library = {
  'Projects': [
    ['Many Voices', 'Building language models for Indian languages with limited training data.'],
    ['Clear Sight', 'Reading scanned forms, charts and handwriting.'],
    ['Safe Steps', 'Testing robot behavior in simulation before real trials.']
  ],
  'Blog': [
    ['Why small datasets still matter', 'Careful data selection can help when examples are scarce.'],
    ['How we test a model before release', 'A walk through our review steps, from stress tests to human checks.']
  ],
  'Datasets and tools': [
    ['Multilingual benchmark', 'Questions for comparing models across languages. Add your download link here.'],
    ['Evaluation toolkit', 'Scripts that score model answers. Add your code repository link here.']
  ],
  'Videos and talks': [
    ['Introduction to AI safety', 'A beginner-level lecture. Add your video link here.'],
    ['Robots that learn by watching', 'A seminar talk. Add your video link here.']
  ],
  'Events': [
    ['Summer research school', 'A workshop for students. Add dates and a registration link here.'],
    ['Monthly open seminar', 'Researchers present work in progress and take questions.']
  ]
};
const tabs = document.getElementById('tabs');
const items = document.getElementById('items');

function showTab(name) {
  items.innerHTML = library[name]
    .map(([title, text]) => `<details><summary>${title}</summary><p>${text}</p></details>`)
    .join('');
  [...tabs.children].forEach(b => b.setAttribute('aria-pressed', b.textContent === name));
}
Object.keys(library).forEach(name => {
  const button = document.createElement('button');
  button.textContent = name;
  button.addEventListener('click', () => showTab(name));
  tabs.appendChild(button);
});
showTab('Projects');
