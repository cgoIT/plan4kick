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
        {{ subTitle }}
      </template>
      <template #content>
        <p class="text-gray-700 text-lg">
          {{ message }}
        </p>
      </template>
      <template #footer>
        <p-button
          label="Zur Startseite"
          icon="pi pi-home"
          severity="success"
          class="mt-4"
          @click="router.push('/')"
        />
      </template>
    </card>
  </div>
</template>

<script setup lang="ts">
const props = defineProps<{
  error: object;
}>();

const router = useRouter();

const pageTitle = computed<string>(() => {
  if ('statusCode' in props.error && props.error.statusCode === 404) {
    return 'Seite nicht gefunden';
  }
  return 'Fehler';
});
const subTitle = computed<string>(() =>
  'statusCode' in props.error ? `Fehler ${props.error.statusCode}` : 'Unbekannt',
);
const message = computed<string>(() =>
  'message' in props.error ? `${props.error.message}` : 'Ein unerwarteter Fehler ist aufgetreten.',
);

useSeoMeta({
  title: pageTitle.value,
});
</script>
