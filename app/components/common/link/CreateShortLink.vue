<template>
  <link-with-copy :url="shortLink.link" />
</template>

<script setup lang="ts">
import LinkWithCopy from '~/components/common/link/LinkWithCopy.vue';
import type { Shortlink } from '~/types/short-link';

const shortLink = defineModel<Shortlink>('shortLink', {
  default: () => ({ link: '' }),
});

const props = defineProps<{
  url: string;
}>();

const { $linkTools } = useNuxtApp();

const longUrl = ref<string>(props.url);

watch(
  longUrl,
  async () => {
    shortLink.value = await $linkTools.getShareLink(longUrl.value, shortLink.value);
  },
  { immediate: true },
);
</script>
