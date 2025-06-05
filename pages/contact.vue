<template>
  <div class="grid grid-cols-12 gap-8">
    <div class="col-span-12">
      <card
        :pt="{
          root: { class: 'p-6' },
          content: { class: 'w-full' },
        }"
      >
        <template #header>
          <h1>{{ t('title') }}</h1>
        </template>
        <template #content>
          <contact-form
            v-if="!sent"
            @sent="onSent"
          />
          <contact-success v-else />
        </template>
      </card>
    </div>
  </div>
</template>

<script setup lang="ts">
import Card from 'primevue/card';
import ContactForm from '~/components/app/ContactForm.vue';
import ContactSuccess from '~/components/app/ContactSuccess.vue';

const { t } = useI18n();

const sent = ref<boolean>(false);

useSeoMeta({
  title: t('title'),
});

const onSent = (): void => {
  sent.value = true;
};
</script>

<i18n lang="yaml">
de:
  title: Kontakt
</i18n>
