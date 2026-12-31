const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

class El {
  constructor(tag) {
    this.tag = tag; this.children = []; this.listeners = {}; this.attrs = {}; this.disabled = false; this.style = {};
    this.classes = new Set(); this.classList = {
      add: (...xs) => xs.forEach(x => this.classes.add(x)),
      remove: (...xs) => xs.forEach(x => this.classes.delete(x)),
      contains: x => this.classes.has(x)
    };
  }
  set className(v) { this.classes = new Set(v.split(/\s+/)); }
  setAttribute(k, v) { this.attrs[k] = v; }
  set textContent(v) { this.text = v; this.children = []; }
  get textContent() { return this.text || ''; }
  append(...xs) { this.children.push(...xs); }
  appendChild(x) { this.children.push(x); return x; }
  replaceChildren(...xs) { this.children = [...xs]; }
  addEventListener(k, f) { this.listeners[k] = f; }
  insertBefore(node, before) { const i = this.children.indexOf(before); this.children.splice(i < 0 ? this.children.length : i, 0, node); node.parent = this; }
  remove() { if (this.parent) this.parent.children = this.parent.children.filter(x => x !== this); }
  querySelector(selector) { return this.children.find(x => selector === '.maze-bintang-lanjut' && x.classes.has('maze-bintang-lanjut')) || null; }
  click() { this.listeners.click?.({ target: this, preventDefault() {} }); }
  get isConnected() { return true; }
}

const src = fs.readFileSync('app.js', 'utf8');
assert(src.includes("{ hari: 29, id: 'maze_bintang'"), 'day 29 metadata exists');
assert(src.includes("item.id === 'maze_bintang') renderMazeBintang()"), 'day 29 dispatch exists');
const start = src.indexOf('function renderMazeBintang()');
const end = src.indexOf('\nfunction renderHewanBerbahaya()', start);
assert(start >= 0 && end > start, 'maze renderer exists');
const area = new El('div'), preview = new El('p');
let stars = 0;
const doc = { createElement: tag => new El(tag), addEventListener() {}, removeEventListener() {} };
const ctx = { elGameArea: area, elPreview: preview, document: doc, bicara: (_s, done) => done?.(), klaimBintang: () => stars++, console };
vm.createContext(ctx);
vm.runInContext(src.slice(start, end) + '\nrenderMazeBintang();', ctx);
const panel = area.children.find(x => x.classes.has('maze-bintang-panel'));
assert(panel, 'maze panel renders');
const label = panel.children[0], board = panel.children[1], controls = panel.children[2], reset = panel.children[3], status = panel.children[4];
assert.equal(board.children.length, 49, '7x7 board renders');
const buttons = Object.fromEntries(controls.children.map(b => [b.textContent, b]));
buttons['⬅️'].click();
assert.match(status.textContent, /Terhalang/, 'wall collision reports and blocks');
assert(board.children[42].classes.has('maze-bintang-pemain'), 'player remains at start after collision');

const routes = [
  ['⬆️','⬆️','⬆️','⬆️','⬆️','⬆️','➡️','➡️','➡️','➡️','➡️','➡️'],
  ['⬆️','⬆️','⬆️','⬆️','⬆️','⬆️','⬅️','⬅️'],
  ['➡️','➡️','⬆️','⬆️','⬆️','⬆️','⬆️','➡️','➡️','➡️','⬇️','⬇️','⬇️','⬅️'],
  ['⬆️','⬆️','⬆️','⬆️','⬆️','⬆️','⬅️','⬅️','⬇️','⬇️','⬇️','⬅️','⬅️'],
  ['➡️','➡️','➡️','⬆️','⬆️','⬅️','⬅️','⬇️','⬇️','⬇️','⬆️','⬆️','⬆️','➡️','➡️','➡️','➡️','⬇️','⬇️','⬇️','⬇️','⬇️','⬅️','⬅️','⬇️','⬇️','⬅️','⬅️']
];
const routeIndices = [
  [42,35,28,21,14,7,0,1,2,3,4,5,6],
  [48,41,34,27,20,13,6,5,4],
  [42,43,44,37,30,23,16,9,10,11,12,19,26,33,32],
  [48,41,34,27,20,13,6,5,4,11,10],
  [21,22,23,24,17,10,11,12,19,26,33,40,39,38,37,36,43,44,45,46]
];
const wallsBase = new Set([8,10,12,15,18,20,22,24,26,29,31,33,36,38,40,43,45,47]);
const dead = [[29,30,37,44,22,23],[35,36,37,9,16,23],[1,2,3,4,5,6,38,39,40,41],[35,36,37,9,16,23,12,19],[7,8,9,14,15,16,28,29,30]];
routeIndices.forEach((route, i) => {
  const allowed = new Set([...route, ...dead[i]]);
  const walls = new Set([...wallsBase].filter(cell => !allowed.has(cell)));
  assert.equal(route[0], [42,48,42,48,21][i]);
  assert.equal(route.at(-1), [6,4,32,10,46][i]);
  for (let j = 1; j < route.length; j++) {
    const a = route[j-1], b = route[j];
    assert.equal(Math.abs(a % 7 - b % 7) + Math.abs(Math.floor(a/7) - Math.floor(b/7)), 1, `level ${i+1} route adjacency ${j}`);
    assert(!walls.has(b), `level ${i+1} route crosses wall ${b}`);
  }
});
for (let level = 0; level < routes.length; level++) {
  if (level === 0) reset.click();
  if (level) {
    const levelNext = panel.children.find(x => x.classes.has('maze-bintang-lanjut'));
    assert(levelNext, `next-level control exists after level ${level}`);
    levelNext.click();
  }
  assert.match(label.textContent, new RegExp(`Level ${level + 1} dari 5`));
  for (const arrow of routes[level]) buttons[arrow].click();
  if (level < 4) {
    assert.match(status.textContent, /Level .* selesai/, `level ${level + 1} completes`);
  } else {
    assert.match(status.textContent, /Semua 5 level selesai/, 'final result is shown');
  }
}
assert.equal(stars, 1, 'one star is claimed after all five levels');
console.log('PASS: maze renders, blocks walls, resets, completes all five levels, and awards one star.');
