// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2024-11-01',
  devtools: { enabled: true },

  typescript: {
    typeCheck: true,
  },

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
    },
    baseURL: '/',
  },

  css: [
    '~/assets/styles/main.scss',
  ],

  modules: [
    '@nuxt/eslint',
    '@nuxt/fonts',
    '@nuxtjs/i18n',
    '@nuxt/icon',
    '@nuxt/image',
    '@nuxt/test-utils',
    '@nuxt/ui',
    '@nuxt/content',
  ],

  imports: {
    autoImport: false,
  },

  i18n: {
    compilation: {
      strictMessage: false,
      escapeHtml: true,
    },
    langDir: 'locales',
    locales: [
      {
        code: 'de',
        iso: 'de-DE',
        file: 'de.json',
        name: 'German',
      },
    ],
    debug: false,
    defaultLocale: 'de',
    strategy: 'prefix',
    vueI18n: './i18n.config.ts',
  },

  router: {
    options: {
      scrollBehaviorType: 'smooth',
    },
  },
})