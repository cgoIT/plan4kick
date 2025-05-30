<template>
  <nuxt-link
    v-if="item.route != null"
    v-ripple
    class="flex items-center"
    :to="item.route"
    v-bind="action"
  >
    <icon
      v-if="item.icon != null"
      :name="item.icon"
    />
    <span>{{ item.label }}</span>
    <badge
      v-if="item.badge"
      :class="{ 'ml-auto': !root, 'ml-2': root }"
      :value="item.badge"
    />
    <span
      v-if="item.shortcut"
      class="ml-auto border border-surface rounded bg-emphasis text-muted-color text-xs p-1"
    >{{ item.shortcut }}</span>
    <i
      v-if="hasSubmenu"
      :class="['pi pi-angle-down ml-auto', { 'pi-angle-down': root, 'pi-angle-right': !root }]"
    />
  </nuxt-link>
  <a
    v-else
    v-ripple
    :href="item.url"
    :target="item.target"
    v-bind="action"
  >
    <icon
      v-if="item.icon != null"
      :name="item.icon"
    />
    <span>{{ item.label }}</span>
    <span
      v-if="hasSubmenu"
      :class="['pi pi-angle-down ml-auto', { 'pi-angle-down': root, 'pi-angle-right': !root }]"
    />
  </a>
</template>

<script setup lang="ts">
import type { MenuItem } from 'primevue/menuitem';

defineProps<{
  item: MenuItem;
  action: object;
  root: boolean;
  hasSubmenu?: MenuItem[] | boolean;
}>();
</script>

<style scoped lang="scss">
.router-link-active:not(.no-color) {
  color: var(--red-color);
}
</style>
