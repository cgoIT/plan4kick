<template>
  <div>
    <h2>{{ t('header') }}</h2>
    <div class="text-xl mb-4">
      {{ t('intro') }}
    </div>
    <message
      v-if="globalError != null"
      class="mb-2"
      severity="error"
    >
      {{ globalError }}
    </message>
    <p-form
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
            aria-autocomplete="both"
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
            type="email"
            aria-autocomplete="both"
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
            v-model="initialValues.category"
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
        <message
          v-if="helpText != null"
          severity="info"
          class="mb-3"
        >
          <span v-html="tHtml(helpText)" />
        </message>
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
  </div>
</template>

<script setup lang="ts">
import { z } from 'zod';
import { zodResolver } from '@primevue/forms/resolvers/zod';
import type { FormSubmitEvent } from '@primevue/forms';
import CaptchaWidget from '~/components/common/captcha/CaptchaWidget.vue';
import { useTHtml } from '~/composables/useTHtml';

const emit = defineEmits<{
  sent: [boolean];
}>();

const { $csrfFetch } = useNuxtApp();
const { t } = useI18n();
const tHtml = useTHtml();

const loading = ref<boolean>(false);
const globalError = ref<string | null>(null);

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
    name: z.string().min(2, t('invalid.name')),
    email: z.string().email(t('invalid.email')),
    category: z.union([
      z.object({
        name: z.string().min(1, t('invalid.category')),
        code: z.enum(['bug', 'improvement', 'other']),
      }),
      z.any().refine(_ => false, { message: t('invalid.category') }),
    ]),
    message: z.string()
      .min(10, t('invalid.message'))
      .max(2500, t('invalid.message')),
  }),
));

const categories = ref([
  { name: 'Fehler', code: 'bug' },
  { name: 'Verbesserungsvorschlag', code: 'improvement' },
  { name: 'Sonstiges', code: 'other' },
]);

const captchaPayload = ref<string>('');
const isFormValid = computed(() => true);
const helpText = ref<string | null>(null);

watch(
  () => initialValues.value.category?.code,
  (newCategoryCode) => {
    if (!newCategoryCode) {
      helpText.value = null;
      return;
    }

    helpText.value = `help.${newCategoryCode}`;
  },
  { immediate: true },
);

const handleSubmit = async (event: FormSubmitEvent) => {
  loading.value = true;
  globalError.value = null;
  try {
    if (!event.valid) {
      globalError.value = t('errors.invalidData');
    }
    else {
      const isPayloadNotEmpty = captchaPayload.value.length > 0;
      if (!isPayloadNotEmpty) {
        globalError.value = t('errors.unsolvedCaptcha');
      }
      else {
        const payloadValid = await $csrfFetch('/api/captcha/verify', {
          method: 'POST',
          body: { payload: captchaPayload.value },
        });

        console.log(`FE payloadValid: ${JSON.stringify(payloadValid)}`);

        if (payloadValid) {
          const status: { success: boolean } = await $csrfFetch('/api/contact/send', {
            method: 'POST',
            body: event.values,
          });

          if (status.success) {
            useTrackEvent('Kontaktformular abgesendet');
            emit('sent', true);
          }
          else {
            globalError.value = t('errors.sendError');
          }
        }
        else {
          globalError.value = t('errors.invalidCaptcha');
        }
      }
    }
  }
  catch (e) {
    console.error(e);
    globalError.value = e != null
      && typeof e === 'object'
      && 'message' in e
      ? e.message as string
      : 'Unbekannter Fehler';
  }
  finally {
    loading.value = false;
    captchaPayload.value = '';
  }
};
</script>

<!-- @formatter:off -->
<!-- eslint-disable @intlify/vue-i18n/no-html-messages -->
<i18n lang="yaml">
de:
  header: Du hast eine Frage oder ein Anliegen?
  intro: Schreib uns über das Kontaktformular – wir freuen uns auf Deine Nachricht
    und melden uns so schnell wie möglich zurück.
  labels:
    name: Name
    email: E-Mail
    category: Kategorie
    message: Nachricht
  invalid:
    name: Bitte gib deinen Namen ein.
    email: Ungültige E-Mail-Adresse.
    category: Bitte wähle eine Kategorie.
    message: Bitte gib eine Nachricht ein.
  errors:
    invalidData: Die eingegebenen Daten sind nicht korrekt. Bitte überprüfe deine Eingaben.
    unsolvedCaptcha: Bitte bestätige zuerst, dass du kein Bot bist.
    invalidCaptcha: Es konnte nicht bestätigt werden, dass du kein Bot bist. Bitte versuche es erneut.
    sendError: Beim Versand der Nachricht ist ein Fehler aufgetreten. Bitte versuche es erneut.
  help:
    bug: >
      Bitte beschreibe möglichst genau, was nicht funktioniert hat.<br>
      Hilfreich sind z.B.:
      <ul class="pl-8 mb-3 list-disc">
        <li>Was hast Du zuletzt gemacht?</li>
        <li>Welche Seite oder Funktion war betroffen?</li>
        <li>Gab es eine Fehlermeldung?</li>
        <li>Hast Du ein Handy oder einen PC benutzt (und ggf. welchen Browser)?</li>
      </ul>
      Je mehr Details Du gibst, desto schneller können wir den Fehler finden und beheben.
    improvement: >
      Du hast eine Idee, wie wir etwas besser machen könnten?
      Beschreib uns gern, worum es geht und wie Deine Vorstellung aussieht.
      <br><br>
      Je konkreter Dein Vorschlag ist, desto besser können wir ihn bewerten und ggf. umsetzen.
    other: >
      Alles, was nicht in die anderen Kategorien passt – z.B. allgemeine Fragen, Anregungen oder Grüße.<br>
      Wir freuen uns über jede Nachricht!
</i18n>
<!-- @formatter:on -->
