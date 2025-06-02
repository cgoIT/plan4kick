<template>
  <footer class="grid gap-3 text-sm text-gray-500 text-center py-2">
    <div class="col-span-12">
      <i18n-link :to="{ name: 'impressum' }">
        {{ t('footer.impressum') }}
      </i18n-link>
      {{ t('footer.separator') }}
      <i18n-link :to="{ name: 'datenschutz' }">
        {{ t('footer.datenschutz') }}
      </i18n-link>
    </div>
    <div class="col-span-12 mb-2">
      {{ t('footer.copyright', { version }) }}
    </div>
  </footer>
</template>

<script setup lang="ts">
const { t } = useI18n();
const version = useAppVersion();
</script>
