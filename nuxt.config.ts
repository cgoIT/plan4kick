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
    '@nuxtjs/i18n',
    '@nuxt/test-utils',
    '@nuxt/image',
  ],

  imports: {
    presets: [
      {
        from: 'vue-i18n',
        imports: ['useI18n'],
      }
    ],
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
    strategy: 'prefix',
  },

  router: {
    options: {
      scrollBehaviorType: 'smooth',
    },
  },
})