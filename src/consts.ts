// Site Configuration — Crumb & Craft Bakery
export const SITE_TITLE = 'Crumb & Craft Bakery — Artisan Bakery in Borough, London'
export const SITE_DESCRIPTION =
  'Crumb & Craft is an artisan bakery in Borough baking sourdough, croissants and celebration cakes by hand every morning — stone-milled flour, 48-hour ferments, and a queue out the door by 8am.'

export const GITHUB_URL = 'https://github.com/'
export const SITE_URL = 'https://crumb-craft-bakery.pages.dev'

export const SITE_METADATA = {
  title: {
    default: 'Crumb & Craft Bakery — Artisan Bakery in Borough, London'
  },
  description:
    'Artisan bakery in Borough, London. Slow-fermented sourdough, hand-laminated croissants and celebration cakes, baked at dawn every morning.',
  keywords: [
    'bakery', 'artisan bakery', 'sourdough', 'Borough', 'London bakery',
    'croissants', 'celebration cakes', 'bread subscription', 'fresh bread'
  ],
  authors: [{ name: 'Crumb & Craft Bakery', url: SITE_URL }],
  creator: 'Crumb & Craft Bakery',
  publisher: 'Crumb & Craft Bakery',
  robots: {
    index: true,
    follow: true
  },
  language: 'en-GB',
  locale: 'en_GB',
  icons: {
    shortcut: [{ url: '/favicon/favicon.ico' }],
    icon: [
      { url: '/favicon/favicon.ico', sizes: '48x48' },
      { url: '/favicon/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/favicon/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicon/android-chrome-192x192.png', sizes: '192x192', type: 'image/png' },
      { url: '/favicon/android-chrome-512x512.png', sizes: '512x512', type: 'image/png' }
    ],
    apple: [{ url: '/favicon/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }]
  },
  verification: {
    google: '',
    yandex: '',
    bing: ''
  },
  openGraph: {
    type: 'website',
    siteName: 'Crumb & Craft Bakery',
    url: SITE_URL,
    title: 'Crumb & Craft Bakery — Artisan Bakery in Borough, London',
    description:
      'Slow-fermented sourdough, hand-laminated croissants and celebration cakes, baked at dawn every morning in Borough, London.',
    images: [{ url: '/images/bakery/sourdough.jpg', width: 1200, height: 630, alt: 'Fresh sourdough at Crumb & Craft Bakery', type: 'image/jpeg' }]
  },
  twitter: {
    card: 'summary_large_image',
    site: '@crumbandcraft',
    creator: '@crumbandcraft',
    title: 'Crumb & Craft Bakery — Artisan Bakery in Borough, London',
    description:
      'Slow-fermented sourdough, hand-laminated croissants and celebration cakes, baked at dawn every morning.',
    images: ['/images/bakery/sourdough.jpg']
  }
}
