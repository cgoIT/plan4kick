<template>
  <span v-html="translatedText" />
</template>

<script setup lang="ts">
const props = defineProps<{
  path: string;
  values?: Record<string, string | number>;
}>();

const { t } = useI18n();
const translatedText = computed(() => t(props.path, props.values || {}));
</script>
