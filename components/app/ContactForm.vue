<template>
  <p-form
    v-if="!sent"
    v-slot="$form"
    :resolver="resolver"
    :initial-values="initialValues"
    class="flex flex-col gap-4 w-full md:w-2/3"
    @submit="handleSubmit"
  >
    <div class="flex flex-col gap-1 md:w-1/2">
      <float-label variant="on">
        <input-text
          id="name"
          name="name"
          :invalid="$form.name?.invalid"
          fluid
        />
        <label for="name">{{ t('labels.name') }}</label>
      </float-label>
      <message
        v-if="$form.name?.invalid"
        severity="error"
        size="small"
        variant="simple"
      >
        {{
          $form.name.error?.message
        }}
      </message>
    </div>

    <div class="flex flex-col gap-1 md:w-1/2">
      <float-label variant="on">
        <input-text
          id="email"
          name="email"
          :invalid="$form.email?.invalid"
          fluid
        />
        <label for="email">{{ t('labels.email') }}</label>
      </float-label>
      <message
        v-if="$form.email?.invalid"
        severity="error"
        size="small"
        variant="simple"
      >
        {{ $form.email.error?.message }}
      </message>
    </div>

    <div class="flex flex-col gap-1 md:w-1/2">
      <float-label variant="on">
        <p-select
          id="category"
          name="category"
          :options="categories"
          option-label="name"
          :invalid="$form.category?.invalid"
          fluid
        />
        <label for="category">{{ t('labels.category') }}</label>
      </float-label>
      <message
        v-if="$form.category?.invalid"
        severity="error"
        size="small"
        variant="simple"
      >
        {{ $form.category.error?.message }}
      </message>
    </div>

    <div class="flex flex-col gap-1">
      <float-label variant="on">
        <p-textarea
          id="message"
          name="message"
          cols="120"
          rows="5"
          :invalid="$form.message?.invalid"
          fluid
        />
        <label for="message">{{ t('labels.message') }}</label>
      </float-label>
      <message
        v-if="$form.message?.invalid"
        severity="error"
        size="small"
        variant="simple"
      >
        {{ $form.message.error?.message }}
      </message>
    </div>

    <div class="flex flex-row">
      <captcha-widget
        v-if="isFormValid"
        v-model:payload="captchaPayload"
      />
    </div>

    <div class="flex flex-row">
      <p-button
        severity="success"
        label="Senden"
        type="submit"
        :loading="loading"
      />
    </div>
  </p-form>
  <div v-else>
    <nuxt-img
      src="thanks.svg"
      class="w-2/3"
      :placeholder="img('thanks.svg', { h: 10, f: 'png', blur: 2, q: 50 })"
    />
    <p>Danke für deine Nachricht!</p>
  </div>
</template>

<script setup lang="ts">
import { z } from 'zod';
import { zodResolver } from '@primevue/forms/resolvers/zod';
import type { FormSubmitEvent } from '@primevue/forms';
import CaptchaWidget from '~/components/common/captcha/CaptchaWidget.vue';

const { t } = useI18n();
const toast = useToast();
const img = useImage();

const sent = ref<boolean>(false);
const loading = ref<boolean>(false);

const initialValues = ref<{
  name: string;
  email: string;
  category?: { name: string; code: string };
  message: string;
}>({
  name: '',
  email: '',
  category: undefined,
  message: '',
});

const resolver = ref(zodResolver(
  z.object({
    name: z.string().min(2, 'Bitte gib deinen Namen ein.'),
    email: z.string().email('Ungültige E-Mail-Adresse.'),
    category: z.union([
      z.object({
        name: z.string().min(1, 'Bitte wähle eine Kategorie.'),
      }),
      z.any().refine(_ => false, { message: 'Bitte wähle eine Kategorie.' }),
    ]),
    message: z.string().min(10, 'Bitte gib eine Nachricht ein.'),
  }),
));

const categories = ref([
  { name: 'Fehler', code: 'bug' },
  { name: 'Verbesserungsvorschlag', code: 'improvement' },
  { name: 'Sonstiges', code: 'other' },
]);

const captchaPayload = ref<string>('');
const isFormValid = computed(() => true);

const handleSubmit = async (event: FormSubmitEvent) => {
  loading.value = true;
  const isPayloadNotEmpty = captchaPayload.value.length > 0;
  if (event.valid && isPayloadNotEmpty) {
    const payloadValid = await $fetch('/api/captcha/verify', {
      method: 'POST',
      body: { payload: captchaPayload.value },
    });

    console.log(`FE payloadValid: ${JSON.stringify(payloadValid)}`);

    if (payloadValid) {
      toast.add({ severity: 'success', summary: 'Form is submitted.', life: 3000 });
      sent.value = true;
    }
    else {
      toast.add({ severity: 'error', summary: 'Invalid Captcha.', life: 3000 });
    }
  }
  loading.value = false;
};

// const onSubmit = async (values: ContactFormData) => {
//   const isPayloadNotEmpty = captchaPayload.value.length > 0;
//   if (isFormValid.value && isPayloadNotEmpty) {
//     status.value = 'Nachricht wird gesendet...';
//     try {
//       await $fetch('/api/contact', {
//         method: 'POST',
//         body: values,
//       });
//       status.value = 'Erfolgreich gesendet!';
//     } catch (err) {
//       console.error(err);
//       status.value = 'Fehler beim Senden.';
//     }
//   }
// };
</script>

<i18n lang="yaml">
de:
  labels:
    name: Name
    email: E-Mail
    category: Kategorie
    message: Nachricht
</i18n>
