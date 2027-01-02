const themeButton = document.querySelector('.theme-toggle');

function applyTheme(theme) {
  const isDark = theme === 'dark';
  document.documentElement.dataset.theme = theme;
  document.querySelector('.wordmark img').src = isDark
    ? '/marca/bigode-pessego.svg'
    : '/marca/bigode-claro.svg';
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', isDark ? '#110b20' : '#f4efff');

  if (themeButton) {
    themeButton.setAttribute('aria-label', isDark ? 'Ativar modo claro' : 'Ativar modo escuro');
    themeButton.setAttribute('aria-pressed', String(isDark));
    themeButton.setAttribute('title', isDark ? 'Modo claro' : 'Modo escuro');
    themeButton.querySelector('span').textContent = isDark ? '☀️' : '🌙';
  }

  try {
    localStorage.setItem('mottameister-theme', theme);
  } catch {
    // The selected theme still applies when storage is unavailable.
  }
}

applyTheme(document.documentElement.dataset.theme === 'light' ? 'light' : 'dark');
themeButton?.addEventListener('click', () => {
  applyTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark');
});

const dateBR = (value) => new Date(value).toLocaleDateString('pt-BR', { timeZone: 'America/Sao_Paulo' });
const count = (value) => value.toLocaleString('pt-BR');
const positive = (value) => Number.isSafeInteger(value) && value > 0;
document.querySelector('#year').textContent = new Date().getFullYear();

function updateKit(stats) {
  const views = stats?.instagramViews;
  const followers = stats?.instagram?.followers;
  const discord = stats?.discord?.members;
  // Keep the dated snapshot intact if a source is missing.
  if (
    !stats?.ok ||
    ![followers, discord, views?.measuredVideoCount, views?.videoCount, views?.totalViews].every(positive) ||
    views.measuredVideoCount > views.videoCount ||
    !Date.parse(stats.checkedAt) ||
    !Date.parse(views.updatedAt)
  )
    return;
  const values = {
    followers: count(followers),
    discord: count(discord),
    views:
      views.totalViews >= 1000000
        ? (views.totalViews / 1000000).toLocaleString('pt-BR', { maximumFractionDigits: 1 }) + ' mi'
        : count(views.totalViews),
    measured: count(views.measuredVideoCount),
  };
  document.querySelectorAll('[data-community-stat]').forEach((el) => {
    el.textContent = values[el.dataset.communityStat];
  });
  const date = dateBR(views.updatedAt);
  document.querySelector('#stats-date').textContent =
    'Instagram e Discord em ' +
    dateBR(stats.checkedAt) +
    ' · Visualizações de ' +
    values.measured +
    ' dos ' +
    count(views.videoCount) +
    ' vídeos em ' +
    date +
    '.';
  const cards = Array.from(document.querySelectorAll('.result-card'));
  if (
    !Array.isArray(views.highlights) ||
    views.highlights.length !== cards.length ||
    !views.highlights.every(
      (v) =>
        positive(v.views) && /^https:\/\/(www\.)?instagram\.com\/(reel|p|tv)\/[\w-]+\/?$/.test(v.permalink),
    )
  )
    return;
  const titles = new Map(
    cards.map((card) => {
      const link = card.querySelector('a');
      return [link.pathname, link.textContent];
    }),
  );
  views.highlights.forEach(({ permalink, views }, index) => {
    const card = cards[index],
      link = card.querySelector('a');
    link.href = permalink;
    const title = titles.get(link.pathname);
    card.querySelector('span').textContent = title ? 'Corujão em família' : 'Instagram';
    card.querySelector('strong').textContent = count(views);
    link.textContent = title || 'Assistir no Instagram ↗';
  });
  document.querySelector('#results-date').textContent = 'Visualizações acumuladas até ' + date + '.';
}

const hour = new Date().toISOString().slice(0, 13);
fetch('/api/community-stats?kit=2&hour=' + hour)
  .then((response) => (response.ok ? response.json() : null))
  .then(updateKit)
  .catch(() => {}); // The static kit includes a verified, dated snapshot.
