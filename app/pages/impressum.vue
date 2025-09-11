<!-- eslint-disable @intlify/vue-i18n/no-raw-text -->
<template>
  <div class="grid grid-cols-12 gap-8">
    <div class="col-span-12">
      <card
        :pt="{
          root: { class: 'p-6' },
        }"
      >
        <template #header>
          <h1>{{ t('title') }}</h1>
        </template>
        <template #content>
          <div>
            <p>
              Carsten G&ouml;tzinger<br>
              Schillerstr. 37<br>
              63801 Kleinostheim
            </p>

            <h2>{{ t('labels.contact') }}</h2>
            <p>
              Telefon: 0172/6157639<br>
              E-Mail: kontakt@plan4kick.de
            </p>

            <p>
              {{ t('labels.source') }}
              <nuxt-link
                to="https://www.e-recht24.de"
                target="_blank"
                external
              >{{ t('labels.e_recht') }}
              </nuxt-link>
            </p>
          </div>
        </template>
      </card>
    </div>
  </div>
</template>

<script setup lang="ts">
const { t } = useI18n();

useSeoMeta({
  title: t('title'),
});
</script>

<style scoped>
h2 {
  margin-top: 1rem;
}
</style>

<i18n lang="yaml">
de:
  title: Impressum
  labels:
    contact: Kontakt
    source: "Quelle: "
    e_recht: eRecht24
</i18n>
