<template>
  <div>
    <div
      class="layout-wrapper"
    >
      <app-menubar
        :items="menuItems"
        logo="/logo.svg"
      />
      <div class="layout-main-container">
        <div class="layout-main">
          <slot />
        </div>
        <app-footer />
      </div>
      <div class="layout-mask animate-fadein" />
    </div>
    <toast />
    <client-only>
      <pwa-install />
    </client-only>
  </div>
</template>

<script setup lang="ts">
import type { MenuItem } from 'primevue/menuitem';
import AppFooter from './components/AppFooter.vue';
import AppMenubar from './components/AppMenubar.vue';
import PwaInstall from '~/components/app/PwaInstall.vue';

const { t } = useI18n();

const menuItems = ref<MenuItem[]>([
  {
    label: t('menubar.home')?.toLocaleString(),
    icon: 'material-symbols:home',
    route: '/',
  },
  {
    label: t('menubar.generate')?.toLocaleString(),
    icon: 'ri:ai-generate',
    route: '/generator',
  },
  {
    label: t('menubar.faq')?.toLocaleString(),
    icon: 'wpf:faq',
    route: '/faq',
  },
  {
    label: t('menubar.more_links')?.toLocaleString(),
    items: [
      {
        label: '"Minifußball" in Bayern',
        url: 'https://www.bfv.de/bildung-und-foerderung/talente-und-auswahlteams/minifussball-bayern-alle-infos',
        icon: 'formkit:linkexternal',
        target: '_blank',
        rel: 'noopener noreferrer',
      },
      {
        label: 'BFV Richtlinien',
        url: 'https://www.bfv.de/der-bfv/satzung-und-richtlinien/die-bfv-richtlinien',
        icon: 'formkit:linkexternal',
        target: '_blank',
        rel: 'noopener noreferrer',
      },
    ],
  },
]);
</script>
