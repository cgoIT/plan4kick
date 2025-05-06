// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({

  modules: [
    '@nuxt/eslint',
    '@nuxtjs/i18n',
    '@nuxt/test-utils',
    '@nuxt/image',
  ],

  imports: {
    transform: {
      exclude: [
        // Alles, was aus dem nuxt-open-fetch-Modul kommt
        /#open-fetch.*/,
      ],
    },
  },

  devtools: { enabled: true },

  // App configuration: https://v3.nuxtjs.org/api/configuration/nuxt.config#app
  app: {
    // Global page headers: https://v3.nuxtjs.org/api/configuration/nuxt.config#head
    head: {
      title: 'Spielplan Generator',
      htmlAttrs: { lang: 'de' },
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      ],
      link: [
        { rel: 'icon', type: 'image/png', href: '/images/logo.png' },
      ],
    },
    baseURL: '',
  },

  css: [
    '~/assets/styles/main.scss',
  ],

  router: {
    options: {
      scrollBehaviorType: 'smooth',
    },
  },

  runtimeConfig: {
    public: {
      autoFocusFirstInput: false,
    },
    kutt: {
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
      allowedHosts: ['spielplan.cgoit.de'],
    },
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

  openFetch: {
    clients: {
      kutt: {
        schema: 'https://docs.kutt.it/api.json',
      },
    },
  },
});
