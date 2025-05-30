<template>
  <default-layout>
    <error-display :error="error" />
  </default-layout>
</template>

<script setup lang="ts">
import DefaultLayout from './layouts/default.vue';
import ErrorDisplay from '~/components/common/error/ErrorDisplay.vue';

defineProps({
  error: {
    type: Object,
    required: true,
  },
});
</script>
