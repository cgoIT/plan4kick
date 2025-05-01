<template>
  <div class="flex items-center space-x-2">
    <a
      :href="shortLink"
      target="_blank"
      rel="noopener"
      class="text-blue-600 hover:underline"
    >
      {{ shortLink }}
    </a>
    <button
      class="text-gray-500 hover:text-blue-600"
      title="Link kopieren"
      @click="copyToClipboard"
    >
      📋
    </button>
    <transition name="fade">
      <span
        v-if="copied"
        class="text-green-600 text-sm"
      >{{ t('common.success_link_copied_to_clipboard') }}</span>
    </transition>
  </div>
</template>

<script setup lang="ts">
import type { Shortlink } from '~/utils/types/types';

const model = defineModel<Shortlink>({ default: { link: '' } as Shortlink });
const props = defineProps({
  url: {
    type: String,
    required: true,
  },
});

const { t } = useI18n();

const shortLink = computed(() => model.value.link);
const longUrl = ref<string>(props.url);
const copied = ref(false);

watch(
  [longUrl],
  async () => {
    model.value = await getShareLink(longUrl.value, model.value);
  },
  { immediate: true },
);

const copyToClipboard = async () => {
  try {
    await navigator.clipboard.writeText(model.value.link);
    copied.value = true;
    setTimeout(() => {
      copied.value = false;
    }, 2000);
  }
  catch (err) {
    console.error('Fehler beim Kopieren:', err);
  }
};
</script>

<style scoped lang="scss">
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
