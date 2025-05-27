<template>
  <h2>Teamnamen</h2>
  <div
    v-for="(name, index) in model"
    :key="index"
  >
    <label>Mannschaft {{ index + 1 }}: </label>
    <input
      v-model="model[index]"
      :placeholder="'Mannschaft ' + (index + 1)"
    >
  </div>
</template>

<script setup lang="ts">
// Define the v-model for team names
import type { PlanData } from '~/utils/types/types';

const model = defineModel<Array<string>>({ default: [] });

// Accept `numberOfTeams` as a prop from the parent
const props = defineProps({
  numberOfTeams: {
    type: Number,
    default: () => 0,
  },
});
const emit = defineEmits<{
  update: [Pick<PlanData, 'teamNames'>];
  valid: [];
  invalid: [];
}>();

const { t } = useI18n();

useAutoFocusFirstInput();

// Dynamically adjust the size of the team names array based on `numberOfTeams`
watch(
  () => props.numberOfTeams,
  (newNumber) => {
    while (model.value.length < newNumber) {
      model.value.push(`Mannschaft ${model.value.length + 1}`);
    }
    while (model.value.length > newNumber) {
      model.value.pop();
    }
  },
  { immediate: true },
);

// Computed property to ensure all team names are filled
const areAllTeamNamesFilled = computed(() =>
  model.value.every((name: string) => name.trim() !== ''),
);
</script>
