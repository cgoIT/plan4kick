<template>
  <footer class="grid gap-3 text-sm text-gray-500 text-center py-2">
    <div class="col-span-12">
      <i18n-link :to="{ name: 'impressum' }">
        {{ t('footer.impressum') }}
      </i18n-link>
      |
      <i18n-link :to="{ name: 'datenschutz' }">
        {{ t('footer.datenschutz') }}
      </i18n-link>
    </div>
    <div class="col-span-12 mb-2">
      &copy; Plan4Kick, Version: {{ version }}
    </div>
  </footer>
</template>

<script setup lang="ts">
const { t } = useI18n();
const version = useAppVersion();
</script>
