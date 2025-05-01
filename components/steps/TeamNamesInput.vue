<template>
  <h1>Teamnamen</h1>
  <div
    v-for="(name, index) in model"
    :key="index"
  >
    <label>Mannschaft {{ index + 1 }}: </label>
    <input
      :value="model[index]"
      :placeholder="'Mannschaft ' + (index + 1)"
      @input="updateTeamName(index, $event)"
      @keydown.enter="$emit('next')"
    >
  </div>
  <div class="button-group">
    <button @click="$emit('prev')">
      {{ t('common.labels.back') }}
    </button>
    <button
      :disabled="!areAllTeamNamesFilled"
      @click="$emit('next')"
    >
      {{ t('common.labels.continue') }}
    </button>
  </div>
</template>

<script setup lang="ts">
// Define the v-model for team names
const model = defineModel<Array<string>>({ default: [] });

// Accept `numberOfTeams` as a prop from the parent
const props = defineProps({
  numberOfTeams: {
    type: Number,
    default: () => 0,
  },
});

const { t } = useI18n();

useAutoFocusFirstInput();

// Emit functions for navigation buttons
defineEmits(['prev', 'next']);

// Dynamically adjust the size of the team names array based on `numberOfTeams`
watch(
  () => props.numberOfTeams,
  (newNumber) => {
    const newArray = [...model.value];
    while (newArray.length < newNumber) {
      newArray.push(`Mannschaft ${newArray.length + 1}`);
    }
    while (newArray.length > newNumber) {
      newArray.pop();
    }
    model.value = newArray;
  },
  { immediate: true },
);

// Computed property to ensure all team names are filled
const areAllTeamNamesFilled = computed(() =>
  model.value.every((name: string) => name.trim() !== ''),
);

const updateTeamName = (index: number, event: Event) => {
  const value = (event.target as HTMLInputElement).value;
  const newArray = [...model.value];
  newArray[index] = value;
  model.value = newArray;
};
</script>
