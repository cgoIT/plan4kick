<template>
  <div class="highlight">
    <div
      class="p-4 bg-surface-0 dark:bg-surface-900 h-full"
      style="border-radius: 8px"
    >
      <div
        :class="['flex', 'items-center', 'justify-center', 'mb-4', `bg-${props.color}-200`]"
        style="width: 3.5rem; height: 3.5rem; border-radius: 10px"
      >
        <i :class="['pi', 'pi-fw', '!text-2xl', `text-${props.color}-700`, props.icon]" />
      </div>
      <div class="mt-6 mb-1 text-surface-900 dark:text-surface-0 text-xl font-semibold">
        {{ props.heading }}
      </div>
      <div
        v-if="props.subHeading != null"
        class="text-surface-600 dark:text-surface-200"
      >
        {{ props.subHeading }}
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { HighlightBoxProps } from './highlight-box';

defineProps<{
  props: HighlightBoxProps;
}>();
</script>

<style scoped lang="scss">
.highlight {
  height: 180px;
  padding: 2px;
  border-radius: 10px;
  background-color: var(--color-surface-200);
}
</style>
