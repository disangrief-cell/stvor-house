const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

test('editor opens all stages and saves apartment electrical points', () => {
  const elements = new Map(), storage = new Map();
  const element = () => ({
    innerHTML: '', textContent: '', dataset: {}, scrollTop: 0,
    addEventListener() {}, append() {}, remove() {}, setPointerCapture() {}
  });
  const document = {
    body: element(), addEventListener() {}, createElement: element,
    getElementById(id) { if (!elements.has(id)) elements.set(id, element()); return elements.get(id); },
    querySelector(s) { return s === '.sidebar' ? element() : null; }
  };
  const context = vm.createContext({
    document, window: { addEventListener() {}, innerWidth: 1200 },
    localStorage: {
      getItem: k => storage.get(k) || null,
      setItem: (k, v) => storage.set(k, String(v))
    },
    ResizeObserver: class { observe() {} disconnect() {} },
    setTimeout() {}, clearTimeout() {}, setInterval() {}, requestAnimationFrame() {},
    matchMedia: () => ({ matches: false }), console
  });
  vm.runInContext(fs.readFileSync('app.js', 'utf8'), context);
  vm.runInContext("current.kind='apartment'; normalize(); for(let i=0;i<6;i++)switchStage(i); switchStage(4); placeElectrical('spot',1,1);", context);
  assert.equal(vm.runInContext('floor.electrical.length', context), 1);
  assert.equal(vm.runInContext('floor.electrical[0].type', context), 'spot');
  assert.match(elements.get('app').innerHTML, /Электрика/);
  vm.runInContext("openModal('news'); closeModal();", context);
  assert.ok(storage.get('stvor-read-release'));
});
