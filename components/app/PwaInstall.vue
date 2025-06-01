<template>
  <div
    v-if="pwa?.offlineReady || pwa?.needRefresh"
    class="fixed right-0 bottom-0 m-4 p-3 border border-[#8885] rounded z-[1] text-left shadow-[3px_4px_5px_0_#8885] bg-white dark:bg-gray-900"
    role="alert"
  >
    <div class="mb-2">
      <div v-if="pwa.offlineReady">
        <div class="font-bold text-2xl">
          PWA installiert
        </div>
        <div class="text-base text-gray-500">
          Du kannst Plan4Kick als PWA installieren und dann auch offline nutzen.
        </div>
      </div>
      <div v-else>
        <div class="font-bold text-2xl">
          PWA aktualisieren
        </div>
        <div class="text-base text-gray-500">
          Es gibt eine neue Version von Plan4Kick. Bitte klicke auf den Button "Aktualisieren",
          um die neue Version zu laden.
        </div>
      </div>
    </div>
    <div class="flex justify-between items-center w-full">
      <p-button
        severity="secondary"
        variant="text"
        label="Schließen"
        @click="pwa.cancelPrompt()"
      />
      <p-button
        v-if="pwa.needRefresh"
        severity="success"
        label="Aktualisieren"
        @click="pwa.updateServiceWorker()"
      />
    </div>
  </div>
  <div
    v-if="pwa?.showInstallPrompt && !pwa?.offlineReady && !pwa?.needRefresh"
    class="fixed right-0 bottom-0 m-4 p-3 border border-[#8885] rounded z-[1] text-left shadow-[3px_4px_5px_0_#8885] bg-white dark:bg-gray-900"
    role="alert"
  >
    <div class="mb-2">
      <div class="font-bold text-2xl">
        PWA installieren
      </div>
      <div class="text-base text-gray-500">
        Du kannst Plan4Kick als PWA installieren und dann auch offline nutzen.
      </div>
    </div>
    <div class="flex justify-between items-center w-full">
      <p-button
        severity="danger"
        label="Abbrechen"
        variant="text"
        @click="pwa.cancelInstall()"
      />
      <p-button
        severity="success"
        label="PWA installieren"
        @click="pwa.install()"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
const pwa = usePWA();
</script>
