// @ts-check
import { createConfigForNuxt } from '@nuxt/eslint-config/flat';
import vuePlugin from 'eslint-plugin-vue';
import vueI18n from '@intlify/eslint-plugin-vue-i18n';

const ignores = [
  'node_modules/*',
  '.github/*',
  '.data/*',
  '.husky/*',
  '.idea/*',
  '.nuxt/*',
  '.output/*',
  '**/_locales/*',
  '**/*.json',
  '**/*.yaml',
  '**/*.yml',
];

const nuxtConfig = await createConfigForNuxt({
  features: {
    stylistic: {
      indent: 2,
      semi: true,
      quotes: 'single',
    },
  },
});

// zusätzlicher Block mit plugin:vue/recommended
const vueRecommendedConfig = {
  files: ['**/*.vue'],
  plugins: {
    vue: vuePlugin,
  },
  rules: {
    ...vuePlugin.configs['strongly-recommended'].rules,
  },
};

export default [
  {
    ignores,
  },
  ...nuxtConfig,
  vueRecommendedConfig,
  ...vueI18n.configs.recommended,
  {
    rules: {
      '@typescript-eslint/no-explicit-any': 'warn',
      '@intlify/vue-i18n/no-raw-text': 'error',
      '@intlify/vue-i18n/no-missing-keys': 'off',
      '@intlify/vue-i18n/no-deprecated-modulo-syntax': 'off',
      'vue/no-v-html': 'off',
      '@intlify/vue-i18n/no-v-html': 'off',
    },
  },
];
