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
      :title="t('label')"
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
      summary: t('success.summary'),
      detail: t('success.detail'),
      life: 5000,
    });
  }
  else {
    toast.add({
      severity: 'error',
      summary: t('error.summary'),
      detail: t('error.detail'),
      life: 5000,
    });
  }
};
</script>

<i18n lang="yaml">
de:
  label: Link kopieren
  success:
    summary: Link kopiert
    detail: Der Link wurde in die Zwischenablage kopiert.
  error:
    summary: Fehler beim Kopieren
    detail: Bitte versuchen Sie es erneut.
</i18n>
