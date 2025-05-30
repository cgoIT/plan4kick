<template>
  <div class="min-h-[70vh] flex items-center justify-center p-6">
    <card class="w-full max-w-3xl shadow-2xl text-center">
      <template #header>
        <nuxt-img
          src="/error.svg"
          class="w-full"
        />
      </template>
      <template #subtitle>
        Fehler {{ error.statusCode || 'Unbekannt' }}
      </template>
      <template #content>
        <p class="text-gray-700 text-lg">
          {{ error.message || 'Ein unerwarteter Fehler ist aufgetreten.' }}
        </p>
      </template>
      <template #footer>
        <p-button
          label="Zur Startseite"
          icon="pi pi-home"
          severity="success"
          class="mt-4"
          @click="$router.push('/')"
        />
      </template>
    </card>
  </div>
</template>

<script setup>
const props = defineProps({
  error: Object,
});

useSeoMeta({
  title: props.error.statusCode === 404 ? 'Seite nicht gefunden - Plan4Kick' : 'Fehler - Plan4Kick',
});
</script>
