<template>
  <link-with-copy :url="shortLink.link" />
</template>

<script setup lang="ts">
import LinkWithCopy from '~/components/common/link/LinkWithCopy.vue';
import type { Shortlink } from '~/utils/types/types';

const props = defineProps<{
  url: string;
}>();

const { getShareLink } = useLinkTools();

const shortLink = ref<Shortlink>({ link: '' });
const longUrl = ref<string>(props.url);

watch(
  [longUrl],
  async () => {
    shortLink.value = await getShareLink(longUrl.value, shortLink.value);
  },
  { immediate: true },
);
</script>
