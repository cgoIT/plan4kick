<template>
  <footer class="grid gap-3 text-sm text-gray-500 text-center py-2">
    <div class="col-span-12">
      <nuxt-link to="/impressum">
        {{ t('impressum') }}
      </nuxt-link>
      <span
        class="mx-2"
        v-html="tHtml('separator')"
      />
      <nuxt-link to="/datenschutz">
        {{ t('datenschutz') }}
      </nuxt-link>
    </div>
    <div
      class="col-span-12 mb-2"
      v-html="tHtml('copyright', { version })"
    />
  </footer>
</template>

<script setup lang="ts">
import { useTHtml } from '~/composables/useTHtml';

const { t } = useI18n();
const tHtml = useTHtml();
const version = useAppVersion();
</script>

<i18n lang="yaml">
de:
  impressum: Impressum
  datenschutz: Datenschutz
  copyright: "&copy; Plan4Kick, Version {version}"
  separator: "&vert;"
</i18n>
