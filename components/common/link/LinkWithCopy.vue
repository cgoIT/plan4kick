<template>
  <div class="flex items-center space-x-2 w-full">
    <nuxt-link
      :to="url"
      target="_blank"
      external
      class="w-2/3 overflow-hidden text-ellipsis whitespace-nowrap"
    >
      {{ url }}
    </nuxt-link>
    <p-button
      icon="pi pi-clipboard"
      severity="secondary"
      text
      :title="t('link_with_copy.label')?.toLocaleString()"
      @click="copy"
    />
  </div>
</template>

<script setup lang="ts">
const props = defineProps<{
  url: string;
}>();

const url = computed<string>(() => props.url);

const { t } = useI18n();
const { copyToClipboard } = useClipboard();
const toast = useToast();

const copy = async () => {
  if (await copyToClipboard(url.value)) {
    toast.add({
      severity: 'success',
      summary: t('link_with_copy.success.summary')?.toLocaleString(),
      detail: t('link_with_copy.success.detail')?.toLocaleString(),
      life: 5000,
    });
  }
  else {
    toast.add({
      severity: 'error',
      summary: 'Fehler beim Kopieren',
      detail: 'Bitte versuchen Sie es erneut.',
      life: 5000,
    });
  }
};
</script>
