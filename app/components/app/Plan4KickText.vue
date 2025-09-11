<template>
  <span :class="[{ 'ml-4': !noPadding, '': noPadding }]">
    <!-- eslint-disable-next-line @intlify/vue-i18n/no-raw-text -->
    <span class="red">Plan</span><span>4Kick</span>
  </span>
</template>

<script setup lang="ts">
const props = defineProps<{
  noPadding?: boolean;
}>();

const noPadding = computed<boolean>(() => props.noPadding ?? false);
</script>

<style scoped lang="scss">
.text-content {
  margin-left: 1em; // Optional to make space between the logo and text
}

.red {
  color: var(--red-color);
}
</style>
