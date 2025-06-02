<template>
  <default-layout>
    <error-display :error="error" />
  </default-layout>
</template>

<script setup lang="ts">
import ErrorDisplay from '~/components/common/error/ErrorDisplay.vue';

const DefaultLayout = defineAsyncComponent(() => import('@/layouts/default.vue'));

defineProps<{
  error: {
    type: object;
    required: true;
  };
}>();
</script>
