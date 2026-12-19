export const RSS_FEEDS: Record<
  string,
  { url: string; image: string; banner?: string }
> = {
  LVZ: {
    url: 'https://www.lvz.de/arc/outboundfeeds/rss/category/lokales/leipzig/',
    // served from frontend/public
    image: '/publishers/lvz.png',
  },
  TASS: {
    url: 'https://tass.com/rss/v2.xml',
    image: 'https://tass.com/img/blocks/common/apple-touch-icon-180x180.png',
    banner: 'https://tass.com/img/blocks/common/tass_logo_share_eng.png',
  },
  TAGESSCHAU: {
    url: 'https://www.tagesschau.de/infoservices/alle-meldungen-100~rss2.xml',
    image:
      'https://www.tagesschau.de/resources/assets/image/favicon/apple-icon-144x144.png',
    banner:
      'https://images.tagesschau.de/image/89045d82-5cd5-46ad-8f91-73911add30ee/AAABlpITK5s/AAABnSSvrFg/16x9-big/tagesschau-logo-100.jpg?width=1280',
  },
  SPIEGEL: {
    url: 'https://www.spiegel.de/schlagzeilen/index.rss',
    image:
      'https://cdn.prod.www.spiegel.de/public/spon/images/icons/touch-icon180.png',
    banner:
      'https://cdn.prod.www.spiegel.de/public/spon/images/logos/fb_logo_default.jpg',
  },
  FAZ: {
    url: 'https://www.faz.net/rss/aktuell/',
    image: 'https://www.faz.net/apple-touch-icon.png',
    banner: 'https://www.faz.net/faz-share-logo.jpg',
  },
  SZ: {
    url: 'https://rss.sueddeutsche.de/rss/Topthemen',
    image: 'https://www.sueddeutsche.de/szde-assets/img/apple-touch-icon.png',
    banner:
      'https://www.sueddeutsche.de/szde-assets/img/szde-article-sharing-image-no-teaser-image-fallback.png',
  },
  WELT: {
    url: 'https://www.welt.de/feeds/latest.rss',
    image: 'https://www.welt.de/favicon-192.png',
    banner: 'https://www.welt.de/assets/public/images/global/welt_brand.png',
  },
  NTV: {
    url: 'https://www.n-tv.de/rss',
    image: 'https://www.n-tv.de/apple-touch-icon-144x144-precomposed.png',
    banner: 'https://www.n-tv.de/ntv-intro.jpg',
  },
  DEUTSCHLANDFUNK: {
    url: 'https://www.deutschlandfunk.de/nachrichten-100.rss',
    image:
      'https://www.deutschlandfunk.de/static/img/deutschlandfunk/icons/apple-touch-icon-128x128.png',
  },
};
