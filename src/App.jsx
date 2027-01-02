import { useCallback, useEffect, useRef, useState } from 'react';

import { FaInstagram, FaTiktok, FaXTwitter, FaSteam, FaTwitch, FaYoutube, FaDiscord } from 'react-icons/fa6';
import {
  LuArrowUpRight,
  LuChevronRight,
  LuShoppingBag,
  LuBox,
  LuHandshake,
  LuSun,
  LuMoon,
  LuRadio,
  LuArrowUp,
  LuMenu,
  LuX,
} from 'react-icons/lu';
const loftRoomUrl = 'https://rooms.loftapp.io/room/mottameister';

const featured = [
  {
    title: 'Trabalhe comigo',
    description: 'Parcerias para games, tecnologia, setup e lifestyle.',
    meta: 'PARA MARCAS',
    icon: '🤝',
    tone: 'gold',
    featured: true,
    href: '/media-kit/',
  },
  {
    title: 'Produtos que eu uso',
    description: 'Setup, jogos, casa e recomendações reais.',
    meta: 'CURADORIA MOTTA',
    icon: '🛍️',
    tone: 'violet',
    wide: true,
    action: 'shop',
  },
  {
    title: 'Anuncie no Corujão',
    description: 'Sua marca em vídeos para uma comunidade que joga junto.',
    meta: 'MÍDIA NA COMUNIDADE',
    icon: '📣',
    tone: 'cyan',
    featured: true,
    href: 'mailto:contato@mottameister.xyz?subject=An%C3%BAncio%20no%20Coruj%C3%A3o',
  },
];

const tocaLinks = [
  {
    title: 'Entrar no Discord',
    description: 'Comunidade, avisos, eventos e suporte.',
    meta: 'COMUNIDADE',
    icon: '💬',
    href: 'https://discord.com/invite/TcSFAXGr6a',
    tone: 'discord',
  },
  {
    title: 'Coruja Shop',
    description: 'CobbleDollars, shops do spawn e ranking.',
    meta: 'ECONOMIA',
    icon: '🪙',
    href: '/coruja-shop/',
    tone: 'gold',
  },
  {
    title: 'Coruja Cup',
    description: 'Torneios e próximas edições.',
    meta: 'PRÓXIMA EDIÇÃO',
    icon: '🏆',
    href: '/coruja-cup/',
    tone: 'violet',
  },
  {
    title: 'Server Toca da Coruja',
    description: 'Veja se o servidor está online.',
    meta: 'AO VIVO',
    icon: '📡',
    tone: 'green',
    href: '/status/',
  },
  {
    title: 'Baixar o Modpack',
    description: 'Instale a Toca da Coruja pelo Modrinth.',
    meta: 'MODRINTH',
    icon: '📦',
    tone: 'green',
    action: 'modpack',
  },
];

const specialLinks = [
  {
    title: 'Impressão 3D',
    description: 'Modelos dos vídeos e o conjunto SKÅDIS.',
    icon: '🖨️',
    action: 'printing',
    tone: 'cyan',
  },
  {
    title: 'GT Engineer',
    description: 'Ferramenta para acertar carros, pistas e eventos no Gran Turismo 7.',
    icon: '🏎️',
    href: '/gt-engineer/',
    tone: 'gold',
    featured: true,
  },
  {
    title: 'Prompt Lab',
    description: 'Prompts para criar, editar e brincar com IA.',
    icon: '✨',
    href: '/prompts/',
    tone: 'violet',
  },
  {
    title: 'Wallpapers favoritos',
    description: 'Minha curadoria do Wallpaper Engine.',
    icon: '🖼️',
    href: 'https://steamcommunity.com/id/mottameister/myworkshopfiles?appid=431960&browsefilter=mysubscriptions',
    tone: 'cyan',
  },
];

const printingLinks = [
  {
    title: 'Bandeja de snacks do Corujão',
    description: 'Bandeja com compartimentos para lanches e bebida, como as que usei no Corujão.',
    meta: 'IMPRESSÃO 3D',
    icon: '🍿',
    href: 'https://makerworld.com/pt/models/3406776-movie-snack-tray#profileId-3879758',
    tone: 'gold',
  },
  {
    title: 'Extensor de analógico — DualSense',
    description: 'Peça para aumentar a altura do analógico do controle de PS5.',
    meta: 'IMPRESSÃO 3D',
    icon: '🎮',
    href: 'https://makerworld.com/pt/models/97516-playstation-5-dualsense-thumb-stick-raiser#profileId-104082',
    tone: 'cyan',
  },
  {
    title: 'Moldura central — DualSense',
    description: 'Moldura frontal para repor ou personalizar o visual do controle de PS5.',
    meta: 'IMPRESSÃO 3D',
    icon: '🎮',
    href: 'https://makerworld.com/pt/models/2683780-ps5-center-trim#profileId-2972649',
    tone: 'cyan',
  },
  {
    title: 'Analógico de reposição — DualSense',
    description: 'Modelo para imprimir uma peça de reposição do analógico do controle de PS5.',
    meta: 'IMPRESSÃO 3D',
    icon: '🕹️',
    href: 'https://makerworld.com/pt/models/3100912-joystick-de-remplacement-manette-ps5-dualsense',
    tone: 'cyan',
  },
  {
    title: 'Capa natalina para dock — Switch 2',
    description: 'Capa decorativa com tema de biscoito de Natal para o dock do Nintendo Switch 2.',
    meta: 'IMPRESSÃO 3D',
    icon: '🎄',
    href: 'https://makerworld.com/pt/models/3633658-nintendo-switch-2-christmas-cookie-dock-cover#profileId-4167229',
    tone: 'gold',
  },
  {
    title: 'Conjunto SKÅDIS',
    description: 'Painel organizador e acessórios para montar o conjunto que apareceu no Insta.',
    meta: 'IMPRESSÃO 3D',
    icon: '🧩',
    action: 'skadis',
    tone: 'violet',
  },
];

const modalContent = {
  printing: {
    title: 'Impressão 3D',
    subtitle: 'Os modelos dos vídeos que vocês pediram no Insta.',
    links: printingLinks.map(({ title, description, href, action }) => [title, description, href, action]),
  },
  skadis: {
    title: 'Conjunto SKÅDIS',
    subtitle: 'Os links do painel e dos acessórios que vocês pediram no Insta.',
    back: 'printing',
    links: [
      [
        'Pegboard — SKÅDIS Pro',
        'Painel perfurado modular para organizar o setup.',
        'https://makerworld.com/pt/models/2048355-skadis-pro-pegboard-system#profileId-2210509',
      ],
      [
        'Add-ons — Tsomit',
        'Modelos e acessórios do criador para complementar o conjunto.',
        'https://makerworld.com/pt/@Tsomit/upload',
      ],
    ],
  },
  social: {
    title: 'Minhas redes sociais',
    links: [
      ['Instagram', '@mottameister', 'https://www.instagram.com/mottameister/'],
      ['TikTok', '@_mottameister', 'https://www.tiktok.com/@_mottameister'],
      ['Twitch', '/mottameister', 'https://www.twitch.tv/mottameister'],
      ['YouTube', '/@mottameister', 'https://www.youtube.com/@mottameister'],
      ['X', '/mottameister', 'https://x.com/mottameister'],
      ['Steam', '/id/mottameister/', 'https://steamcommunity.com/id/mottameister/'],
    ],
  },
  mice: {
    title: 'Mouses dos vídeos',
    back: 'shop',
    links: [
      [
        'RAGNOK 88',
        null,
        'https://ragnok.com/products/ragnok-wireless-gaming-mouse-8khz-elite-performance-edition?bg_ref=29fZ9W4tNn',
      ],
      ['ErgoStrike7', null, 'https://ragnok.com/tfaffp'],
    ],
  },
  shop: {
    title: 'Produtos que eu uso',
    subtitle: 'Alguns links são de afiliado.',
    links: [
      ['Mouses dos vídeos', 'RAGNOK 88 e ErgoStrike7', null, 'mice'],
      [
        'Amazon BR',
        'Setup, jogos, casa e recomendações no Brasil.',
        'https://www.amazon.com.br/shop/mottameister',
      ],
      [
        'Amazon US',
        'Setup, jogos, casa e recomendações nos EUA.',
        'https://www.amazon.com/shop/mottameister?ccs_id=e601d8bd-0a1b-421a-bc96-e0ce5841f050',
      ],
      ['Temu', 'Achadinhos do programa de influencer.', 'https://temu.to/k/p3fxhtj7nzz'],
    ],
  },
  live: {
    title: 'Escolha a plataforma',
    subtitle: 'A live é a mesma. O sofá digital é você quem escolhe.',
    links: [
      ['Twitch', 'Acompanhe as transmissões ao vivo.', 'https://www.twitch.tv/mottameister'],
      ['Kick', 'Outro ponto para encontrar as lives.', 'https://kick.com/mottameister'],
      ['YouTube', 'Lives, vídeos e reprises no canal.', 'https://www.youtube.com/@mottameister'],
    ],
  },
  modpack: {
    title: 'Baixar o Modpack',
    subtitle: 'Escolha a versão da Toca da Coruja no Modrinth.',
    links: [
      ['Full', 'Experiência completa da Toca da Coruja.', 'https://modrinth.com/modpack/toca-da-coruja'],
      ['Lite', 'Versão mais leve para baixar e jogar.', 'https://modrinth.com/modpack/toca-da-coruja-lite'],
    ],
  },
};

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
      onCancel={(event) => {
        event.preventDefault();
        closeDialog();
      }}
      onClick={(event) => event.target === event.currentTarget && closeDialog()}
    >
      <div className="modal-card glass-surface">
        <div className="modal-head">
          <div>
            {content.back && (
              <button
                ref={backButtonRef}
                className="modal-back"
                type="button"
                onClick={() => onOpen(content.back)}
                aria-label={`Voltar para ${modalContent[content.back].title}`}
              >
                <span aria-hidden="true">←</span> Voltar
              </button>
            )}

            <h2 id="modal-title">{content.title}</h2>
            {content.subtitle && <p>{content.subtitle}</p>}
          </div>
          <button
            ref={closeButtonRef}
            className="modal-close"
            type="button"
            onClick={closeDialog}
            aria-label="Fechar"
          >
            ×
          </button>
        </div>
        <div className="modal-links">
          {content.links.map(([title, description, href, action]) =>
            action ? (
              <button data-track={title} key={title} type="button" onClick={() => onOpen(action)}>
                <span>
                  <strong>{title}</strong>
                  {description && <small>{description}</small>}
                </span>
                <Arrow />
              </button>
            ) : (
              <a
                data-track={
                  type === 'modpack' ? 'Modpack · ' + title : type === 'live' ? title + ' · Lives' : title
                }
                key={title}
                href={href}
                target={href.startsWith('http') ? '_blank' : undefined}
                rel="noreferrer"
              >
                <span>
                  <strong>{title}</strong>
                  {description && <small>{description}</small>}
                </span>
                <Arrow />
              </a>
            ),
          )}
        </div>
      </div>
    </dialog>
  );
}

const Arrow = () => <LuArrowUpRight />;
const [ig, tk, tw, yt, x, steam] = modalContent.social.links;
const socials = [
  [ig, FaInstagram],
  [tk, FaTiktok],
  [tw, FaTwitch],
  [x, FaXTwitter],
  [steam, FaSteam],
];
const cards = [
  [LuShoppingBag, 'Produtos que eu uso', 'Mouses, setup e mais', 'shop', '#ffb28e'],
  [FaDiscord, 'Entrar no Discord', 'Comunidade da Toca', tocaLinks[0].href, '#aca6ff'],
  [LuBox, 'Baixar o modpack', 'Cobblemon • Full e Lite', 'modpack', '#86e1b3'],
  [LuHandshake, 'Parcerias', 'Mídia kit e contato', featured[0].href, '#ffd682'],
];
export default function App() {
  const [modal, open] = useState(null),
    [light, theme] = useState(() => document.documentElement.dataset.theme === 'light'),
    [menu, toggle] = useState(false);

  const [loftOpen, setLoftOpen] = useState(false);
  const focusLoftRoom = useCallback((frame) => frame?.focus(), []);
  useEffect(() => {
    const mode = light ? 'light' : 'dark';
    document.documentElement.dataset.theme = mode;
    document.querySelector('meta[name="theme-color"]').content = light ? '#edf2f7' : '#0b131f';
    try {
      localStorage.setItem('mottameister-theme', mode);
    } catch {}
  }, [light]);
  const go = (url) =>
    url.startsWith('#') || url.startsWith('/')
      ? { href: url }
      : url.includes(':')
        ? { href: url, target: '_blank', rel: 'noopener noreferrer' }
        : { onClick: () => open(url), 'aria-haspopup': 'dialog' };
  return (
    <div
      className={light ? 'page light' : 'page'}
      onKeyDown={(e) => {
        if (e.key === 'Escape') toggle(false);
      }}
      onClick={() => menu && toggle(false)}
    >
      <header id="top">
        <a href="#top" className="logo">
          <svg width="36" height="28" viewBox="0 0 38 26" fill="currentColor" aria-hidden="true">
            <path d="M0 24L7 2H14L17 13 25 2H32L25 24H18L21 15 14 24 11 14 8 24Z" />
            <path d="M28 24L35 2H38L31 24Z" />
          </svg>
          motta<span>meister</span>
        </a>
        <nav className={menu ? 'open' : ''}>
          <a data-track="Menu · Toca" href="#toca">
            Toca da Coruja
          </a>
          <a data-track="Menu · Projetos" href="#projetos">
            Projetos
          </a>
          <button data-track="Lives · Menu" {...go('live')}>
            <LuRadio /> Onde assistir às lives
          </button>
        </nav>
        <button aria-label="Alternar tema" className="theme" onClick={() => theme(!light)}>
          {light ? <LuMoon /> : <LuSun />}
        </button>
        <button className="menu" aria-label="Menu" aria-expanded={menu} onClick={() => toggle(!menu)}>
          {menu ? <LuX /> : <LuMenu />}
        </button>
      </header>
      <main>
        <section className="intro">
          <div className="bio">
            <b>@MOTTAMEISTER</b>
            <h1>
              Fala, eu sou
              <br />o Motta<span>.</span>
            </h1>
            <p>
              Minha vida nos EUA, meu setup e os
              <br /> Corujões com meu filho Dom.
            </p>
          </div>
          <div className="social">
            <a data-track="YouTube" className="yt" {...go(yt[2])}>
              <FaYoutube />
              Meu canal no YouTube
              <Arrow />
            </a>
            <div className="net">
              {socials.map(([[name, handle, url], Icon]) => (
                <a data-track={name} key={name} aria-label={name} title={name + ' ' + handle} {...go(url)}>
                  <Icon />
                </a>
              ))}
            </div>
          </div>
        </section>
        <div className="grid">
          {cards.map(([Icon, name, desc, url, color]) => {
            const Tag = go(url).href ? 'a' : 'button';
            return (
              <Tag
                id={url === featured[0].href ? 'parcerias' : undefined}
                key={name}
                style={{ '--color': color }}
                data-track={name}
                {...go(url)}
              >
                <i>
                  <Icon />
                </i>
                {Tag === 'a' ? <Arrow /> : <LuChevronRight />}
                <strong>{name}</strong>
                <small>{desc}</small>
              </Tag>
            );
          })}
        </div>
        <div className="more">
          {[
            ['toca', 'Toca da Coruja', tocaLinks.slice(1, 4)],
            [
              'projetos',
              'Projetos',
              [
                ...specialLinks,
                { title: 'Meu quarto 3D na Loft', href: '#loft' },
                { title: 'Conheça a Loft', href: 'https://www.loftapp.io/' },
              ],
            ],
          ].map(([id, title, items]) => (
            <section key={id} id={id}>
              <h2>{title}</h2>
              {items.map(({ title, href, action, description }) => {
                const Tag = href ? 'a' : 'button';
                return (
                  <Tag
                    data-track={title === 'Server Toca da Coruja' ? 'Status do servidor' : title}
                    key={title}
                    {...go(href || action)}
                  >
                    <span>
                      {title === 'Server Toca da Coruja' ? 'Status do servidor' : title}
                      {id === 'toca' && <small>{description}</small>}
                    </span>
                    {href ? <Arrow /> : <LuChevronRight />}
                  </Tag>
                );
              })}
            </section>
          ))}
        </div>
        <section className="loft-hero" id="loft" aria-labelledby="loft-title">
          <div className="loft-copy">
            <span className="loft-label">✦ Loft</span>
            <h2 id="loft-title">
              Meu canto
              <br />
              gamer <em>3D.</em>
            </h2>
            <p>
              Entre, explore, mexa na estante de Funkos, espie minhas impressões 3D, veja as peças do meu PC.
            </p>
            <div className="loft-actions">
              <a
                data-track="Entrar no quarto"
                className="loft-enter"
                href={loftRoomUrl}
                target="_blank"
                rel="noreferrer"
              >
                Entrar no quarto <span aria-hidden="true">↗</span>
              </a>
              <a
                data-track="Acesse a Loft"
                className="loft-docs"
                href="https://www.loftapp.io/"
                target="_blank"
                rel="noreferrer"
              >
                Acesse a Loft <span aria-hidden="true">↗</span>
              </a>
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
              <button
                data-track="Carregar quarto 3D"
                className="loft-preview"
                type="button"
                onClick={() => setLoftOpen(true)}
              >
                <img
                  src="/loft-room-share.jpg"
                  alt=""
                  width="1200"
                  height="630"
                  loading="lazy"
                  decoding="async"
                  fetchPriority="low"
                />
                <span>
                  Carregar quarto 3D <span aria-hidden="true">▶</span>
                </span>
              </button>
            )}
            <span className="loft-coordinate" aria-hidden="true">
              01 / QUARTO DO MOTTA
            </span>
          </div>
        </section>
      </main>
      <footer>
        <a data-track="Anuncie no Corujão" {...go(featured[2].href)}>
          Anuncie no Corujão <Arrow />
        </a>
        <button data-track="Lives · Rodapé" {...go('live')}>
          Onde assistir às lives
        </button>
        <a href="#top">
          Topo <LuArrowUp />
        </a>
      </footer>
      <Modal type={modal} onClose={() => open(null)} onOpen={open} />
    </div>
  );
}
