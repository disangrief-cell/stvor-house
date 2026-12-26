const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

test('all furniture has detailed plan symbols and rotated 3D geometry', () => {
  const app = fs.readFileSync('app.js', 'utf8');
  const types = app.slice(app.indexOf('const furnitureTypes='), app.indexOf('const projectGroups='));
  const geometry = app.slice(app.indexOf('function furniture3d(){'), app.indexOf('const wallNames='));
  const boxes = [];
  const context = vm.createContext({
    floor: { furniture: [] },
    box(...args) { boxes.push(args); }, face() {}
  });
  vm.runInContext(types + geometry, context);
  for (const type of ['bed', 'sofa', 'table', 'kitchen', 'bath', 'wardrobe']) {
    const parts = vm.runInContext('furniturePlanParts(' + JSON.stringify(type) + ')', context);
    assert.ok(parts.length > 1, type);
    for (let rot = 0; rot < 4; rot++) {
      boxes.length = 0;
      context.floor.furniture = [{ type, x: 2, z: 3, rot }];
      vm.runInContext('furniture3d()', context);
      assert.ok(boxes.length > 2, type);
      for (const b of boxes) {
        assert.ok(b.slice(0, 6).every(Number.isFinite), type);
        assert.ok(b[3] > b[0] && b[4] > b[1] && b[5] > b[2], type);
      }
    }
  }
});
