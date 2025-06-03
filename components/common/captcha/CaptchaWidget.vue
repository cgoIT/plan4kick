<template>
  <client-only>
    <altcha-widget
      ref="widget"
      v-bind="altchaProps"
    />
  </client-only>
</template>

<script setup lang="ts">
defineProps<{
  payload: string;
}>();

const emit = defineEmits<{
  'update:payload': [string];
}>();

const { t } = useI18n();

const expire = 60 * 1000;
const altchaStrings = JSON.stringify({
  ariaLinkLabel: t('ariaLinkLabel'),
  error: t('error'),
  expired: t('expired'),
  label: t('label'),
  verified: t('verified'),
  verifying: t('verifying'),
  waitAlert: t('waitAlert'),
});
const altchaProps = {
  expire: expire,
  challengeurl: undefined,
  floating: true,
  hideLogo: true,
  hideFooter: true,
  strings: altchaStrings,
  debug: true,
  test: true,
};

const widget = ref<HTMLElement | null>(null);

const onStateChange = (e: CustomEvent | Event): void => {
  if ('detail' in e) {
    const { payload, state } = e.detail;
    if (state === 'verified' && payload != null) {
      emit('update:payload', payload);
    }
  }
};

onMounted(() => {
  // import altcha only on client side
  import('altcha');

  customElements.whenDefined('altcha-widget').then(() => {
    if (widget.value) {
      widget.value.addEventListener('statechange', onStateChange);
    }
  });
});

onUnmounted(() => {
  if (widget.value) {
    widget.value.removeEventListener('statechange', onStateChange);
  }
});
</script>

<i18n lang="yaml">
de:
  ariaLinkLabel: Visit Altcha.org,
  error: Prüfung fehlgeschlagen. Bitte versuche es erneut.,
  expired: Prüfung ausgelaufen. Bitte versuche es erneut.,
  label: Ich bin kein Bot,
  verified: Erfolg!,
  verifying: Prüfung läuft...,
  waitAlert: Prüfung läuft... bitte warten.,
</i18n>
