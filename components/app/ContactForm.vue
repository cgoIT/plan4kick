<template>
  <form @submit="handleSubmit(onSubmit)">
    <div class="field">
      <label for="name">Name</label>
      <InputText
        id="name"
        v-model="values.name"
        :class="{ 'p-invalid': errors.name }"
      />
      <small class="p-error">{{ errors.name }}</small>
    </div>

    <div class="field">
      <label for="email">E-Mail</label>
      <InputText
        id="email"
        v-model="values.email"
        :class="{ 'p-invalid': errors.email }"
      />
      <small class="p-error">{{ errors.email }}</small>
    </div>

    <div class="field">
      <label for="category">Kategorie</label>
      <Dropdown
        id="category"
        v-model="values.category"
        :options="categories"
        option-label="label"
        :class="{ 'p-invalid': errors.category }"
        placeholder="Kategorie wählen"
      />
      <small class="p-error">{{ errors.category }}</small>
    </div>

    <div class="field">
      <label for="message">Nachricht</label>
      <Textarea
        id="message"
        v-model="values.message"
        rows="5"
        :class="{ 'p-invalid': errors.message }"
      />
      <small class="p-error">{{ errors.message }}</small>
    </div>

    <div class="field">
      <label for="captcha">Sicherheitsfrage</label>
      <captcha-widget
        v-if="isFormValid"
        v-model:payload="captchaPayload"
      />
    </div>

    <Button
      label="Senden"
      type="submit"
      :disabled="isSubmitting"
    />
    <p v-if="status">
      {{ status }}
    </p>
  </form>
</template>

<script setup lang="ts">
import { useForm } from 'vee-validate';
import { z } from 'zod';
import { toTypedSchema } from '@vee-validate/zod';
import CaptchaWidget from '~/components/common/captcha/CaptchaWidget.vue';

const captchaPayload = ref<string>('');
const isFormValid = computed(() => true);

const categories = [
  { label: 'Support', value: 'support@example.com' },
  { label: 'Vertrieb', value: 'sales@example.com' },
  { label: 'Allgemein', value: 'info@example.com' },
];

type ContactFormData = {
  name: string;
  email: string;
  category: string;
  message: string;
};

const ContactSchema = z.object({
  name: z.string().min(2, 'Bitte gib deinen Namen ein.'),
  email: z.string().email('Ungültige E-Mail-Adresse.'),
  category: z.string().nonempty('Bitte wähle eine Kategorie.'),
  message: z.string().min(10, 'Bitte gib eine Nachricht ein.'),
});

const status = ref('');
const { handleSubmit, errors, values, isSubmitting } = useForm({
  validationSchema: toTypedSchema(ContactSchema),
  initialValues: {
    name: '',
    email: '',
    category: '',
    message: '',
  },
});

const onSubmit = async (values: ContactFormData) => {
  const isPayloadNotEmpty = captchaPayload.value.length > 0;
  if (isFormValid.value && isPayloadNotEmpty) {
    status.value = 'Nachricht wird gesendet...';
    try {
      await $fetch('/api/contact', {
        method: 'POST',
        body: values,
      });
      status.value = 'Erfolgreich gesendet!';
    }
    catch (err) {
      console.error(err);
      status.value = 'Fehler beim Senden.';
    }
  }
};
</script>
