<template>
  <h1>Anzahl Teams</h1>
  <div>
    <input
      v-model="model"
      type="number"
      min="2"
      placeholder="Anzahl der Mannschaften"
      @keydown.enter="$emit('next')"
    >
  </div>
  <button
    :disabled="model < 2"
    @click="$emit('next')"
  >
    {{ t('common.labels.continue') }}
  </button>
</template>

<script setup lang="ts">
const model = defineModel<number>({ default: 2 });

const { t } = useI18n();

useAutoFocusFirstInput();

defineEmits(['next']);
</script>
