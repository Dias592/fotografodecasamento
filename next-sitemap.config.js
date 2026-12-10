/** @type {import('next-sitemap').IConfig} */
const { posts } = require('./lib/posts');
const postDateMap = Object.fromEntries(
  posts.map((p) => [`/blog/${p.slug}/`, p.updatedDate || p.date])
);

// Atualizar manualmente quando o conteúdo da página mudar de fato
const PAGE_LASTMODS = {
  '/': '2026-12-03',
  '/sobre/': '2026-12-03',
  '/contato/': '2026-12-03',
  '/portfolio/': '2026-12-03',
  '/blog/': '2026-12-03',
  '/servicos/': '2026-12-03',
  '/fotografo-de-casamento-santo-andre/': '2026-12-10',
  '/fotografo-de-casamento-sao-bernardo-do-campo/': '2026-12-10',
  '/fotografo-de-casamento-sao-caetano-do-sul/': '2026-12-03',
  '/fotografo-de-casamento-guaruja/': '2026-12-03',
  '/fotografo-de-casamento-ilhabela/': '2026-12-03',
  '/fotografo-de-casamento-moema/': '2026-12-08',
  '/wedding-photographer-sao-paulo/': '2026-12-10',
  '/fotografo-de-casamento-vila-olimpia/': '2026-12-10',
  '/fotografo-de-casamento-itaim-bibi/': '2026-12-10',
  '/fotografo-de-casamento-pinheiros/': '2026-12-10',
};

module.exports = {
  siteUrl: 'https://ivandiasfotografo.com.br',
  generateRobotsTxt: true,
  generateIndexSitemap: false,
  exclude: [
    '/api/*',
    // Slugs antigos redirecionados — excluídos explicitamente do sitemap
    '/blog/fotografo-casamento-itaim-bibi-sp/',
    '/blog/fotografo-casamento-moema-sp/',
    '/blog/fotografo-casamento-pinheiros-sp/',
    '/blog/fotografo-casamento-vila-mariana-sp/',
    '/blog/fotografo-casamento-drone-sp/',
    '/blog/fotografo-de-casamento-guaruja/',
    '/blog/fotografo-de-casamento-ilhabela/',
  ],
  transform: async (config, path) => {
    const p = path.replace(/\/+$/, '') || '/';
    let priority = 0.6;
    let changefreq = 'monthly';

    if (p === '/') {
      priority = 1.0;
      changefreq = 'monthly';
    } else if (p === '/portfolio') {
      priority = 0.9;
      changefreq = 'weekly';
    } else if (p === '/servicos') {
      priority = 0.9;
      changefreq = 'monthly';
    } else if (p === '/contato') {
      priority = 0.8;
      changefreq = 'yearly';
    } else if (p === '/sobre') {
      priority = 0.7;
      changefreq = 'yearly';
    } else if (p === '/blog') {
      priority = 0.7;
      changefreq = 'weekly';
    } else if (p.startsWith('/fotografo-de-casamento-')) {
      priority = 0.8;
      changefreq = 'monthly';
    } else if (p.startsWith('/servicos/')) {
      priority = 0.8;
      changefreq = 'monthly';
    } else if (p.startsWith('/blog/')) {
      priority = 0.6;
      changefreq = 'monthly';
    }

    return {
      loc: path,
      changefreq,
      priority,
      lastmod: postDateMap[path]
        ? new Date(postDateMap[path]).toISOString()
        : PAGE_LASTMODS[path]
          ? new Date(PAGE_LASTMODS[path]).toISOString()
          : undefined,
    };
  },
  robotsTxtOptions: {
    policies: [
      { userAgent: 'Googlebot', allow: '/' },
      { userAgent: 'Googlebot-Image', allow: '/' },
      { userAgent: 'Googlebot-Extended', allow: '/' },
      { userAgent: 'GPTBot', allow: '/' },
      { userAgent: 'ChatGPT-User', allow: '/' },
      { userAgent: 'PerplexityBot', allow: '/' },
      { userAgent: 'ClaudeBot', allow: '/' },
      { userAgent: 'anthropic-ai', allow: '/' },
      { userAgent: 'cohere-ai', allow: '/' },
      { userAgent: 'Applebot-Extended', allow: '/' },
      { userAgent: 'Bytespider', allow: '/' },
      { userAgent: 'Bingbot', allow: '/' },
      { userAgent: 'facebookexternalhit', allow: '/' },
      { userAgent: 'Twitterbot', allow: '/' },
      { userAgent: 'WhatsApp', allow: '/' },
      { userAgent: '*', allow: '/', disallow: ['/_next/static/', '/_next/image/'] },
    ],
    // Host: removido — diretiva não padrão do Google
  },
};
