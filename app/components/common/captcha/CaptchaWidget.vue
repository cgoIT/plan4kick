<template>
  <client-only>
    <altcha-widget
      ref="widget"
      v-bind="altchaProps"
      style="--altcha-color-base: var(--p-card-background);
        --altcha-color-text: var(--text-color);
        --altcha-color-error-text: var(--red-color);"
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

const expire = 120 * 1000;
const altchaStrings = JSON.stringify({
  ariaLinkLabel: t('ariaLinkLabel'),
  error: t('error'),
  expired: t('expired'),
  label: t('label'),
  footer: 'Geschützt durch <a href="https://altcha.org/" target="_blank" aria-label="Besuchen Sie Altcha.org">ALTCHA</a>',
  verified: t('verified'),
  verifying: t('verifying'),
  waitAlert: t('waitAlert'),
});
const altchaProps = {
  expire: expire,
  challengeurl: '/api/captcha/challenge',
  hideFooter: true,
  strings: altchaStrings,
  overlay: true,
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

<style scoped lang="scss">
.altcha-error svg {
  display: none;
}
</style>

<i18n lang="yaml">
de:
  ariaLinkLabel: Visit Altcha.org
  error: Prüfung fehlgeschlagen. Bitte versuche es erneut.
  expired: Die Zeit für die automatische Überprüfung ist abgelaufen.
    Bitte bestätige durch Anhaken der Checkbox, dass du ein Mensch bist.
  label: Ich bin ein Mensch
  verified: Erfolg!
  verifying: Um uns vor SPAM zu schützen überprüfen wir, ob du ein Mensch bist.
  waitAlert: Um uns vor SPAM zu schützen überprüfen wir, ob du ein Mensch bist. Bitte warten.
</i18n>
