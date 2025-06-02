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
          :label="t('common.labels.back_to_home')?.toLocaleString()"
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

const { t } = useI18n();
const router = useRouter();

const pageTitle = computed<string | undefined>(() => {
  if ('statusCode' in props.error && props.error.statusCode === 404) {
    return t('common.errors.status_code.404')?.toLocaleString();
  }
  return t('common.errors.label')?.toLocaleString();
});
const subTitle = computed<string>(() =>
  'statusCode' in props.error
    ? t('common.errors.status_code.label', { statusCode: `${props.error.statusCode}` })?.toLocaleString() ?? ''
    : t('common.errors.unknown.short')?.toLocaleString() ?? '',
);
const message = computed<string>(() =>
  'message' in props.error
    ? `${props.error.message}`
    : t('common.errors.unknown.short')?.toLocaleString() ?? '',
);

useSeoMeta({
  title: pageTitle.value,
});
</script>
