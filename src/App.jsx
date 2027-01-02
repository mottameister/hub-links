import { useCallback, useEffect, useRef, useState } from 'react';
import portraitUrl from './profile-home.webp';

const loftRoomUrl = 'https://rooms.loftapp.io/room/mottameister';

const featured = [
  {
    title: 'Trabalhe comigo',
    description: 'Parcerias para games, tecnologia, setup e lifestyle.',
    meta: 'PARA MARCAS',
    icon: '🤝',
    tone: 'gold',
    featured: true,
    href: '/media-kit/'
  },
  {
    title: 'Produtos que eu uso',
    description: 'Setup, jogos, casa e recomendações reais.',
    meta: 'CURADORIA MOTTA',
    icon: '🛍️',
    tone: 'violet',
    wide: true,
    action: 'shop'
  },
  {
    title: 'Anuncie no Corujão',
    description: 'Sua marca em vídeos para uma comunidade que joga junto.',
    meta: 'MÍDIA NA COMUNIDADE',
    icon: '📣',
    tone: 'cyan',
    featured: true,
    href: 'mailto:contato@mottameister.xyz?subject=An%C3%BAncio%20no%20Coruj%C3%A3o'
  }
];

const tocaLinks = [
  {
    title: 'Entrar no Discord',
    description: 'Comunidade, avisos, eventos e suporte.',
    meta: 'COMUNIDADE',
    icon: '💬',
    href: 'https://discord.com/invite/TcSFAXGr6a',
    tone: 'discord'
  },
  {
    title: 'Coruja Shop',
    description: 'CobbleDollars, shops do spawn e ranking.',
    meta: 'ECONOMIA',
    icon: '🪙',
    href: '/coruja-shop/',
    tone: 'gold'
  },
  {
    title: 'Coruja Cup',
    description: 'Aguardando a data do próximo torneio. Fique atento no Discord.',
    meta: 'PRÓXIMA EDIÇÃO',
    icon: '🏆',
    href: '/coruja-cup/',
    tone: 'violet'
  },
  {
    title: 'Server Toca da Coruja',
    description: 'Consulte o status do servidor em um só lugar.',
    meta: 'AO VIVO',
    icon: '📡',
    tone: 'green',
    href: '/status/'
  },
  {
    title: 'Baixar o Modpack',
    description: 'Instale a Toca da Coruja pelo Modrinth.',
    meta: 'MODRINTH',
    icon: '📦',
    tone: 'green',
    action: 'modpack'
  }
];

const specialLinks = [
  { title: 'Impressão 3D', description: 'Modelos dos vídeos e o conjunto SKÅDIS.', icon: '🖨️', action: 'printing', tone: 'cyan' },
  { title: 'GT Engineer', description: 'Ferramenta para acertar carros, pistas e eventos no Gran Turismo 7.', icon: '🏎️', href: '/gt-engineer/', tone: 'gold', featured: true },
  { title: 'Prompt Lab', description: 'Prompts para criar, editar e brincar com IA.', icon: '✨', href: '/prompts/', tone: 'violet' },
  { title: 'Wallpapers favoritos', description: 'Minha curadoria do Wallpaper Engine.', icon: '🖼️', href: 'https://steamcommunity.com/id/mottameister/myworkshopfiles?appid=431960&browsefilter=mysubscriptions', tone: 'cyan' }
];

const printingLinks = [
  { title: 'Bandeja de snacks do Corujão', description: 'Bandeja com compartimentos para lanches e bebida, como as que usei no Corujão.', meta: 'IMPRESSÃO 3D', icon: '🍿', href: 'https://makerworld.com/pt/models/3406776-movie-snack-tray#profileId-3879758', tone: 'gold' },
  { title: 'Extensor de analógico — DualSense', description: 'Peça para aumentar a altura do analógico do controle de PS5.', meta: 'IMPRESSÃO 3D', icon: '🎮', href: 'https://makerworld.com/pt/models/97516-playstation-5-dualsense-thumb-stick-raiser#profileId-104082', tone: 'cyan' },
  { title: 'Moldura central — DualSense', description: 'Moldura frontal para repor ou personalizar o visual do controle de PS5.', meta: 'IMPRESSÃO 3D', icon: '🎮', href: 'https://makerworld.com/pt/models/2683780-ps5-center-trim#profileId-2972649', tone: 'cyan' },
  { title: 'Analógico de reposição — DualSense', description: 'Modelo para imprimir uma peça de reposição do analógico do controle de PS5.', meta: 'IMPRESSÃO 3D', icon: '🕹️', href: 'https://makerworld.com/pt/models/3100912-joystick-de-remplacement-manette-ps5-dualsense', tone: 'cyan' },
  { title: 'Capa natalina para dock — Switch 2', description: 'Capa decorativa com tema de biscoito de Natal para o dock do Nintendo Switch 2.', meta: 'IMPRESSÃO 3D', icon: '🎄', href: 'https://makerworld.com/pt/models/3633658-nintendo-switch-2-christmas-cookie-dock-cover#profileId-4167229', tone: 'gold' },
  { title: 'Conjunto SKÅDIS', description: 'Painel organizador e acessórios para montar o conjunto que apareceu no Insta.', meta: 'IMPRESSÃO 3D', icon: '🧩', action: 'skadis', tone: 'violet' }
];

const modalContent = {
  printing: {
    title: 'Impressão 3D',
    subtitle: 'Os modelos dos vídeos que vocês pediram no Insta.',
    links: printingLinks.map(({ title, description, href, action }) => [title, description, href, action])
  },
  skadis: {
    title: 'Conjunto SKÅDIS',
    subtitle: 'Os links do painel e dos acessórios que vocês pediram no Insta.',
    back: 'printing',
    links: [
      ['Pegboard — SKÅDIS Pro', 'Painel perfurado modular para organizar o setup.', 'https://makerworld.com/pt/models/2048355-skadis-pro-pegboard-system#profileId-2210509'],
      ['Add-ons — Tsomit', 'Modelos e acessórios do criador para complementar o conjunto.', 'https://makerworld.com/pt/@Tsomit/upload']
    ]
  },
  social: {
    title: 'Minhas redes sociais',
    links: [
      ['Instagram', '@mottameister', 'https://www.instagram.com/mottameister/'],
      ['TikTok', '@_mottameister', 'https://www.tiktok.com/@_mottameister'],
      ['Twitch', '/mottameister', 'https://www.twitch.tv/mottameister'],
      ['YouTube', '/@mottameister', 'https://www.youtube.com/@mottameister'],
      ['X', '/mottameister', 'https://x.com/mottameister'],
      ['Steam', '/id/mottameister/', 'https://steamcommunity.com/id/mottameister/']
    ]
  },
  mice: {
    title: 'Mouses dos vídeos',
    links: [
      ['RAGNOK 88', null, 'https://ragnok.com/products/ragnok-wireless-gaming-mouse-8khz-elite-performance-edition?bg_ref=29fZ9W4tNn'],
      ['ErgoStrike7', null, 'https://ragnok.com/tfaffp']
    ]
  },
  shop: {
    title: 'Produtos que eu uso',
    subtitle: 'Links de curadoria, sem papo de vendedor.',
    links: [
      ['Amazon BR', 'Setup, jogos, casa e recomendações no Brasil.', 'https://www.amazon.com.br/shop/mottameister'],
      ['Amazon US', 'Setup, jogos, casa e recomendações nos EUA.', 'https://www.amazon.com/shop/mottameister?ccs_id=e601d8bd-0a1b-421a-bc96-e0ce5841f050'],
      ['Temu', 'Achadinhos do programa de influencer.', 'https://temu.to/k/p3fxhtj7nzz']
    ]
  },
  live: {
    title: 'Escolha a plataforma',
    subtitle: 'A live é a mesma. O sofá digital é você quem escolhe.',
    links: [
      ['Twitch', 'Acompanhe as transmissões ao vivo.', 'https://www.twitch.tv/mottameister'],
      ['Kick', 'Outro ponto para encontrar as lives.', 'https://kick.com/mottameister'],
      ['YouTube', 'Lives, vídeos e reprises no canal.', 'https://www.youtube.com/@mottameister']
    ]
  },
  modpack: {
    title: 'Baixar o Modpack',
    subtitle: 'Escolha a versão da Toca da Coruja no Modrinth.',
    links: [
      ['Full', 'Experiência completa da Toca da Coruja.', 'https://modrinth.com/modpack/toca-da-coruja'],
      ['Lite', 'Versão mais leve para baixar e jogar.', 'https://modrinth.com/modpack/toca-da-coruja-lite']
    ]
  }
};

function Arrow() {
  return <span className="arrow" aria-hidden="true">➡️</span>;
}

function formatStat(value, fallback) {
  const number = Number(value);
  if (!Number.isFinite(number) || number <= 0) return fallback;
  if (number >= 1_000_000) return `${(number / 1_000_000).toLocaleString('pt-BR', { maximumFractionDigits: 1 })}M`;
  if (number >= 1_000) return `${(number / 1_000).toLocaleString('pt-BR', { maximumFractionDigits: 1 })}K`;
  return String(number);
}

function StatCounter({ value, duration }) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setCount(value);
      return;
    }
    let frame;
    const start = performance.now();
    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      setCount(Math.round(value * (1 - Math.pow(1 - progress, 3))));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    setCount(0);
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [value, duration]);

  const display = formatStat(count, '0');
  return (
    <strong className="follower-counter" aria-label={formatStat(value, '0')}>
      <span className="follower-counter-visual" aria-hidden="true">
        {[...display].map((character, index) => /\d/.test(character) ? (
          <span className="follower-digit" key={index}>
            <span className="follower-reel" style={{ transform: `translateY(-${Number(character) * 10}%)` }}>
              {'0123456789'.split('').map((digit) => <span key={digit}>{digit}</span>)}
            </span>
          </span>
        ) : <span className="follower-symbol" key={index}>{character}</span>)}
      </span>
    </strong>
  );
}

function LinkCard({ item, compact = false, onOpen }) {
  const className = `link-card glass-surface tone-${item.tone} ${compact ? 'is-compact' : ''}`;
  const content = (
    <>
      <span className="card-icon" aria-hidden="true">{item.icon}</span>
      <div className="card-copy">
        {item.meta && <span className="card-meta">{item.meta}</span>}
        <h3>{item.title}</h3>
        <p>{item.description}</p>
      </div>
      <Arrow />
    </>
  );

  if (item.action) {
    return <button className={className} type="button" aria-haspopup="dialog" onClick={() => onOpen(item.action)}>{content}</button>;
  }

  return (
    <a className={className} href={item.href} target={item.href?.startsWith('http') ? '_blank' : undefined} rel="noreferrer">
      {content}
    </a>
  );
}

function Modal({ type, onClose, onOpen }) {
  const content = type ? modalContent[type] : null;
  const dialogRef = useRef(null);
  const closeButtonRef = useRef(null);
  const backButtonRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    dialog.showModal();
    (backButtonRef.current ?? closeButtonRef.current).focus();
    return () => dialog.close();
  }, [content]);

  if (!content) return null;

  const closeDialog = () => {
    dialogRef.current.close();
    onClose();
  };

  return (
    <dialog
      ref={dialogRef}
      className="modal-backdrop"
      aria-labelledby="modal-title"
      onCancel={(event) => { event.preventDefault(); closeDialog(); }}
      onClick={(event) => event.target === event.currentTarget && closeDialog()}
    >
      <div className="modal-card glass-surface">
        <div className="modal-head">
          <div>
            {content.back && <button ref={backButtonRef} className="modal-back" type="button" onClick={() => onOpen(content.back)} aria-label={`Voltar para ${modalContent[content.back].title}`}><span aria-hidden="true">←</span> Voltar</button>}
            {content.subtitle && <span className="eyebrow">ATALHO RÁPIDO</span>}
            <h2 id="modal-title">{content.title}</h2>
            {content.subtitle && <p>{content.subtitle}</p>}
          </div>
          <button ref={closeButtonRef} className="modal-close" type="button" onClick={closeDialog} aria-label="Fechar">✖️</button>
        </div>
        <div className="modal-links">
          {content.links.map(([title, description, href, action]) => action ? (
            <button key={title} type="button" onClick={() => onOpen(action)}>
              <span><strong>{title}</strong>{description && <small>{description}</small>}</span>
              <Arrow />
            </button>
          ) : (
            <a key={title} href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noreferrer">
              <span><strong>{title}</strong>{description && <small>{description}</small>}</span>
              <Arrow />
            </a>
          ))}
        </div>
      </div>
    </dialog>
  );
}

export default function App() {
  const [modal, setModal] = useState(null);
  const [tocaOpen, setTocaOpen] = useState(false);
  const [specialOpen, setSpecialOpen] = useState(false);
  const [loftOpen, setLoftOpen] = useState(false);
  const focusLoftRoom = useCallback((frame) => { frame?.focus(); }, []);
  const [communityStats, setCommunityStats] = useState(null);
  const [followers, setFollowers] = useState(() => {
    try {
      const cached = Number(localStorage.getItem('mottameister-followers-v1'));
      if (Number.isFinite(cached) && cached > 0) return cached;
    } catch { /* Storage may be unavailable. */ }
    return 89900;
  });
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme === 'light' ? 'light' : 'dark');

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#172635' : '#e8eef4');
    try { localStorage.setItem('mottameister-theme', theme); } catch { /* Private browsing can disable storage. */ }
  }, [theme]);

  useEffect(() => {
    let active = true;
    let timer;
    let controller;
    const refresh = async () => {
      controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 12000);
      let hasFollowers = false;
      try {
        const cacheHour = new Date().toISOString().slice(0, 13);
        const response = await fetch(`/api/community-stats?hour=${cacheHour}`, { signal: controller.signal });
        const payload = response.ok ? await response.json() : null;
        if (!active) return;
        if (payload?.ok) {
          setCommunityStats(payload);
          const total = Number(payload.instagram?.followers);
          if (Number.isFinite(total) && total > 0) {
            hasFollowers = true;
            setFollowers(total);
            try { localStorage.setItem('mottameister-followers-v1', String(total)); } catch { /* Storage may be unavailable. */ }
          }
        }
      } catch { /* Keep the last known total while offline. */ }
      finally {
        clearTimeout(timeout);
        if (active) timer = setTimeout(refresh, hasFollowers ? 300000 : 60000);
      }
    };
    refresh();
    return () => { active = false; clearTimeout(timer); controller?.abort(); };
  }, []);

  const positiveStat = (value, fallback) => Number.isFinite(Number(value)) && Number(value) > 0 ? Number(value) : fallback;
  const instagramViews = positiveStat(communityStats?.instagramViews?.totalViews, 28900000);
  const discordMembers = positiveStat(communityStats?.discord?.members, 1200);
  const counterValues = [followers, discordMembers, instagramViews];
  const counterOrder = [...new Set(counterValues)].sort((a, b) => a - b);
  const counterKey = counterValues.join('-');
  const renderCounter = (value, index) => <StatCounter key={`${counterKey}-${index}`} value={value} duration={1000 + counterOrder.indexOf(value) * 800} />;
  const discordOnline = formatStat(communityStats?.discord?.online, null);
  return (
    <div className="app-shell">
      <header className="site-header">
          <a href="#top" className="wordmark">MOTTA<span>MEISTER</span></a>
          <nav aria-label="Navegação principal">
            <a href="#toca">A Toca</a>
            <a href="#parcerias">Parcerias</a>
            <a href="#projetos">Projetos</a>
            <a className="nav-pill" href="https://discord.com/invite/TcSFAXGr6a" target="_blank" rel="noreferrer">Entrar no Discord <Arrow /></a>
        </nav>
        <button
          className="theme-toggle"
          type="button"
          onClick={() => setTheme((current) => current === 'light' ? 'dark' : 'light')}
          aria-label={theme === 'light' ? 'Ativar modo escuro' : 'Ativar modo claro'}
          aria-pressed={theme === 'dark'}
          title={theme === 'light' ? 'Modo escuro' : 'Modo claro'}
        >
          <span className="theme-emoji" aria-hidden="true">{theme === 'light' ? '🌙' : '☀️'}</span>
        </button>
      </header>

      <main id="top">
        <section className="hero">
          <div className="hero-copy">
            <span className="eyebrow"><i /> VIDA REAL · COMUNIDADE · JOGOS</span>
            <h1>Uma comunidade<br /><em>que vira conteúdo, projeto e história.</em></h1>
            <p>Compartilho minha vida nos EUA, meu setup e os jogos que curto, incluindo os Corujões com meu filho Dom.</p>
            <div className="hero-actions">
              <a className="primary-cta" href="#parcerias">Trabalhe comigo <Arrow /></a>
              <a className="ghost-cta" href="https://discord.com/invite/TcSFAXGr6a" target="_blank" rel="noreferrer"><span className="live-dot" /> Conheça a Toca</a>
              <button className="text-cta" type="button" onClick={() => setModal('live')}>Onde estou ao vivo</button>
            </div>
            <div className="proof-stats" aria-label="Indicadores da comunidade">
              <div>{renderCounter(followers, 0)}<span>seguidores no Instagram</span></div>
              <div>{renderCounter(discordMembers, 1)}<span>membros na Toca{discordOnline ? ` · ${discordOnline} online` : ''}</span></div>
              <div>{renderCounter(instagramViews, 2)}<span>views em Reels e vídeos</span></div>
            </div>
          </div>

          <div className="hero-portrait">
            <button className="portrait-tag portrait-mice" type="button" aria-haspopup="dialog" onClick={() => setModal('mice')}>
              Mouses dos vídeos <span aria-hidden="true">▾</span>
            </button>
            <button className="portrait-wrap" type="button" aria-haspopup="dialog" onClick={() => setModal('social')}>
              <img src={portraitUrl} alt="" width="614" height="614" fetchPriority="high" />
              <span className="portrait-tag">Minhas redes sociais <span aria-hidden="true">▾</span></span>
            </button>
          </div>
        </section>

        <section className="loft-hero" id="loft" aria-labelledby="loft-title">
          <div className="loft-copy">
            <span className="loft-label">✦ Loft</span>
            <h2 id="loft-title">Meu canto<br />gamer <em>3D.</em></h2>
            <p>Entre, explore, mexa na estante de Funkos, espie minhas impressões 3D, veja as peças do meu PC.</p>
            <div className="loft-actions">
              <a className="loft-enter" href={loftRoomUrl} target="_blank" rel="noreferrer">Entrar no quarto <span aria-hidden="true">↗</span></a>
              <a className="loft-docs" href="https://www.loftapp.io/" target="_blank" rel="noreferrer">Acesse a Loft <span aria-hidden="true">↗</span></a>
            </div>
          </div>
          <div className="loft-visual">
            {loftOpen ? (
              <iframe
                ref={focusLoftRoom}
                className="loft-room"
                src="https://rooms.loftapp.io/embed/mottameister"
                title="Quarto 3D do Motta na Loft"
                allow="autoplay; fullscreen"
                allowFullScreen
              />
            ) : (
              <button className="loft-preview" type="button" onClick={() => setLoftOpen(true)}>
                <img src="/loft-room-share.jpg" alt="" width="1200" height="630" loading="lazy" decoding="async" fetchPriority="low" />
                <span>Carregar quarto 3D <span aria-hidden="true">▶</span></span>
              </button>
            )}
            <span className="loft-coordinate" aria-hidden="true">01 / QUARTO DO MOTTA</span>
          </div>
        </section>

        <section className="featured-section" id="parcerias" aria-label="Parcerias e recomendações">
          <div className="section-intro">
            <span className="eyebrow">PARCERIAS E RECOMENDAÇÕES</span>
            <p>Para marcas: formatos que integram com a comunidade. Para quem acompanha: os produtos que realmente aparecem nos vídeos.</p>
          </div>
          <div className="featured-grid">
            {featured.map((item) => <LinkCard key={item.title} item={item} onOpen={setModal} />)}
          </div>
        </section>

        <section className="toca-section" id="toca">
          <button className="section-toggle glass-surface" type="button" onClick={() => setTocaOpen((current) => !current)} aria-expanded={tocaOpen} aria-controls="toca-links">
            <span className="section-symbol" aria-hidden="true">🦉</span>
            <span className="section-toggle-copy"><small>NOSSO MUNDO</small><strong>Toca da Coruja</strong><span>Servidor, comunidade e tudo para jogar junto.</span></span>
            <span className="section-toggle-end"><small>{tocaLinks.length} links</small><span className="toggle-icon" aria-hidden="true">{tocaOpen ? '🔼' : '🔽'}</span></span>
          </button>
          <div className="submenu glass-surface" id="toca-links" hidden={!tocaOpen}>
            {tocaLinks.map((item) => <LinkCard key={item.title} item={item} compact onOpen={setModal} />)}
          </div>
        </section>

        <section className="projects-section" id="projetos">
          <button className="section-toggle glass-surface" type="button" onClick={() => setSpecialOpen((current) => !current)} aria-expanded={specialOpen} aria-controls="special-links">
            <span className="section-symbol" aria-hidden="true">🛠️</span>
            <span className="section-toggle-copy"><small>FORA DA TOCA</small><strong>Projetos</strong><span>Ferramentas, ideias e impressões 3D dos vídeos.</span></span>
            <span className="section-toggle-end"><small>{specialLinks.length} atalhos</small><span className="toggle-icon" aria-hidden="true">{specialOpen ? '🔼' : '🔽'}</span></span>
          </button>
          <div className="submenu glass-surface" id="special-links" hidden={!specialOpen}>
            {specialLinks.map((item) => <LinkCard key={item.title} item={item} compact onOpen={setModal} />)}
          </div>
        </section>
      </main>

      <footer>
        <span>MOTTAMEISTER.XYZ</span>
        <p>Feito entre um café, uma live e outra ideia perigosa.</p>
        <span>© 2026</span>
      </footer>

      <Modal type={modal} onClose={() => setModal(null)} onOpen={setModal} />
    </div>
  );
}
