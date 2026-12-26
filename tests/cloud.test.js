const test = require('node:test');
const assert = require('node:assert/strict');
const handler = require('../api/projects.js');

test('shared folders save and load projects through storage', async () => {
  const previousFetch = global.fetch;
  const previousUrl = process.env.UPSTASH_REDIS_REST_URL;
  const previousToken = process.env.UPSTASH_REDIS_REST_TOKEN;
  const db = new Map();
  process.env.UPSTASH_REDIS_REST_URL = 'https://storage.example';
  process.env.UPSTASH_REDIS_REST_TOKEN = 'test';
  global.fetch = async (_, options) => {
    const [command, key, id, value] = JSON.parse(options.body);
    if (!db.has(key)) db.set(key, new Map());
    const folder = db.get(key);
    let result;
    if (command === 'HSET') { folder.set(id, value); result = 1; }
    else if (command === 'HGETALL') result = [...folder.entries()].flat();
    else throw new Error('Unexpected command');
    return { ok: true, json: async () => ({ result }) };
  };
  const call = async (method, url, body) => {
    const response = { setHeader() {}, end(value) { this.body = JSON.parse(value); } };
    await handler({ method, url, body }, response);
    return response;
  };
  try {
    const project = { id: 'abc123', name: 'House', width: 12, depth: 9, floors: [{}] };
    assert.equal((await call('POST', '/api/projects', { folder: 'Test', project })).statusCode, 200);
    const result = await call('GET', '/api/projects?folder=test');
    assert.equal(result.body.projects[0].name, 'House');
    assert.equal((await call('GET', '/api/projects?folder=other')).body.projects.length, 0);
    assert.equal((await call('GET', '/api/projects?folder=')).statusCode, 400);
  } finally {
    global.fetch = previousFetch;
    if (previousUrl === undefined) delete process.env.UPSTASH_REDIS_REST_URL;
    else process.env.UPSTASH_REDIS_REST_URL = previousUrl;
    if (previousToken === undefined) delete process.env.UPSTASH_REDIS_REST_TOKEN;
    else process.env.UPSTASH_REDIS_REST_TOKEN = previousToken;
  }
});
