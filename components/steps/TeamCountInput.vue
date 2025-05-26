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
</template>

<script setup lang="ts">
const model = defineModel<number>({ default: 2 });

useAutoFocusFirstInput();

defineEmits(['next']);
</script>
