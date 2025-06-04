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
          <h1>Kontakt</h1>
        </template>
        <template #content>
          <contact-form />
        </template>
      </card>
    </div>
  </div>
</template>

<script setup lang="ts">
import ContactForm from '~/components/app/ContactForm.vue';
</script>

<style scoped lang="scss">

</style>
