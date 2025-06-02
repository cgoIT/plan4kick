<template>
  <div>
    <p-button
      v-if="isOnline"
      label="Kurz-Link erstellen"
      severity="info"
      variant="text"
      @click="visible = true"
    />
    <message
      v-else
      severity="info"
    >
      {{ t('shortLink.not_online') }}
    </message>
    <p-dialog
      v-if="isOnline"
      v-model:visible="visible"
      modal
      header="Kurz-Link erstellen"
      :pt="{
        content: { class: 'grid gap-3' },
      }"
      :style="{ width: '40rem' }"
    >
      <template #default>
        <span
          class="text-surface-500 dark:text-surface-400 block mb-8"
        >
          {{ t('shortLink.intro') }}
        </span>
        <div class="flex gap-2">
          <checkbox
            v-model="accepted"
            input-id="acceptId"
            binary
          />
          <label for="acceptId">
            {{ t('shortLink.to_accept_message') }}
          </label>
        </div>
        <div class="h-20">
          <message
            v-if="!showShortLink"
            severity="info"
          >
            {{ t('shortLink.to_accept_hint') }}
          </message>
          <create-short-link
            v-else
            :url="longUrl"
          />
        </div>
      </template>
      <template #footer>
        <div class="flex justify-end gap-2">
          <p-button
            label="Dialog schließen"
            severity="secondary"
            variant="text"
            @click="hide"
          />
          <p-button
            type="button"
            severity="success"
            label="Kurz-Link erzeugen"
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

const props = defineProps<{
  url: string;
}>();

const { t } = useI18n();
const { isOnline } = useNetworkStatus();

const visible = ref<boolean>(false);
const accepted = ref<boolean>(false);
const showShortLink = ref<boolean>(false);

const longUrl = ref<string>(props.url);

const generate = () => {
  useTrackEvent('Spielplan Generator: Shortlink');
  showShortLink.value = true;
};
const hide = () => {
  accepted.value = false;
  showShortLink.value = false;
  visible.value = false;
};
</script>

<style scoped lang="scss">

</style>
