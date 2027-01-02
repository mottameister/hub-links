import { buttons, sources, devices } from './home-events.js';

function check(valid) {
  if (!valid) throw Object.assign(new Error('Dados inválidos.'), { statusCode: 400 });
}

let ready = false;
async function init(db) {
  if (ready) return;
  await db.batch([
    db.prepare(`CREATE TABLE IF NOT EXISTS home_events (
      id TEXT PRIMARY KEY, page TEXT NOT NULL, visitor TEXT NOT NULL,
      source TEXT NOT NULL, device TEXT NOT NULL, action TEXT NOT NULL,
      day TEXT NOT NULL DEFAULT (date('now','-3 hours'))
    )`),
    db.prepare('CREATE INDEX IF NOT EXISTS home_event_dates ON home_events(day)'),
  ]);
  ready = true;
}

export async function record(db, event) {
  const { id, page, visitor, source, device, action } = event || {};
  check([id, page, visitor].every((value) => typeof value === 'string' && /^[a-f0-9]{32}$/.test(value)));
  check(
    sources.includes(source) && devices.includes(device) && (action === 'view' || buttons.includes(action)),
  );
  await init(db);
  await db
    .prepare('INSERT OR IGNORE INTO home_events(id,page,visitor,source,device,action) VALUES(?,?,?,?,?,?)')
    .bind(id, page, visitor, source, device, action)
    .run();
  return { ok: true };
}

export async function report(db, params) {
  const from = params.get('from'),
    to = params.get('to');
  check(
    [from, to].every(
      (d) =>
        /^\d{4}-\d{2}-\d{2}$/.test(d) &&
        Number.isFinite(Date.parse(d)) &&
        new Date(d).toISOString().startsWith(d),
    ),
  );
  check(from <= to && Date.parse(to) - Date.parse(from) < 366 * 86400000);
  await init(db);
  // Distinct page IDs keep repeated clicks from inflating the conversion rate.
  const metrics = `COUNT(DISTINCT visitor) visitors, COUNT(DISTINCT page) visits,
    COUNT(CASE WHEN action!='view' THEN 1 END) clicks,
    COUNT(CASE WHEN action IN ('YouTube','YouTube · Lives') THEN 1 END) youtube,
    COUNT(DISTINCT CASE WHEN action IN ('YouTube','YouTube · Lives') THEN visitor END) viewers,
    COUNT(DISTINCT CASE WHEN action IN ('YouTube','YouTube · Lives') THEN page END) converted`;
  const query = (fields = '', tail = '') =>
    db
      .prepare(`SELECT ${fields} ${metrics} FROM home_events WHERE day BETWEEN ? AND ? ${tail}`)
      .bind(from, to);
  const rows = await db.batch([
    query(),
    query('day,', 'GROUP BY day ORDER BY day'),
    query('source,', 'GROUP BY source ORDER BY visits DESC'),
    query('device,', 'GROUP BY device ORDER BY visits DESC'),
    query('action,', "AND action!='view' GROUP BY action ORDER BY clicks DESC, action"),
  ]);
  const [totals, daily, origins, devices, ranking] = rows.map((r) => r.results);
  return { totals: totals[0], daily, origins, devices, ranking };
}
