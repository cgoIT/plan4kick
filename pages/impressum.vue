<template>
  <div class="grid grid-cols-12 gap-8">
    <div class="col-span-12">
      <card
        :pt="{
          root: { class: 'p-6' },
        }"
      >
        <template #header>
          <h1>Impressum</h1>
        </template>
        <template #content>
          <div>
            <p>
              Carsten G&ouml;tzinger<br>
              Schillerstr. 37<br>
              63801 Kleinostheim
            </p>

            <h2>Kontakt</h2>
            <p>
              Telefon: 0172/6157639<br>
              E-Mail: kontakt@plan4kick.de
            </p>

            <p>
              Quelle: <nuxt-link
                to="https://www.e-recht24.de"
                target="_blank"
                external
              >eRecht24</nuxt-link>
            </p>
          </div>
        </template>
      </card>
    </div>
  </div>
</template>

<script setup lang="ts">
useSeoMeta({
  title: 'Impressum',
});
</script>

<style scoped>
h2 {
  margin-top: 1rem;
}
</style>
