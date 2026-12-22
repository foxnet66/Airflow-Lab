const test = require('node:test');
const assert = require('node:assert/strict');
const {readFileSync} = require('node:fs');
const {join} = require('node:path');
const vm = require('node:vm');

const html = readFileSync(join(__dirname, '..', 'index.html'), 'utf8');
const worker = html.match(/<script type="text\/plain" id="worker">([\s\S]+?)<\/script>/)[1];
const main = html.match(/<script>([\s\S]+?)<\/script>/)[1];
const defaults = main.match(/const def=({[^}]*});/)[1];
new vm.Script(main);
const {simulate, optimize, def} = vm.runInThisContext(
  "(() => {\n" + worker + "\nreturn {simulate, optimize, def:" + defaults + "};})()"
);

function solve(settings = {}) {
  const r = simulate({...def, ...settings});
  assert.ok(Number.isFinite(r.flow));
  assert.equal(r.field.length, 3 * r.nx * r.ny * r.nz);
  assert.ok(r.field.every(Number.isFinite));
  assert.ok(Math.abs(r.qWin + r.qDoor) < Math.max(0.25, r.flow * 0.02));
  return r;
}

test('still air with no forcing gives zero velocity and zero net flow', () => {
  const r = solve({rpm: 0, wind: 0, ti: 28, to: 28});
  assert.equal(r.flow, 0);
  assert.ok(r.field.every(n => n === 0));
});

test('reversing the external wind reverses the window flux', () => {
  assert.ok(solve({rpm: 0, wind: 3, wd: 0}).qWin < 0);
  assert.ok(solve({rpm: 0, wind: 3, wd: 180}).qWin > 0);
});

test('the default room reproduces the near and far comparisons', () => {
  const inward = x => solve({x, angle: 0}).flow;
  const outward = x => solve({x, angle: 180}).flow;
  assert.ok(inward(0.6) > outward(0.6));
  assert.ok(inward(1.8) < outward(1.8));
});

test('extreme dimensions and rotated openings produce finite flows', () => {
  solve({L: 3, W: 2.5, H: 2.3, rpm: 1600, ti: 40, to: -10, wind: 4, tilt: 60, wd: 210});
  solve({L: 8, W: 6, H: 4.2, rpm: 1600, x: 7.8, y: 5.8, ti: 10, to: 45,
         angle: 190, tilt: -45, wind: 4, ww: 2, dw: 3, bed: false});
});

test('recommended position is feasible and verified on the live grid', () => {
  const {base, best, total} = optimize({...def}, () => {});
  assert.equal(total, 18);
  assert.ok(best.x >= 0.2 && best.x <= def.L - 0.2);
  assert.ok(best.y >= 0.2 && best.y <= def.W - 0.2);
  assert.ok(best.x < def.L * 0.5 - 0.19 || best.x > def.L * 0.84 + 0.19 ||
            best.y < def.W * 0.42 - 0.19);
  assert.ok(best.flow >= base);
  assert.equal(best.flow, solve({x: best.x, y: best.y}).flow);
});
