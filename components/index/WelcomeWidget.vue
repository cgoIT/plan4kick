<template>
  <div class="col-span-12">
    <card
        class="flex items-center justify-center"
        :pt="{
        root: { class: 'pt-10' },
        title: { class: 'text-xl font-bold flex items-center justify-center' },
        subtitle: { class: 'text-xl font-bold text-center' },
        content: { class: 'text-primary-700 dark:text-primary-200 mt-4' },
      }"
    >
      <template #header>
        <nuxt-img
            src="/logo.svg"
            width="400px"
        />
      </template>
      <template #title>
        <h1>
          <plan4-kick-text no-padding/>
        </h1>
      </template>
      <template #subtitle>
        <p>{{ t('sub_title') }}</p>
      </template>
    </card>
  </div>
</template>

<script setup lang="ts">
import Plan4KickText from '~/components/app/Plan4KickText.vue';

const {t} = useI18n();
</script>

<i18n lang="yaml">
de:
  sub_title: Der Spielplan-Generator für U9-Fußball5-Spieltage
</i18n>
