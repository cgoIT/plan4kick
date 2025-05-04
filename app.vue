<!--
  To be able to use a valid component name (=use multiple words instead of nuxt standard "default")
  for the layout a StandardLayout is created and used. This will be used as the default layout for
  our application and could be overridden on a per page basis.

  see: https://nuxt.com/docs/guide/directory-structure/layouts
-->
<template>
  <nuxt-layout name="standard-layout">
    <nuxt-page />
  </nuxt-layout>
</template>

<script setup lang="ts">
import type { Script } from '@unhead/schema';

const config = useRuntimeConfig();

const { t } = useI18n();

/**
 * This is a replacement for the same configuration within the 'nuxt.config.ts'.
 *
 * This is necessary, because we want to use ENV variables within the definition,
 * but within the 'nuxt.config.ts' you cannot use the runtime-config, because the
 * Nuxt config needs to be initialized before it can be used. Using 'process.env'
 * variables within the Nuxt config isn't an alternative, because those values are
 * statically replaced at build-time.
 */
const baseURL = config.app.baseURL !== '/' ? config.app.baseURL : '';
useHeadSafe({
  link: [
    { rel: 'icon', href: `${baseURL}/favicon.ico` },
  ],
  titleTemplate: (siteName: string | undefined) => ((siteName != null)
    ? t('common.meta.pageTitle', { title: siteName })
    : t('common.meta.pageTitle')
  ),
});

const plausibleScript: Script = {
  src: '/analytics/script.js',
  async: true,
  defer: true,
};

plausibleScript['data-domain'] = 'spielplan.svv10.de';
plausibleScript['data-api'] = '/analytics/event';

useHead({
  script: [plausibleScript],
});
</script>
