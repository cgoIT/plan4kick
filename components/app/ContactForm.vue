<template>
  <div>
    <h2>{{ t('header') }}</h2>
    <div class="text-xl mb-4">
      {{ t('intro') }}
    </div>
    <message
        v-if="sendError != null"
        class="mb-2"
        severity="error"
    >
      {{ sendError }}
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
              v-model="initialValues.category"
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
            severity="primary"
            variant="simple"
            class="mb-3"
        >
          <i18n-html-text :path="helpText"/>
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
import {z} from 'zod';
import {zodResolver} from '@primevue/forms/resolvers/zod';
import type {FormSubmitEvent} from '@primevue/forms';
import CaptchaWidget from '~/components/common/captcha/CaptchaWidget.vue';

const {t} = useI18n();
const toast = useToast();
const router = useRouter();

const loading = ref<boolean>(false);
const sendError = ref<string | null>(null);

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
        z.any().refine(_ => false, {message: 'Bitte wähle eine Kategorie.'}),
      ]),
      message: z.string().min(10, 'Bitte gib eine Nachricht ein.'),
    }),
));

const categories = ref([
  {name: 'Fehler', code: 'bug'},
  {name: 'Verbesserungsvorschlag', code: 'improvement'},
  {name: 'Sonstiges', code: 'other'},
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
    {immediate: true},
);

const handleSubmit = async (event: FormSubmitEvent) => {
  loading.value = true;
  const isPayloadNotEmpty = captchaPayload.value.length > 0;
  if (event.valid && isPayloadNotEmpty) {
    const payloadValid = await $fetch('/api/captcha/verify', {
      method: 'POST',
      body: {payload: captchaPayload.value},
    });

    console.log(`FE payloadValid: ${JSON.stringify(payloadValid)}`);

    if (payloadValid) {
      try {
        const status: { success: boolean } = await $fetch('/api/contact/send', {
          method: 'POST',
          body: event.values,
        });

        if (status.success) {
          router.push('/contact/success');
        } else {
          toast.add({severity: 'error', summary: 'Error', detail: 'Something went wrong', life: 3000});
        }
      } catch (e) {
        console.error(e);
        sendError.value = e != null
        && typeof e === 'object'
        && 'message' in e
            ? e.message as string
            : 'Unbekannter Fehler';
      }
    } else {
      toast.add({severity: 'error', summary: 'Invalid Captcha.', life: 3000});
    }
  }
  loading.value = false;
};
</script>

<!-- @formatter:off -->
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
  help:
    bug: >
      Bitte beschreibe möglichst genau, was nicht funktioniert hat.<br>
      Hilfreich sind z.B.:
      <ul>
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
