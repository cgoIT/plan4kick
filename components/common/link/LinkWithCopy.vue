<template>
  <div class="flex items-center space-x-2 w-full">
    <nuxt-link
      :to="url"
      target="_blank"
      external
      class="w-2/3 link"
    >
      {{ url }}
    </nuxt-link>
    <p-button
      icon="pi pi-clipboard"
      severity="secondary"
      text
      title="Link kopieren"
      @click="copy"
    />
  </div>
</template>

<script setup lang="ts">
const props = defineProps<{
  url: string;
}>();

const url = computed<string>(() => props.url);

const { copyToClipboard } = useClipboard();
const toast = useToast();

const copy = async () => {
  if (await copyToClipboard(url.value)) {
    toast.add({
      severity: 'success',
      summary: 'Link kopiert',
      detail: 'Der Link wurde in die Zwischenablage kopiert.',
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

<style scoped lang="scss">
.link {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
</style>
