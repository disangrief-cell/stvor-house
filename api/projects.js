// Shared, name-based project folders. Anyone who knows a folder name can open it.
const validFolder = value => typeof value === 'string' &&
  /^[\p{L}\p{N}_ -]{1,32}$/u.test(value.trim());

async function redis(command) {
  const url = process.env.STVORHOUSE_KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL;
  const token = process.env.STVORHOUSE_KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN;
  if (!url || !token) throw new Error('Storage unavailable');
  const response = await fetch(url.replace(/\/$/, ''), {
    method: 'POST',
    headers: { Authorization: 'Bearer ' + token, 'Content-Type': 'application/json' },
    body: JSON.stringify(command)
  });
  const data = await response.json();
  if (!response.ok || data.error) throw new Error('Storage unavailable');
  return data.result;
}

module.exports = async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  const reply = (status, data) => {
    res.statusCode = status;
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    res.end(JSON.stringify(data));
  };
  try {
    const url = new URL(req.url, 'http://localhost');
    let body;
    if (req.method === 'POST') {
      body = req.body;
      if (body === undefined) {
        let raw = '';
        for await (const chunk of req) {
          raw += chunk.toString();
          if (Buffer.byteLength(raw) > 800000) return reply(413, { error: 'Project too large' });
        }
        try { body = JSON.parse(raw); } catch { return reply(400, { error: 'Invalid JSON' }); }
      } else if (typeof body === 'string') {
        try { body = JSON.parse(body); } catch { return reply(400, { error: 'Invalid JSON' }); }
      }
    } else if (req.method !== 'GET') return reply(405, { error: 'Method not allowed' });
    const folder = req.method === 'GET' ? url.searchParams.get('folder') : body?.folder;
    if (!validFolder(folder)) return reply(400, { error: 'Invalid folder name' });
    const name = folder.trim().toLowerCase();
    const key = 'stvor:folder:' + name;
    if (req.method === 'GET') {
      const result = await redis(['HGETALL', key]);
      const values = Array.isArray(result) ? result.filter((_, i) => i % 2 === 1) : Object.values(result || {});
      const projects = values.map(value => {
        try { return typeof value === 'string' ? JSON.parse(value) : value; } catch { return null; }
      }).filter(Boolean);
      return reply(200, { projects });
    }
    const p = body?.project;
    if (!p || typeof p.id !== 'string' || !/^[a-z0-9]{5,60}$/i.test(p.id) ||
        typeof p.name !== 'string' || !Number.isFinite(p.width) || !Number.isFinite(p.depth) ||
        !Array.isArray(p.floors) || p.floors.length < 1 || p.floors.length > 4)
      return reply(400, { error: 'Invalid project' });
    const value = JSON.stringify({ ...p, group: name });
    if (Buffer.byteLength(value) > 800000) return reply(413, { error: 'Project too large' });
    await redis(['HSET', key, p.id, value]);
    return reply(200, { saved: true });
  } catch {
    return reply(503, { error: 'Cloud storage is unavailable' });
  }
};
