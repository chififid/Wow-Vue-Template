import { securityHeaders, cachingRules } from './data/seo/headers'

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  srcDir: 'app/',
  ssr: true,

  // ── Route rules (security headers + caching) ──────────────
  routeRules: {
    '/**': { headers: securityHeaders },
    ...cachingRules,
  },

  // ── Modules ──────────────────────────────────────────────
  modules: [
    '@nuxt/image',
    '@nuxtjs/seo',
    '@nuxtjs/turnstile',
    'nuxt-gtag',
    '@pinia/nuxt',
  ],

  // ── Runtime config ────────────────────────────────────────
  runtimeConfig: {
    turnstileSecretKey: '',
    public: {
      siteUrl: '',
      turnstileSiteKey: '',
      gtagId: '',
    },
  },

  // ── @nuxt/image ───────────────────────────────────────────
  image: {
    quality: 80,
    format: ['avif', 'webp'],
    screens: {
      xs: 380,
      sm: 576,
      md: 768,
      lg: 992,
      xl: 1200,
      xxl: 1440,
    },
  },

  // ── nuxt-gtag (GA4) ──────────────────────────────────────
  gtag: {
    enabled: process.env.NODE_ENV === 'production',
    id: '',
    initCommands: [
      ['consent', 'default', {
        analytics_storage: 'denied',
        ad_storage: 'denied',
        wait_for_update: 500,
      }],
    ],
  },

  // ── Turnstile ─────────────────────────────────────────────
  turnstile: {
    siteKey: '',
  },

  // ── SEO (@nuxtjs/seo) ────────────────────────────────────
  site: {
    url: process.env.NUXT_PUBLIC_SITE_URL || 'https://example.com',
    name: 'Landing Template',
    description: 'Professional landing page template',
    defaultLocale: 'en',
  },

  // ── SCSS / Vite ───────────────────────────────────────────
  vite: {
    css: {
      preprocessorOptions: {
        scss: {
          api: 'modern-compiler',
          additionalData: `
            @use "~/assets/styles/variables" as *;
            @use "~/assets/styles/mixins" as *;
          `,
        },
      },
    },
    build: {
      rollupOptions: {
        output: {
          manualChunks: {
            vendor: ['vue', 'pinia'],
          },
        },
      },
      chunkSizeWarningLimit: 1000,
    },
  },

  // ── CSS entry ─────────────────────────────────────────────
  css: ['~/assets/styles/main.scss'],

  // ── App head ──────────────────────────────────────────────
  app: {
    head: {
      meta: [
        { name: 'viewport', content: 'width=device-width, initial-scale=1.0, maximum-scale=5.0, user-scalable=yes' },
        { name: 'theme-color', content: '#3780EB' },
      ],
      link: [
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' },
      ],
    },
  },

  // ── Experimental ──────────────────────────────────────────
  experimental: {
    payloadExtraction: false,
  },

  features: {
    devLogs: false,
  },
})
