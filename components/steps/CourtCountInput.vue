<template>
  <h1>{{ t('steps.court_count.hl') }}</h1>
  <div class="input-group">
    <label for="kleinfeldtoren">{{ t('steps.court_count.labels.anz_kleinfeldtore') }}</label>
    <input
      id="kleinfeldtoren"
      v-model.number="anzKleinfeldtore"
      type="number"
      min="0"
      @keydown.enter="$emit('generate')"
    >
  </div>
  <div class="input-group">
    <label for="minitoren">{{ t('steps.court_count.labels.anz_minitore') }}</label>
    <input
      id="minitoren"
      v-model.number="anzMinitore"
      type="number"
      min="0"
      @keydown.enter="$emit('generate')"
    >
  </div>
  <div class="input-group checkbox-group">
    <input
      id="nurVollstaendigeRunden"
      v-model="nurVollstaendigeRunden"
      type="checkbox"
    >
    <label for="nurVollstaendigeRunden">{{ t('steps.court_count.labels.only_complete_rounds') }}</label>
  </div>
  <p
    v-if="errorMessage"
    style="color: red;"
  >
    {{ errorMessage }}
  </p>
  <div class="button-group">
    <button @click="$emit('prev')">
      {{ t('common.labels.back') }}
    </button>
    <button
      :disabled="anzKleinfeldtore + anzMinitore < 1"
      @click="$emit('generate')"
    >
      {{ t('steps.court_count.labels.generate_button') }}
    </button>
  </div>
</template>

<script setup lang="ts">
const anzKleinfeldtore = defineModel<number>('anzKleinfeldtore', { default: 0 });
const anzMinitore = defineModel<number>('anzMinitore', { default: 0 });
const nurVollstaendigeRunden = defineModel<boolean>('nurVollstaendigeRunden', { default: false });

const { t } = useI18n();

// Validation error message
const errorMessage = ref('');

useAutoFocusFirstInput();

// Emit definition
defineEmits(['prev', 'generate']);

// Function to validate the total number of courts
const validateCourts = () => {
  const totalCourts = anzKleinfeldtore.value + anzMinitore.value;
  if (totalCourts < 1) {
    errorMessage.value = 'Die Gesamtanzahl der Plätze muss mindestens 1 betragen.';
  }
  else {
    errorMessage.value = '';
  }
};

watch([anzKleinfeldtore, anzMinitore], () => {
  validateCourts();
});
</script>

<style scoped lang="scss">
.input-group {
  display: flex;
  flex-direction: column;
  margin-bottom: 1rem;
}

.checkbox-group {
  display: flex;
  flex-direction: row;
  align-items: center;
}

/* Optional: Styling for the container for consistency */
.button-group {
  display: flex;
  justify-content: space-between;
  margin-top: 1rem;
}
</style>
