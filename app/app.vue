<template>
  <nuxt-pwa-manifest />
  <nuxt-loading-indicator />
  <nuxt-layout>
    <nuxt-error-boundary>
      <nuxt-page />
      <template #error="{ error }">
        <error-display :error="error" />
      </template>
    </nuxt-error-boundary>
  </nuxt-layout>
</template>

<script setup lang="ts">
import ErrorDisplay from './components/common/error/ErrorDisplay.vue';
import type { ResolvableTitleTemplate } from '@unhead/vue';

useHead({
  titleTemplate: (titleChunk: ResolvableTitleTemplate | undefined) => {
    return titleChunk ? `${titleChunk} - Plan4Kick` : 'Plan4Kick';
  },
});

useSeoMeta({
  robots: 'index, follow',
  ogImage: 'https://plan4kick.de/logo.svg',
});
</script>
