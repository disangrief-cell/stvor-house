const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

test('two fingers zoom without rotating and lifting does not start a drag', () => {
  const source = fs.readFileSync('app.js', 'utf8');
  const setup = source.slice(source.indexOf('function setupCanvas(){'), source.indexOf('function updateZoom()'));
  const handlers = {};
  const canvas = {
    addEventListener(name, fn) { handlers[name] = fn; },
    getBoundingClientRect() { return { left: 0, top: 0 }; },
    setPointerCapture() {}
  };
  const context = vm.createContext({
    canvas, current: { floors: [{}] }, mode: '3d', yaw: 0, tilt: .5,
    clone: x => JSON.parse(JSON.stringify(x)), bindFloor() {},
    scheduleDraw() {}, updateZoom() {}, matchMedia: () => ({ matches: true })
  });
  vm.runInContext('let zoom=1;' + setup + ';setupCanvas();', context);
  const touch = (id, x, y, primary = false) => ({
    pointerId: id, pointerType: 'touch', isPrimary: primary, button: 0, clientX: x, clientY: y
  });
  handlers.pointerdown(touch(1, 0, 0, true));
  handlers.pointerdown(touch(2, 100, 0));
  handlers.pointermove(touch(2, 200, 0));
  assert.equal(vm.runInContext('zoom', context), 2);
  assert.equal(context.yaw, 0);
  handlers.pointerup(touch(2, 200, 0));
  handlers.pointermove(touch(1, 40, 0, true));
  assert.equal(context.yaw, 0);
  handlers.pointerup(touch(1, 40, 0, true));
});
