const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

test('offline shell is precached and navigation falls back without caching API', async () => {
  const handlers = {}, entries = new Map(), scope = 'https://example.test/';
  const cache = { async addAll(requests) {
    for (const request of requests) entries.set(request.url, 'cached:' + request.url);
  }};
  const self = {
    registration: { scope }, location: new URL(scope),
    addEventListener(name, fn) { handlers[name] = fn; },
    async skipWaiting() {}, clients: { async claim() {} }
  };
  const caches = {
    async open() { return cache; },
    async keys() { return ['stvor-house-shell-v3']; },
    async delete() {},
    async match(request) { return entries.get(String(request.url || request)); }
  };
  vm.runInNewContext(fs.readFileSync('sw.js', 'utf8'), {
    self, caches, URL, Request, Response, fetch: async () => { throw Error('offline'); }
  });
  let task;
  handlers.install({ waitUntil(p) { task = p; } });
  await task;
  for (const file of ['/', '/app.js', '/styles.css', '/manifest.webmanifest', '/icon-192.png', '/icon-512.png'])
    assert.ok(entries.has(new URL(file, scope).href), file);
  handlers.fetch({ request: { method: 'GET', mode: 'navigate', url: scope },
    respondWith(p) { task = p; } });
  assert.equal(await task, 'cached:' + scope);
  let intercepted = false;
  handlers.fetch({ request: { method: 'GET', mode: 'cors', url: scope + 'api/projects' },
    respondWith() { intercepted = true; } });
  assert.equal(intercepted, false);
});
