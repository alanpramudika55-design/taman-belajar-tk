const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

class El {
  constructor(tag) { this.tag = tag; this.children = []; this.listeners = {}; this.classes = new Set(); this.classList = { add: (...xs) => xs.forEach(x => this.classes.add(x)), remove: (...xs) => xs.forEach(x => this.classes.delete(x)) }; }
  set className(v) { this.classes = new Set(v.split(/\s+/)); }
  setAttribute(k, v) { (this.attrs ||= {})[k] = v; }
  set textContent(v) { this.text = v; this.children = []; }
  get textContent() { return this.text || ''; }
  append(...xs) { this.children.push(...xs); }
  appendChild(x) { this.children.push(x); return x; }
  replaceChildren(...xs) { this.children = [...xs]; }
  addEventListener(k, f) { this.listeners[k] = f; }
  click() { this.listeners.click?.(); }
}

const source = fs.readFileSync('app.js', 'utf8');
const start = source.indexOf('function renderKelinciLabirin()');
assert.equal(start, -1, 'Hari 28 rabbit maze is removed');
console.log('PASS: Hari 28 renderer has been removed.');
