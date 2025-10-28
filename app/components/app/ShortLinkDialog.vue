<template>
  <div>
    <p-button
      v-if="isOnline"
      :label="t('labels.header')"
      severity="info"
      variant="text"
      @click="visible = true"
    />
    <message
      v-else
      severity="info"
    >
      {{ t('not_online') }}
    </message>
    <p-dialog
      v-if="isOnline"
      v-model:visible="visible"
      modal
      :header="t('labels.header')"
      :pt="{
        content: { class: 'grid gap-3' },
      }"
      :style="{ width: '40rem' }"
    >
      <template #default>
        <span
          class="text-surface-500 dark:text-surface-400 block mb-8"
        >
          {{ t('intro') }}
        </span>
        <div class="flex gap-2">
          <checkbox
            v-model="accepted"
            input-id="acceptId"
            binary
          />
          <label for="acceptId">
            {{ t('to_accept_message') }}
          </label>
        </div>
        <div class="h-20">
          <message
            v-if="!showShortLink"
            severity="info"
          >
            {{ t('to_accept_hint') }}
          </message>
          <create-short-link
            v-else
            v-model:short-link="shortLink"
            :url="longUrl"
          />
        </div>
      </template>
      <template #footer>
        <div class="flex justify-end gap-2">
          <p-button
            :label="t('labels.close_dialog')"
            severity="secondary"
            variant="text"
            @click="hide"
          />
          <p-button
            type="button"
            severity="success"
            :label="t('labels.generate_btn')"
            :disabled="!accepted"
            @click="generate"
          />
        </div>
      </template>
    </p-dialog>
  </div>
</template>

<script setup lang="ts">
import CreateShortLink from '~/components/common/link/CreateShortLink.vue';
import type { Shortlink } from '~/types/short-link';

const props = defineProps<{
  url: string;
}>();

const emit = defineEmits<{
  'short-link': [link: string];
}>();

const { t } = useI18n();
const { isOnline } = useNetworkStatus();

const visible = ref<boolean>(false);
const accepted = ref<boolean>(false);
const showShortLink = ref<boolean>(false);

const longUrl = ref<string>(props.url);
const shortLink = ref<Shortlink>();

const generate = () => {
  useTrackEvent('Spielplan Generator: Shortlink');
  showShortLink.value = true;
};
const hide = () => {
  accepted.value = false;
  showShortLink.value = false;
  visible.value = false;
};

watch(shortLink, (newLink?: Shortlink, oldLink?: Shortlink) => {
  if (newLink != null
    && newLink?.link != oldLink?.link
    && newLink?.link != '') {
    emit('short-link', newLink.link);
  }
});
</script>

<i18n lang="yaml">
de:
  intro: Erzeuge einen Kurz-Link für deinen Spielplan
  labels:
    header: Kurz-Link erstellen
    generate_btn: Kurz-Link erzeugen
    close_dialog: Dialog schließen
  to_accept_message: Ich bin damit einverstanden, dass durch die Erzeugung des
    Kurz-Links die Daten meines Spielplans auf dem Server des Anbieters für bis
    zu 60 Tage gespeichert werden.
  to_accept_hint: Um den Kurz-Link anzeigen zu können, musst du vorab die obige
    Checkbox aktivieren und anschließen den Button "Kurz-Link erzeugen" klicken.
  not_online: Um einen Kurzlink erstellen zu können, musst du Online sein.
</i18n>
