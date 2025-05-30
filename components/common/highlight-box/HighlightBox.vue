<template>
  <div class="highlight">
    <div
      class="p-4 bg-surface-0 dark:bg-surface-900 h-full"
      style="border-radius: 8px"
    >
      <div
        :class="['flex', 'items-center', 'justify-center', 'mb-4', colorVariants[props.color].bgColor]"
        style="width: 3.5rem; height: 3.5rem; border-radius: 10px"
      >
        <i :class="['pi', 'pi-fw', '!text-2xl', colorVariants[props.color].color, props.icon]" />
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
import type { ColorVariants, HighlightBoxProps } from './highlight-box';

defineProps<{
  props: HighlightBoxProps;
}>();

const colorVariants: ColorVariants = {
  yellow: { color: 'text-yellow-700', bgColor: 'bg-yellow-200' },
  cyan: { color: 'text-cyan-700', bgColor: 'bg-cyan-200' },
  indigo: { color: 'text-indigo-700', bgColor: 'bg-indigo-200' },
  slate: { color: 'text-slate-700', bgColor: 'bg-slate-200' },
  pink: { color: 'text-pink-700', bgColor: 'bg-pink-200' },
  orange: { color: 'text-orange-700', bgColor: 'bg-orange-200' },
  teal: { color: 'text-teal-700', bgColor: 'bg-teal-200' },
  blue: { color: 'text-blue-700', bgColor: 'bg-blue-200' },
  purple: { color: 'text-purple-700', bgColor: 'bg-purple-200' },
};
</script>

<style scoped lang="scss">
.highlight {
  height: 180px;
  padding: 2px;
  border-radius: 10px;
  background-color: var(--color-surface-200);
}
</style>
