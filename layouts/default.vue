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
    <Toast />
    <ClientOnly>
      <div
        v-if="pwa?.offlineReady || pwa?.needRefresh"
        class="pwa-toast"
        role="alert"
      >
        <div class="message">
          <span v-if="pwa.offlineReady">
            App ready to work offline
          </span>
          <span v-else>
            New content available, click on reload button to update.
          </span>
        </div>
        <button
          v-if="pwa.needRefresh"
          @click="pwa.updateServiceWorker()"
        >
          Reload
        </button>
        <button @click="pwa.cancelPrompt()">
          Close
        </button>
      </div>
      <div
        v-if="pwa?.showInstallPrompt && !pwa?.offlineReady && !pwa?.needRefresh"
        class="pwa-toast"
        role="alert"
      >
        <div class="message">
          <span>
            Install PWA
          </span>
        </div>
        <button @click="pwa.install()">
          Install
        </button>
        <button @click="pwa.cancelInstall()">
          Cancel
        </button>
      </div>
    </ClientOnly>
  </div>
</template>

<script setup lang="ts">
import type { MenuItem } from 'primevue/menuitem';
import AppFooter from './components/AppFooter.vue';
import AppMenubar from './components/AppMenubar.vue';

const { t } = useI18n();
const pwa = usePWA();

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

<style scoped lang="scss">
.pwa-toast {
  position: fixed;
  right: 0;
  bottom: 0;
  margin: 16px;
  padding: 12px;
  border: 1px solid #8885;
  border-radius: 4px;
  z-index: 1;
  text-align: left;
  box-shadow: 3px 4px 5px 0 #8885;
}

.pwa-toast .message {
  margin-bottom: 8px;
}

.pwa-toast button {
  border: 1px solid #8885;
  outline: none;
  margin-right: 5px;
  border-radius: 2px;
  padding: 3px 10px;
}
</style>
