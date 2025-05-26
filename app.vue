<template>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>

<script setup lang="ts">
useHead({
  titleTemplate: (titleChunk) => {
    return titleChunk ? `${titleChunk} - Plan4Kick` : 'Plan4Kick';
  },
});

useSeoMeta({
  robots: 'index, follow',
  ogImage: 'https://plan4kick.de/images/logo.png',
});
</script>
