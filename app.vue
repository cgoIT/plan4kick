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
const { t } = useI18n();

const plausibleScript: {
  'src': string;
  'async': boolean;
  'defer': boolean;
  'data-domain': string;
  'data-api': string;
} = {
  'src': '/analytics/script.js',
  'async': true,
  'defer': true,
  'data-domain': 'plan4kick.de',
  'data-api': '/analytics/event',
};

useHead({
  script: [plausibleScript],
  titleTemplate: (pageTitle: string | undefined) => ((pageTitle != null)
    ? `${pageTitle} - ${t('common.meta.siteName')}`
    : t('common.meta.siteName')),
});

useSeoMeta({
  robots: 'index, follow',
  ogImage: 'https://plan4kick.de/images/logo.png',
});
</script>
