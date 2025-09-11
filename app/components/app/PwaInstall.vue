<template>
  <div v-if="data != null">
    <div
      class="fixed right-0 bottom-0 gap-3 m-4 p-3 border border-[#8885] rounded z-[1] text-left shadow-[3px_4px_5px_0_#8885] bg-white dark:bg-gray-900"
      role="alert"
    >
      <div class="grid gap-4 mb-4">
        <div class="font-bold text-2xl">
          {{ data.headline }}
        </div>
        <div class="text-base text-gray-500">
          {{ data.message }}
        </div>
      </div>
      <div class="flex justify-between items-center w-full">
        <p-button
          v-for="(btn, index) in data.buttons"
          :key="index"
          v-bind="btn"
        />
      </div>
    </div>
  </div>
  <div v-else />
</template>

<script setup lang="ts">
import type { ButtonProps } from 'primevue/button';

const { t } = useI18n();
const pwa = usePWA();

const data = computed<{
  headline: string;
  message: string;
  buttons: ButtonProps[];
} | null>(() => {
  if (pwa?.offlineReady || pwa?.needRefresh) {
    let headline = t('update.headline');
    let message = t('update.message');
    const buttons: ButtonProps[] = [{
      severity: 'secondary',
      size: 'small',
      variant: 'text',
      label: t('common.labels.close'),
      rounded: true,
      onClick: () => pwa.cancelPrompt(),
    }];
    if (pwa?.offlineReady) {
      headline = t('installed.headline');
      message = t('installed.message');
    }
    else {
      buttons.push({
        severity: 'success',
        size: 'small',
        label: t('update.button'),
        rounded: true,
        onClick: () => pwa.updateServiceWorker(),
      });
    }
    return { headline, message, buttons };
  }
  else if (pwa?.showInstallPrompt && !pwa?.offlineReady && !pwa?.needRefresh) {
    return {
      headline: t('install.headline'),
      message: t('install.message'),
      buttons: [
        {
          severity: 'danger',
          size: 'small',
          label: t('common.labels.cancel'),
          variant: 'text',
          rounded: true,
          onClick: () => pwa.cancelInstall(),
        },
        { severity: 'success', size: 'small', label: t('install.button'), rounded: true, onClick: () => pwa.install() },
      ],
    };
  }
  return null;
});
</script>

<i18n lang="yaml">
de:
  install:
    headline: PWA installieren
    message: Du kannst Plan4Kick als PWA installieren und dann auch offline nutzen.
    button: PWA installieren
  update:
    headline: PWA aktualisieren
    message: Es gibt eine neue Version von Plan4Kick. Bitte klicke auf den Button
      "Aktualisieren", um die neue Version zu laden.
    button: Aktualisieren
  installed:
    headline: PWA installiert
    message: Du kannst Plan4Kick nun offline nutzen.
</i18n>
