import test from 'node:test';
import assert from 'node:assert/strict';
import { DatabaseSync } from 'node:sqlite';
import worker from '../workers/mottameister-services-api/src/index.js';
test('home report requires auth, separates visitor, visit and click, and excludes duplicates', async () => {
  const sql = new DatabaseSync(':memory:');
  const DB = {
    prepare(text) {
      return {
        bind(...args) {
          this.args = args;
          return this;
        },
        run() {
          return sql.prepare(text).run(...this.args);
        },
        all() {
          return { results: sql.prepare(text).all(...(this.args || [])) };
        },
      };
    },
    batch(queries) {
      return queries.map((q) => q.all());
    },
  };
  const url = 'https://example.org/api/analytics/home?from=2026-05-01&to=2026-05-02';
  const send = (options) => worker.fetch(new Request(url, options), { DB, SHOP_ADMIN_TOKEN: 'test-only' });
  assert.equal((await send()).status, 401);
  const post = (id, action, page = 'a', source = 'Instagram') =>
    send({
      method: 'POST',
      headers: { origin: 'https://www.mottameister.xyz' },
      body: JSON.stringify({
        id: id.repeat(32),
        action,
        page: page.repeat(32),
        visitor: 'c'.repeat(32),
        source,
        device: 'Celular',
      }),
    });
  assert.equal((await post('1', 'bad')).status, 400);
  for (const row of [
    ['1', 'view'],
    ['2', 'YouTube'],
    ['2', 'YouTube'],
    ['3', 'YouTube · Lives'],
    ['4', 'view', 'b', 'Google'],
    ['5', 'RAGNOK 88', 'b', 'Google'],
  ])
    assert.equal((await post(...row)).status, 200);
  sql.exec("UPDATE home_events SET day=CASE WHEN page LIKE 'a%' THEN '2026-05-01' ELSE '2026-05-02' END");
  const data = await (await send({ headers: { authorization: 'Bearer test-only' } })).json();
  assert.deepEqual(data.totals, { visitors: 1, visits: 2, clicks: 3, youtube: 2, viewers: 1, converted: 1 });
  assert.equal(data.daily.length, 2);
  assert.equal(data.origins.find((o) => o.source === 'Instagram').converted, 1);
  assert.equal(data.ranking.length, 3);
  assert.equal(JSON.stringify(data).includes('c'.repeat(32)), false);
  sql.close();
});

import { originFor } from '../src/tracking.js';
test('attribution supports bio, Instagram app, redirects and missing sources', () => {
  assert.equal(originFor('?utm_source=instagram&utm_medium=bio', '', ''), 'Instagram');
  assert.equal(originFor('', 'https://l.instagram.com/', ''), 'Instagram');
  assert.equal(originFor('', '', 'Mozilla Instagram 342.0'), 'Instagram');
  assert.equal(originFor('', 'https://www.google.com.br/', ''), 'Google');
  assert.equal(originFor('', 'https://notinstagram.com/', ''), 'Outros');
  assert.equal(originFor('', '', ''), 'Direto / desconhecido');
});
