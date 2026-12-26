const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

test('electrical points snap to walls and render on each floor', () => {
  const app = fs.readFileSync('app.js', 'utf8');
  const types = app.slice(app.indexOf('const electricalTypes='), app.indexOf('const releaseNotes='));
  const position = app.slice(app.indexOf('function electricalPosition('), app.indexOf('function placeElectrical('));
  const geometry = app.slice(app.indexOf('function electrical3d('), app.indexOf('const wallNames='));
  let boxes = 0, faces = 0;
  const context = vm.createContext({
    current: { width: 12, depth: 9 },
    floor: { thick: .25, height: 2.8, electrical: [] },
    partitionSegments: () => [{ axis: 'x', at: 0, start: -4, end: 4 }],
    box() { boxes++; }, face() { faces++; }
  });
  vm.runInContext(types + position + geometry, context);
  const pos = (type, x, z) => vm.runInContext('electricalPosition(' + JSON.stringify(type) + ',' + x + ',' + z + ')', context);
  assert.equal(pos('socket', 0.4, 1).axis, 'x');
  assert.equal(pos('socket', 0.4, 1).x, .125);
  assert.equal(pos('socket', 2, 1), null);
  assert.equal(pos('spot', 2, 1).x, 2);
  assert.equal(pos('spot', 20, 1), null);
  for (const type of ['chandelier','spot','panel','sconce','socket','switch']) {
    context.floor.electrical = [{ type, x: .125, z: 1, height: 1, axis: 'x', side: 1 }];
    vm.runInContext('electrical3d()', context);
  }
  assert.ok(boxes > 0 && faces > 0);
});
