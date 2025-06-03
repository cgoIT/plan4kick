<template>
  <menubar :model="items">
    <template #start>
      <app-logo
        class="logo"
        :logo="logo"
      />
    </template>
    <template #item="{ item, props, hasSubmenu, root }">
      <menu-item-link
        :item="item"
        :action="props.action"
        :root="root"
        :has-submenu="hasSubmenu"
      />
    </template>
    <template #end>
      <div class="flex items-center gap-2">
        <p-button
          type="button"
          :title="t('dark_mode_toggle_title')"
          severity="secondary"
          size="large"
          variant="text"
          rounded
          @click="toggleDarkMode"
        >
          <i :class="['pi', { 'pi-moon': isDarkTheme, 'pi-sun': !isDarkTheme }]" />
        </p-button>
      </div>
    </template>
  </menubar>
</template>

<script setup lang="ts">
import type { MenuItem } from 'primevue/menuitem';
import AppLogo from './AppLogo.vue';
import MenuItemLink from '~/layouts/components/MenuItemLink.vue';

defineProps<{
  items: MenuItem[];
  logo: string;
}>();

const { toggleDarkMode, isDarkTheme } = useLayout();
const { t } = useI18n();
</script>

<style scoped lang="scss">
.logo {
  margin-left: 2rem;
}
</style>

<i18n lang="yaml">
de:
  dark_mode_toggle_title: Hell-/Dunkel-Modus umschalten
</i18n>
