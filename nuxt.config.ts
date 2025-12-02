// https://nuxt.com/docs/api/configuration/nuxt-config
import { readFileSync } from 'fs';
import tailwindcss from '@tailwindcss/vite';
import { pwaHeadLinks } from './pwa-head-links';
import { copyFile, mkdir, readdir } from 'node:fs/promises';
import { join } from 'node:path';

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
    'nuxt-csurf',
    '@nuxtjs/sitemap',
    '@nuxtjs/robots',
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
        ...pwaHeadLinks,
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

  site: {
    url: 'https://plan4kick.de',
    name: 'Plan4Kick',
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
      enabled: true,
      apiUrl: 'https://kurz.onl/api/v2',
      apiKey: '',
      expireIn: '60 days',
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

  routeRules: {
    '/_analytics/api/event': {
      csurf: false,
    },
  },

  compatibilityDate: '2025-07-22',

  nitro: {
    externals: {
      // @ts-expect-error: allow ist korrekt, aber in den Typen nicht bekannt
      allow: ['sharp'],
    },
    hooks: {
      compiled: async (nitro) => {
        // see: https://github.com/csstree/csstree/issues/314#issuecomment-2937931996
        const sourceBase = 'node_modules/.pnpm/css-tree@3.1.0/node_modules';
        const targetBase = 'node_modules';

        const items = [
          { src: 'css-tree/data', target: 'css-tree/data' },
          { src: 'mdn-data', target: 'mdn-data' },
          { src: 'mdn-data/api', target: 'mdn-data/api' },
          { src: 'mdn-data/css', target: 'mdn-data/css' },
          { src: 'mdn-data/l10n', target: 'mdn-data/l10n' },
        ];

        for (const item of items) {
          const source = new URL(join(sourceBase, item.src), import.meta.url).pathname;
          const target = join(nitro.options.output.serverDir, targetBase, item.target);
          const dir = await readdir(source, { withFileTypes: true });
          await mkdir(target, { recursive: true });
          await Promise.all(dir.map((file) => {
            if (file.isDirectory()) return Promise.resolve();
            return copyFile(`${source}/${file.name}`, `${target}/${file.name}`);
          }));
        }
      },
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

  csurf: {},

  eslint: {},

  i18n: {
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
    ignoredHostnames: ['localhost', '127.0.0.1'],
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
