// https://nuxt.com/docs/api/configuration/nuxt-config
import { readFileSync } from 'fs';
import tailwindcss from '@tailwindcss/vite';

const pkg = JSON.parse(readFileSync('./package.json', 'utf-8'));

export default defineNuxtConfig({

  modules: [
    '@nuxt/eslint',
    '@nuxt/image',
    '@nuxt/test-utils',
    '@primevue/nuxt-module',
    '@nuxt/fonts',
    'nuxt-typed-router',
    'nuxt-security',
    '@nuxt/icon',
    '@nuxtjs/plausible',
    '@vite-pwa/nuxt',
    '@nuxtjs/i18n',
  ],

  devtools: { enabled: true },

  // App configuration: https://v3.nuxtjs.org/api/configuration/nuxt.config#app
  app: {
    // Global page headers: https://v3.nuxtjs.org/api/configuration/nuxt.config#head
    head: {
      htmlAttrs: { lang: 'de' },
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1, maximum-scale=1' },
        { name: 'description', content: 'Spielplan-Generator für Kinderfußball Festivals (U9, Minifußball)' },
      ],
      link: [
        { rel: 'icon', type: 'image/vnd.microsoft.icon', href: '/favicon.ico', sizes: '48x48' },
        { rel: 'icon', type: 'image/svg+xml', href: '/logo.svg', sizes: 'any' },
        { rel: 'apple-touch-icon', href: '/apple-touch-icon-180x180.png' },
        {
          rel: 'apple-touch-startup-image',
          media: 'screen and (device-width: 1024px) and (device-height: 1366px) and (-webkit-device-pixel-ratio: 2) and (orientation: portrait)',
          href: '/apple-splash-portrait-light-2048x2732.png',
        },
        {
          rel: 'apple-touch-startup-image',
          media: 'screen and (device-width: 1024px) and (device-height: 1366px) and (-webkit-device-pixel-ratio: 2) and (orientation: landscape)',
          href: '/apple-splash-landscape-light-2732x2048.png',
        },
        {
          rel: 'apple-touch-startup-image',
          media: 'screen and (prefers-color-scheme: dark) and (device-width: 1024px) and (device-height: 1366px) and (-webkit-device-pixel-ratio: 2) and (orientation: portrait)',
          href: '/apple-splash-portrait-dark-2048x2732.png',
        },
        {
          rel: 'apple-touch-startup-image',
          media: 'screen and (prefers-color-scheme: dark) and (device-width: 1024px) and (device-height: 1366px) and (-webkit-device-pixel-ratio: 2) and (orientation: landscape)',
          href: '/apple-splash-landscape-dark-2732x2048.png',
        },
        {
          rel: 'apple-touch-startup-image',
          media: 'screen and (device-width: 834px) and (device-height: 1194px) and (-webkit-device-pixel-ratio: 2) and (orientation: portrait)',
          href: '/apple-splash-portrait-light-1668x2388.png',
        },
        {
          rel: 'apple-touch-startup-image',
          media: 'screen and (device-width: 834px) and (device-height: 1194px) and (-webkit-device-pixel-ratio: 2) and (orientation: landscape)',
          href: '/apple-splash-landscape-light-2388x1668.png',
        },
        {
          rel: 'apple-touch-startup-image',
          media: 'screen and (prefers-color-scheme: dark) and (device-width: 834px) and (device-height: 1194px) and (-webkit-device-pixel-ratio: 2) and (orientation: portrait)',
          href: '/apple-splash-portrait-dark-1668x2388.png',
        },
        {
          rel: 'apple-touch-startup-image',
          media: 'screen and (prefers-color-scheme: dark) and (device-width: 834px) and (device-height: 1194px) and (-webkit-device-pixel-ratio: 2) and (orientation: landscape)',
          href: '/apple-splash-landscape-dark-2388x1668.png',
        },
        {
          rel: 'apple-touch-startup-image',
          media: 'screen and (device-width: 768px) and (device-height: 1024px) and (-webkit-device-pixel-ratio: 2) and (orientation: portrait)',
          href: '/apple-splash-portrait-light-1536x2048.png',
        },
        {
          rel: 'apple-touch-startup-image',
          media: 'screen and (device-width: 768px) and (device-height: 1024px) and (-webkit-device-pixel-ratio: 2) and (orientation: landscape)',
          href: '/apple-splash-landscape-light-2048x1536.png',
        },
        {
          rel: 'apple-touch-startup-image',
          media: 'screen and (prefers-color-scheme: dark) and (device-width: 768px) and (device-height: 1024px) and (-webkit-device-pixel-ratio: 2) and (orientation: portrait)',
          href: '/apple-splash-portrait-dark-1536x2048.png',
        },
        {
          rel: 'apple-touch-startup-image',
          media: 'screen and (prefers-color-scheme: dark) and (device-width: 768px) and (device-height: 1024px) and (-webkit-device-pixel-ratio: 2) and (orientation: landscape)',
          href: '/apple-splash-landscape-dark-2048x1536.png',
        },
        {
          rel: 'apple-touch-startup-image',
          media: 'screen and (device-width: 834px) and (device-height: 1112px) and (-webkit-device-pixel-ratio: 2) and (orientation: portrait)',
          href: '/apple-splash-portrait-light-1668x2224.png',
        },
        {
          rel: 'apple-touch-startup-image',
          media: 'screen and (device-width: 834px) and (device-height: 1112px) and (-webkit-device-pixel-ratio: 2) and (orientation: landscape)',
          href: '/apple-splash-landscape-light-2224x1668.png',
        },
        {
          rel: 'apple-touch-startup-image',
          media: 'screen and (prefers-color-scheme: dark) and (device-width: 834px) and (device-height: 1112px) and (-webkit-device-pixel-ratio: 2) and (orientation: portrait)',
          href: '/apple-splash-portrait-dark-1668x2224.png',
        },
        {
          rel: 'apple-touch-startup-image',
          media: 'screen and (prefers-color-scheme: dark) and (device-width: 834px) and (device-height: 1112px) and (-webkit-device-pixel-ratio: 2) and (orientation: landscape)',
          href: '/apple-splash-landscape-dark-2224x1668.png',
        },
        {
          rel: 'apple-touch-startup-image',
          media: 'screen and (device-width: 810px) and (device-height: 1080px) and (-webkit-device-pixel-ratio: 2) and (orientation: portrait)',
          href: '/apple-splash-portrait-light-1620x2160.png',
        },
        {
          rel: 'apple-touch-startup-image',
          media: 'screen and (device-width: 810px) and (device-height: 1080px) and (-webkit-device-pixel-ratio: 2) and (orientation: landscape)',
          href: '/apple-splash-landscape-light-2160x1620.png',
        },
        {
          rel: 'apple-touch-startup-image',
          media: 'screen and (prefers-color-scheme: dark) and (device-width: 810px) and (device-height: 1080px) and (-webkit-device-pixel-ratio: 2) and (orientation: portrait)',
          href: '/apple-splash-portrait-dark-1620x2160.png',
        },
        {
          rel: 'apple-touch-startup-image',
          media: 'screen and (prefers-color-scheme: dark) and (device-width: 810px) and (device-height: 1080px) and (-webkit-device-pixel-ratio: 2) and (orientation: landscape)',
          href: '/apple-splash-landscape-dark-2160x1620.png',
        },
        {
          rel: 'apple-touch-startup-image',
          media: 'screen and (device-width: 430px) and (device-height: 932px) and (-webkit-device-pixel-ratio: 3) and (orientation: portrait)',
          href: '/apple-splash-portrait-light-1290x2796.png',
        },
        {
          rel: 'apple-touch-startup-image',
          media: 'screen and (device-width: 430px) and (device-height: 932px) and (-webkit-device-pixel-ratio: 3) and (orientation: landscape)',
          href: '/apple-splash-landscape-light-2796x1290.png',
        },
        {
          rel: 'apple-touch-startup-image',
          media: 'screen and (prefers-color-scheme: dark) and (device-width: 430px) and (device-height: 932px) and (-webkit-device-pixel-ratio: 3) and (orientation: portrait)',
          href: '/apple-splash-portrait-dark-1290x2796.png',
        },
        {
          rel: 'apple-touch-startup-image',
          media: 'screen and (prefers-color-scheme: dark) and (device-width: 430px) and (device-height: 932px) and (-webkit-device-pixel-ratio: 3) and (orientation: landscape)',
          href: '/apple-splash-landscape-dark-2796x1290.png',
        },
        {
          rel: 'apple-touch-startup-image',
          media: 'screen and (device-width: 393px) and (device-height: 852px) and (-webkit-device-pixel-ratio: 3) and (orientation: portrait)',
          href: '/apple-splash-portrait-light-1179x2556.png',
        },
        {
          rel: 'apple-touch-startup-image',
          media: 'screen and (device-width: 393px) and (device-height: 852px) and (-webkit-device-pixel-ratio: 3) and (orientation: landscape)',
          href: '/apple-splash-landscape-light-2556x1179.png',
        },
        {
          rel: 'apple-touch-startup-image',
          media: 'screen and (prefers-color-scheme: dark) and (device-width: 393px) and (device-height: 852px) and (-webkit-device-pixel-ratio: 3) and (orientation: portrait)',
          href: '/apple-splash-portrait-dark-1179x2556.png',
        },
        {
          rel: 'apple-touch-startup-image',
          media: 'screen and (prefers-color-scheme: dark) and (device-width: 393px) and (device-height: 852px) and (-webkit-device-pixel-ratio: 3) and (orientation: landscape)',
          href: '/apple-splash-landscape-dark-2556x1179.png',
        },
        {
          rel: 'apple-touch-startup-image',
          media: 'screen and (device-width: 428px) and (device-height: 926px) and (-webkit-device-pixel-ratio: 3) and (orientation: portrait)',
          href: '/apple-splash-portrait-light-1284x2778.png',
        },
        {
          rel: 'apple-touch-startup-image',
          media: 'screen and (device-width: 428px) and (device-height: 926px) and (-webkit-device-pixel-ratio: 3) and (orientation: landscape)',
          href: '/apple-splash-landscape-light-2778x1284.png',
        },
        {
          rel: 'apple-touch-startup-image',
          media: 'screen and (prefers-color-scheme: dark) and (device-width: 428px) and (device-height: 926px) and (-webkit-device-pixel-ratio: 3) and (orientation: portrait)',
          href: '/apple-splash-portrait-dark-1284x2778.png',
        },
        {
          rel: 'apple-touch-startup-image',
          media: 'screen and (prefers-color-scheme: dark) and (device-width: 428px) and (device-height: 926px) and (-webkit-device-pixel-ratio: 3) and (orientation: landscape)',
          href: '/apple-splash-landscape-dark-2778x1284.png',
        },
        {
          rel: 'apple-touch-startup-image',
          media: 'screen and (device-width: 390px) and (device-height: 844px) and (-webkit-device-pixel-ratio: 3) and (orientation: portrait)',
          href: '/apple-splash-portrait-light-1170x2532.png',
        },
        {
          rel: 'apple-touch-startup-image',
          media: 'screen and (device-width: 390px) and (device-height: 844px) and (-webkit-device-pixel-ratio: 3) and (orientation: landscape)',
          href: '/apple-splash-landscape-light-2532x1170.png',
        },
        {
          rel: 'apple-touch-startup-image',
          media: 'screen and (prefers-color-scheme: dark) and (device-width: 390px) and (device-height: 844px) and (-webkit-device-pixel-ratio: 3) and (orientation: portrait)',
          href: '/apple-splash-portrait-dark-1170x2532.png',
        },
        {
          rel: 'apple-touch-startup-image',
          media: 'screen and (prefers-color-scheme: dark) and (device-width: 390px) and (device-height: 844px) and (-webkit-device-pixel-ratio: 3) and (orientation: landscape)',
          href: '/apple-splash-landscape-dark-2532x1170.png',
        },
        {
          rel: 'apple-touch-startup-image',
          media: 'screen and (device-width: 375px) and (device-height: 812px) and (-webkit-device-pixel-ratio: 3) and (orientation: portrait)',
          href: '/apple-splash-portrait-light-1125x2436.png',
        },
        {
          rel: 'apple-touch-startup-image',
          media: 'screen and (device-width: 375px) and (device-height: 812px) and (-webkit-device-pixel-ratio: 3) and (orientation: landscape)',
          href: '/apple-splash-landscape-light-2436x1125.png',
        },
        {
          rel: 'apple-touch-startup-image',
          media: 'screen and (prefers-color-scheme: dark) and (device-width: 375px) and (device-height: 812px) and (-webkit-device-pixel-ratio: 3) and (orientation: portrait)',
          href: '/apple-splash-portrait-dark-1125x2436.png',
        },
        {
          rel: 'apple-touch-startup-image',
          media: 'screen and (prefers-color-scheme: dark) and (device-width: 375px) and (device-height: 812px) and (-webkit-device-pixel-ratio: 3) and (orientation: landscape)',
          href: '/apple-splash-landscape-dark-2436x1125.png',
        },
        {
          rel: 'apple-touch-startup-image',
          media: 'screen and (device-width: 414px) and (device-height: 896px) and (-webkit-device-pixel-ratio: 3) and (orientation: portrait)',
          href: '/apple-splash-portrait-light-1242x2688.png',
        },
        {
          rel: 'apple-touch-startup-image',
          media: 'screen and (device-width: 414px) and (device-height: 896px) and (-webkit-device-pixel-ratio: 3) and (orientation: landscape)',
          href: '/apple-splash-landscape-light-2688x1242.png',
        },
        {
          rel: 'apple-touch-startup-image',
          media: 'screen and (prefers-color-scheme: dark) and (device-width: 414px) and (device-height: 896px) and (-webkit-device-pixel-ratio: 3) and (orientation: portrait)',
          href: '/apple-splash-portrait-dark-1242x2688.png',
        },
        {
          rel: 'apple-touch-startup-image',
          media: 'screen and (prefers-color-scheme: dark) and (device-width: 414px) and (device-height: 896px) and (-webkit-device-pixel-ratio: 3) and (orientation: landscape)',
          href: '/apple-splash-landscape-dark-2688x1242.png',
        },
        {
          rel: 'apple-touch-startup-image',
          media: 'screen and (device-width: 414px) and (device-height: 896px) and (-webkit-device-pixel-ratio: 2) and (orientation: portrait)',
          href: '/apple-splash-portrait-light-828x1792.png',
        },
        {
          rel: 'apple-touch-startup-image',
          media: 'screen and (device-width: 414px) and (device-height: 896px) and (-webkit-device-pixel-ratio: 2) and (orientation: landscape)',
          href: '/apple-splash-landscape-light-1792x828.png',
        },
        {
          rel: 'apple-touch-startup-image',
          media: 'screen and (prefers-color-scheme: dark) and (device-width: 414px) and (device-height: 896px) and (-webkit-device-pixel-ratio: 2) and (orientation: portrait)',
          href: '/apple-splash-portrait-dark-828x1792.png',
        },
        {
          rel: 'apple-touch-startup-image',
          media: 'screen and (prefers-color-scheme: dark) and (device-width: 414px) and (device-height: 896px) and (-webkit-device-pixel-ratio: 2) and (orientation: landscape)',
          href: '/apple-splash-landscape-dark-1792x828.png',
        },
        {
          rel: 'apple-touch-startup-image',
          media: 'screen and (device-width: 414px) and (device-height: 736px) and (-webkit-device-pixel-ratio: 3) and (orientation: portrait)',
          href: '/apple-splash-portrait-light-1242x2208.png',
        },
        {
          rel: 'apple-touch-startup-image',
          media: 'screen and (device-width: 414px) and (device-height: 736px) and (-webkit-device-pixel-ratio: 3) and (orientation: landscape)',
          href: '/apple-splash-landscape-light-2208x1242.png',
        },
        {
          rel: 'apple-touch-startup-image',
          media: 'screen and (prefers-color-scheme: dark) and (device-width: 414px) and (device-height: 736px) and (-webkit-device-pixel-ratio: 3) and (orientation: portrait)',
          href: '/apple-splash-portrait-dark-1242x2208.png',
        },
        {
          rel: 'apple-touch-startup-image',
          media: 'screen and (prefers-color-scheme: dark) and (device-width: 414px) and (device-height: 736px) and (-webkit-device-pixel-ratio: 3) and (orientation: landscape)',
          href: '/apple-splash-landscape-dark-2208x1242.png',
        },
        {
          rel: 'apple-touch-startup-image',
          media: 'screen and (device-width: 375px) and (device-height: 667px) and (-webkit-device-pixel-ratio: 2) and (orientation: portrait)',
          href: '/apple-splash-portrait-light-750x1334.png',
        },
        {
          rel: 'apple-touch-startup-image',
          media: 'screen and (device-width: 375px) and (device-height: 667px) and (-webkit-device-pixel-ratio: 2) and (orientation: landscape)',
          href: '/apple-splash-landscape-light-1334x750.png',
        },
        {
          rel: 'apple-touch-startup-image',
          media: 'screen and (prefers-color-scheme: dark) and (device-width: 375px) and (device-height: 667px) and (-webkit-device-pixel-ratio: 2) and (orientation: portrait)',
          href: '/apple-splash-portrait-dark-750x1334.png',
        },
        {
          rel: 'apple-touch-startup-image',
          media: 'screen and (prefers-color-scheme: dark) and (device-width: 375px) and (device-height: 667px) and (-webkit-device-pixel-ratio: 2) and (orientation: landscape)',
          href: '/apple-splash-landscape-dark-1334x750.png',
        },
        {
          rel: 'apple-touch-startup-image',
          media: 'screen and (device-width: 320px) and (device-height: 568px) and (-webkit-device-pixel-ratio: 2) and (orientation: portrait)',
          href: '/apple-splash-portrait-light-640x1136.png',
        },
        {
          rel: 'apple-touch-startup-image',
          media: 'screen and (device-width: 320px) and (device-height: 568px) and (-webkit-device-pixel-ratio: 2) and (orientation: landscape)',
          href: '/apple-splash-landscape-light-1136x640.png',
        },
        {
          rel: 'apple-touch-startup-image',
          media: 'screen and (prefers-color-scheme: dark) and (device-width: 320px) and (device-height: 568px) and (-webkit-device-pixel-ratio: 2) and (orientation: portrait)',
          href: '/apple-splash-portrait-dark-640x1136.png',
        },
        {
          rel: 'apple-touch-startup-image',
          media: 'screen and (prefers-color-scheme: dark) and (device-width: 320px) and (device-height: 568px) and (-webkit-device-pixel-ratio: 2) and (orientation: landscape)',
          href: '/apple-splash-landscape-dark-1136x640.png',
        },
      ],
    },
    baseURL: '',
  },

  css: [
    '~/assets/main.css',
    '~/assets/styles.scss',
  ],

  vue: {
    compilerOptions: {
      isCustomElement: tag => tag === 'altcha-widget',
    },
  },

  router: {
    options: {
      scrollBehaviorType: 'smooth',
    },
  },

  runtimeConfig: {
    public: {
      autoFocusFirstInput: false,
      appVersion: pkg.version,
    },
    altcha: {
      hmacKey: '',
    },
    kutt: {
      enabled: process.env.KUTT_ENABLED === 'true',
      apiUrl: process.env.KUTT_API_URL,
      apiKey: process.env.KUTT_API_KEY,
      expireIn: process.env.KUTT_EXPIRE_IN,
    },
    smtp: {
      host: '',
      port: '',
      secure: '',
      from: '',
      user: '',
      pass: '',
    },
  },

  compatibilityDate: '2024-11-01',

  nitro: {
    externals: {
      // @ts-expect-error: allow ist korrekt, aber in den Typen nicht bekannt
      allow: ['sharp'],
    },
    prerender: {
      routes: ['/'],
    },
  },

  vite: {
    server: {
      allowedHosts: ['spielplan.cgoit.de', 'plan4kick.de'],
    },
    build: {
      chunkSizeWarningLimit: 600,
    },
    plugins: [
      tailwindcss(),
      {
        apply: 'build',
        name: 'vite-plugin-ignore-sourcemap-warnings',
        configResolved(config) {
          const originalOnWarn = config.build.rollupOptions.onwarn;
          config.build.rollupOptions.onwarn = (warning, warn) => {
            if (
              warning.code === 'SOURCEMAP_BROKEN'
              && warning.plugin === '@tailwindcss/vite:generate:build'
            ) {
              return;
            }

            if (originalOnWarn) {
              originalOnWarn(
                warning, warn,
              );
            }
            else {
              warn(
                warning,
              );
            }
          };
        },
      },
    ],
  },

  typescript: {
    typeCheck: true,
  },

  eslint: {},

  i18n: {
    bundle: {
      optimizeTranslationDirective: false,
    },
    compilation: {
      strictMessage: false,
      escapeHtml: true,
    },
    langDir: 'locales',
    locales: [
      {
        code: 'de',
        language: 'de-DE',
        file: 'de.json',
        name: 'German',
      },
    ],
    debug: false,
    defaultLocale: 'de',
    strategy: 'prefix_except_default',
  },

  plausible: {
    ignoredHostnames: ['localhost'],
    proxy: true,
    apiHost: 'https://analytics.server-zugang.eu',
    autoOutboundTracking: true,
    logIgnoredEvents: true,
    proxyBaseEndpoint: '_analytics',
  },

  primevue: {
    autoImport: true,
    components: {
      name: ({ name }) => {
        switch (name) {
          case 'Button':
          case 'Select':
          case 'Dialog':
          case 'Form':
          case 'Textarea':
            return `P${name}`;
          default:
            return name;
        }
      },
    },
    importTheme: {
      from: '@/themes/plan4kick.ts',
    },
  },

  pwa: {
    strategies: 'generateSW',
    registerType: 'autoUpdate',
    manifest: {
      name: 'Plan4Kick - Dein Spielplan-Generator',
      short_name: 'Plan4Kick',
      theme_color: '#c93d37',
      icons: [
        {
          src: 'pwa-192x192.png',
          sizes: '192x192',
          type: 'image/png',
        },
        {
          src: 'pwa-512x512.png',
          sizes: '512x512',
          type: 'image/png',
        },
        {
          src: 'pwa-512x512.png',
          sizes: '512x512',
          type: 'image/png',
          purpose: 'any maskable',
        },
      ],
      screenshots: [
        {
          src: 'screenshot-homepage-wide-1569x698.png',
          sizes: '1569x698',
          type: 'image/png',
          form_factor: 'wide',
          label: 'Plan4Kick - Startseite',
        },
        {
          src: 'screenshot-homepage-774x1062.png',
          sizes: '774x1062',
          type: 'image/png',
          label: 'Plan4Kick - Spielplan-Generator',
        },
      ],
    },
    workbox: {
      globPatterns: ['**/*.{js,css,html,png,svg,ico}'],
      cleanupOutdatedCaches: true,
      clientsClaim: true,
      runtimeCaching: [
        {
          urlPattern: /\.(?:png|jpg|jpeg|svg|gif)$/,
          handler: 'CacheFirst',
          options: {
            cacheName: 'image-cache',
            expiration: {
              maxEntries: 100,
              maxAgeSeconds: 7 * 24 * 60 * 60, // 1 week
            },
          },
        },
      ],
    },
    injectManifest: {
      globPatterns: ['**/*.{js,css,html,png,svg,ico}'],
    },
    client: {
      installPrompt: true,
      periodicSyncForUpdates: 3600,
    },
    devOptions: {
      enabled: true,
      suppressWarnings: true,
      navigateFallback: '/',
      navigateFallbackAllowlist: [/^\/$/],
      type: 'module',
    },
  },

  security: {
    headers: {
      crossOriginEmbedderPolicy: process.env.NODE_ENV === 'development' ? 'unsafe-none' : 'require-corp', // https://github.com/Baroshem/nuxt-security/issues/101
      contentSecurityPolicy: {
        'upgrade-insecure-requests': process.env.NODE_ENV === 'development' ? false : true, // USE ONLY IN DEV MODE
        'script-src-attr': ['unsafe-inline'],
      },
    },
    corsHandler: {
      origin: '*',
    },
  },

  tailwindcss: {
    safelist: [
      'altcha-error',
    ],
  },
});
