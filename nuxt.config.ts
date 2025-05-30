// https://nuxt.com/docs/api/configuration/nuxt-config
import { readFileSync } from 'fs';
import tailwindcss from '@tailwindcss/vite';
import { visualizer } from 'rollup-plugin-visualizer';

const pkg = JSON.parse(readFileSync('./package.json', 'utf-8'));

export default defineNuxtConfig({

  modules: [
    '@nuxt/eslint',
    '@nuxt/image',
    '@nuxt/test-utils',
    '@primevue/nuxt-module',
    'nuxt-i18n-micro',
    '@nuxt/fonts',
    'nuxt-typed-router',
    'nuxt-security',
    '@nuxt/icon',
    '@nuxtjs/plausible',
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
        { rel: 'icon', type: 'image/svg+xml', href: '/logo.svg' },
      ],
    },
    baseURL: '',
  },

  css: [
    '~/assets/main.css',
    '~/assets/styles.scss',
  ],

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
    kutt: {
      enabled: process.env.KUTT_ENABLED === 'true',
      apiUrl: process.env.KUTT_API_URL,
      apiKey: process.env.KUTT_API_KEY,
      expireIn: process.env.KUTT_EXPIRE_IN,
    },
  },

  compatibilityDate: '2024-11-01',

  nitro: {
    externals: {
      // @ts-expect-error: allow ist korrekt, aber in den Typen nicht bekannt
      allow: ['sharp'],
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
      visualizer({
        filename: './stats.html', // Outputs the analysis to stats.html
      }),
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

  eslint: {
    config: {
      stylistic: {
        semi: true,
        quotes: 'single',
      },
    },
  },

  i18n: {
    baseUrl: 'https://plan4kick.de',
    locales: [
      {
        code: 'de',
        iso: 'de-DE',
        dir: 'ltr',
      },
    ],
    defaultLocale: 'de',
    meta: true,
    strategy: 'prefix_except_default',
    debug: false,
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
});
