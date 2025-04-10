<template>
  <h1>Anzahl Plätze</h1>
  <div class="input-group">
    <label for="kleinfeldtoren">Anzahl der Plätze mit Kleinfeldtoren:</label>
    <input
      id="kleinfeldtoren"
      v-model.number="anzKleinfeldtore"
      type="number"
      min="0"
      @keydown.enter="$emit('generate')"
    >
  </div>
  <div class="input-group">
    <label for="minitoren">Anzahl der Plätze mit Minitoren:</label>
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
    <label for="nurVollstaendigeRunden">Nur vollständige Runden im Spielplan generieren</label>
  </div>
  <p
    v-if="errorMessage"
    style="color: red;"
  >
    {{ errorMessage }}
  </p>
  <div class="button-group">
    <button @click="$emit('prev')">
      Zurück
    </button>
    <button
      :disabled="anzKleinfeldtore + anzMinitore < 1"
      @click="$emit('generate')"
    >
      Generiere Spielplan
    </button>
  </div>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue';

const anzKleinfeldtore = defineModel<number>('anzKleinfeldtore', { default: 0 });
const anzMinitore = defineModel<number>('anzMinitore', { default: 0 });
const nurVollstaendigeRunden = defineModel<boolean>('nurVollstaendigeRunden', { default: false });

// Validation error message
const errorMessage = ref('');

// Emit definition
defineEmits(['prev', 'generate']);

// Function to validate the total number of courts
const validateCourts = () => {
  const totalCourts = anzKleinfeldtore.value + anzMinitore.value;
  if (totalCourts < 1) {
    errorMessage.value = 'Die Gesamtanzahl der Plätze muss mindestens 1 betragen.';
  } else {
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