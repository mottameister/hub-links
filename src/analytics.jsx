import { useState, useRef } from 'react';
import { createRoot } from 'react-dom/client';
import { FaInstagram, FaYoutube } from 'react-icons/fa6';
import {
  LuRefreshCw,
  LuCopy,
  LuLogOut,
  LuLockKeyhole,
  LuMousePointerClick,
  LuUsers,
  LuChartNoAxesCombined,
} from 'react-icons/lu';
import './analytics.css';
const bio = 'https://www.mottameister.xyz/?utm_source=instagram&utm_medium=bio';
const day = 86400000;
const iso = (ms) => new Date(ms).toISOString().slice(0, 10);
const today = () => iso(Date.now() - 3 * 3600000);
const short = (d) => d.slice(8) + '/' + d.slice(5, 7);
const num = (n) => n.toLocaleString('pt-BR');
const pct = (part, total) =>
  total ? (part / total).toLocaleString('pt-BR', { style: 'percent', maximumFractionDigits: 1 }) : '—';
function range(k) {
  const now = Date.parse(today());
  return { from: iso(now - (k === 0 ? 1 : k - 1) * day), to: iso(now - (k === 0 ? day : 0)) };
}
function Trend({ daily, from, to }) {
  const days = [];
  const lookup = new Map(daily.map((row) => [row.day, row]));
  for (let i = Date.parse(from); i <= Date.parse(to); i += day)
    days.push(lookup.get(iso(i)) || { day: iso(i), visits: 0, youtube: 0 });
  const peak = Math.max(1, ...days.flatMap((d) => [d.visits, d.youtube]));
  return (
    <section className="trend">
      <h2>Evolução diária</h2>
      <p>
        <em /> Acessos à home　
        <em /> Cliques no YouTube
      </p>
      <div className="timeline">
        <div className="plot" style={{ minWidth: days.length * 29 }}>
          {days.map((d) => (
            <div
              className="column"
              key={d.day}
              tabIndex={0}
              title={short(d.day) + ' • ' + d.visits + ' acessos • ' + d.youtube + ' cliques no YouTube'}
            >
              <div className="bars">
                <i style={{ height: (d.visits * 100) / peak + '%' }} />
                <i style={{ height: (d.youtube * 100) / peak + '%' }} />
              </div>
              <small>{short(d.day)}</small>
            </div>
          ))}
        </div>
      </div>
      <details>
        <summary>Ver valores por dia</summary>
        {days.map((d) => (
          <p key={d.day}>
            {short(d.day)} · {num(d.visits)} acessos · {num(d.youtube)} cliques no YouTube
          </p>
        ))}
      </details>
    </section>
  );
}
function Breakdown({ title, rows, field, total }) {
  return (
    <section>
      <h2>{title}</h2>
      {rows.length === 0 && <p>Sem acessos no período.</p>}
      {rows.map((d) => (
        <div className="breakdown" key={d[field]}>
          <div>
            {d[field]}{' '}
            <span>
              {num(d.visits)} · {pct(d.visits, total)}
            </span>
          </div>
          <progress max={total} value={d.visits} />
        </div>
      ))}
    </section>
  );
}
function Results({ data }) {
  const { totals: t, origins, devices, ranking } = data;
  const ig = origins.find((r) => r.source === 'Instagram') || { visits: 0, converted: 0, youtube: 0 };
  const [copied, set] = useState('');
  async function copy() {
    try {
      await navigator.clipboard.writeText(bio);
      set('Copiado!');
    } catch {
      set(bio);
    }
  }
  return (
    <>
      <div className="metrics">
        {[
          [LuUsers, 'Visitantes estimados', t.visitors],
          [LuChartNoAxesCombined, 'Acessos à home', t.visits],
          [LuMousePointerClick, 'Cliques nos botões', t.clicks],
          [FaYoutube, 'Cliques no YouTube', t.youtube],
        ].map(([Icon, name, n]) => (
          <section key={name}>
            <Icon />
            <p>{name}</p>
            <strong>{num(n)}</strong>
            {Icon === FaYoutube && t.viewers != null && <p>Visitantes únicos ≈ {num(t.viewers)}</p>}
          </section>
        ))}
      </div>
      <section className="route">
        <div className="line">
          <h2>
            <FaInstagram /> Instagram → Site → <FaYoutube /> YouTube
          </h2>
          <button onClick={copy}>
            <LuCopy />
            Copiar link da bio
          </button>
        </div>
        {copied && <p role="status">{copied}</p>}
        <div className="flow">
          {[
            [num(ig.visits), 'Acessos pelo Instagram'],
            [num(ig.converted), 'Acessos com clique no YouTube'],
            [pct(ig.converted, ig.visits), 'Conversão'],
          ].map(([n, label]) => (
            <div key={label}>
              <strong>{n}</strong>
              <p>{label}</p>
            </div>
          ))}
        </div>
        <p>
          {num(ig.youtube)} cliques no YouTube vindos do Instagram. Visitantes únicos com clique ≈{' '}
          {num(ig.viewers ?? 0)}. Cada acesso conta uma vez na conversão, mesmo com vários cliques.
        </p>
      </section>
      <Trend {...data} />
      <div className="columns">
        <section className="rank">
          <h2>Cliques por botão</h2>
          <p>Conversão = acessos com clique ÷ acessos à home.</p>
          {ranking.length ? (
            <table>
              <thead>
                <tr>
                  <th>Botão</th>
                  <th>Cliques</th>
                  <th>Visitantes</th>
                  <th>Conversão</th>
                </tr>
              </thead>
              <tbody>
                {ranking.map((d) => (
                  <tr key={d.action}>
                    <td>{d.action}</td>
                    <td>{num(d.clicks)}</td>
                    <td>{num(d.visitors)}</td>
                    <td>{pct(d.visits, t.visits)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <p>Nenhum clique registrado neste período.</p>
          )}
        </section>
        <aside>
          <Breakdown title="De onde vieram" rows={origins} field="source" total={t.visits} />
          <Breakdown title="Dispositivos" rows={devices} field="device" total={t.visits} />
        </aside>
      </div>
      <p>
        Horário de Brasília. Cada carregamento da home é um acesso. Visitantes são estimados por navegador por
        até 90 dias. O link da bio identifica o Instagram mesmo sem referência do app. Sem sinais de origem, o
        acesso aparece como direto ou desconhecido. O total do YouTube inclui o menu de lives e mede saídas,
        sem confirmar visualizações ou inscrições.
      </p>
    </>
  );
}
function Panel() {
  const [data, show] = useState(null),
    [busy, wait] = useState(false),
    [error, warn] = useState(''),
    [period, choose] = useState(7),
    [dates, change] = useState(range(7));
  const token = useRef(''),
    seq = useRef(0);
  function exit() {
    seq.current++;
    token.current = '';
    show(null);
    warn('');
    wait(false);
  }
  async function load(d, k) {
    const n = ++seq.current;
    if (
      !d.from ||
      !d.to ||
      d.from > d.to ||
      d.to > today() ||
      Date.parse(d.to) - Date.parse(d.from) >= 366 * day
    ) {
      warn('Escolha um período de até 366 dias, sem datas futuras.');
      return;
    }
    wait(true);
    warn('');
    try {
      const res = await fetch('/api/analytics/home?' + new URLSearchParams(d), {
        headers: { Authorization: 'Bearer ' + token.current },
        cache: 'no-store',
        redirect: 'error',
        signal: AbortSignal.timeout(20000),
      });
      if (n !== seq.current) return;
      if (res.status === 401 || res.status === 403) {
        exit();
        warn('Acesso negado. Confira o token administrativo.');
        return;
      }
      if (!res.ok) throw Error();
      const body = await res.json();
      if (n !== seq.current) return;
      if (!body.totals) throw Error();
      show({ ...body, ...d });
      choose(k);
      change(d);
    } catch {
      if (n === seq.current) warn('Não foi possível atualizar os dados. Tente novamente.');
    } finally {
      if (n === seq.current) wait(false);
    }
  }
  return (
    <main>
      <header>
        <a href="/" className="brand">
          <img src="/marca/bigode-pessego.svg" alt="mottameister" width="725" height="104" />
        </a>
        {data && (
          <button onClick={exit}>
            <LuLogOut />
            Sair
          </button>
        )}
      </header>
      {!data ? (
        <form
          className="login"
          onSubmit={(e) => {
            e.preventDefault();
            token.current = e.currentTarget.elements.secret.value.trim();
            load(range(7), 7);
          }}
        >
          <LuLockKeyhole />
          <h1>
            Painel privado<span>.</span>
          </h1>
          <p>Use o token de administrador da Coruja Shop.</p>
          <label>
            Token de acesso
            <input type="password" name="secret" required autoComplete="current-password" />
          </label>
          <button className="primary" disabled={busy}>
            {busy ? 'Verificando…' : 'Entrar no painel'}
          </button>
          {error && <p role="alert">{error}</p>}
        </form>
      ) : (
        <>
          <div className="line">
            <div>
              <h1>
                Desempenho da home<span>.</span>
              </h1>
              <p>
                {data.from.split('-').reverse().join('/')} a {data.to.split('-').reverse().join('/')} ·
                Brasília
              </p>
            </div>
            <button
              disabled={busy}
              onClick={() => load(period === -1 ? { from: data.from, to: data.to } : range(period), period)}
            >
              <LuRefreshCw />
              {busy ? 'Atualizando…' : 'Atualizar'}
            </button>
          </div>
          <div className="filters">
            {[
              [1, 'Hoje'],
              [0, 'Ontem'],
              [7, '7 dias'],
              [30, '30 dias'],
              [-1, 'Personalizado'],
            ].map(([k, label]) => (
              <button
                key={k}
                disabled={busy}
                aria-pressed={k === period}
                onClick={() => (k === -1 ? choose(-1) : load(range(k), k))}
              >
                {label}
              </button>
            ))}
          </div>
          {period === -1 && (
            <form
              className="filters"
              onSubmit={(e) => {
                e.preventDefault();
                load(dates, -1);
              }}
            >
              {['from', 'to'].map((key) => (
                <label key={key}>
                  {key === 'from' ? 'De' : 'Até'}
                  <input
                    required
                    type="date"
                    max={today()}
                    value={dates[key]}
                    onChange={(e) => change({ ...dates, [key]: e.target.value })}
                  />
                </label>
              ))}
              <button disabled={busy}>Aplicar</button>
            </form>
          )}
          {error && <p role="alert">{error}</p>}
          <Results data={data} />
        </>
      )}
    </main>
  );
}
createRoot(document.getElementById('root')).render(<Panel />);
