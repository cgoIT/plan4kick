<template>
  <div class="flex flex-col items-center gap-4">
    <nuxt-img
      src="/success.png"
      :alt="t('img_alt')"
      class="w-96 h-96 filter drop-shadow"
    />
    <p class="font-medium text-xl">
      {{ t('message') }}
    </p>
  </div>
</template>

<script setup lang="ts">
const { t } = useI18n();
</script>

<i18n lang="yaml">
de:
  message: Wir haben Deine Nachricht erhalten und melden uns bald bei Dir.
  img_alt: Nachricht gesendet
</i18n>
