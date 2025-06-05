<template>
  <div class="grid grid-cols-12 gap-8">
    <div class="col-span-12">
      <card
        :pt="{
          root: { class: 'p-6' },
          title: { class: 'text-green-600 font-bold text-xl' },
          content: { class: 'flex flex-col items-center gap-4' },
        }"
      >
        <template #title>
          {{ t('title') }}
        </template>

        <template #content>
          <nuxt-img
            src="/success.png"
            :alt="t('img_alt')"
            class="w-24 h-24"
          />
          <p>{{ t('message') }}</p>
        </template>
      </card>
    </div>
  </div>
</template>

<script setup lang="ts">
import Card from 'primevue/card';

const { t } = useI18n();

useSeoMeta({
  title: t('title'),
});
</script>

<style scoped>
img {
  filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.15));
}
</style>

<i18n lang="yaml">
de:
  title: Danke für Deine Nachricht!
  message: Wir haben Deine Nachricht erhalten und melden uns bald bei Dir.
  img_alt: Nachricht gesendet
</i18n>
