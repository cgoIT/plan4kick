<template>
  <nuxt-link
    to="/"
    class="layout-topbar-logo no-color"
  >
    <nuxt-img
      :src="logo"
      width="32px"
      height="32px"
      :placeholder="img(logo, { h: 10, f: 'png', blur: 2, q: 50 })"
    />
    <plan4-kick-text />
  </nuxt-link>
</template>

<script setup lang="ts">
import Plan4KickText from '~/components/app/Plan4KickText.vue';

const img = useImage(); // Your custom composition function

defineProps<{
  logo: string;
}>();
</script>

<style scoped lang="scss">
.layout-topbar-logo {
  display: flex;
  align-items: center;
  white-space: nowrap; // Prevent text from breaking into multiple lines
}
</style>
