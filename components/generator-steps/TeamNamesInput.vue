<template>
  <div class="card">
    <p class="font-semibold font-2xl">
      Bitte erfasse die Namen der einzelnen Teams.
    </p>
    <message
      v-if="error != null"
      severity="error"
    >
      {{ error }}
    </message>
    <div
      v-for="(name, index) in teamNames"
      :key="index"
    >
      <label>Mannschaft {{ index + 1 }}: </label>
      <input-text
        type="text"
        :value="name"
        :placeholder="'Mannschaft ' + (index + 1)"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { z } from 'zod';
import type { GeneratorStepProps, PlanData } from '~/utils/types/types';

useAutoFocusFirstInput();

const props = defineProps<GeneratorStepProps & {
  data: PlanData;
}>();
const emit = defineEmits<{
  update: [Pick<PlanData, 'teamNames'>];
  valid: [];
  invalid: [];
}>();

const teamCount = ref<number>(props.data.numberOfTeams);
const teamNames = ref<string[]>(props.data.teamNames);
const error = ref<string | null>(null);

const schema = z.array(
  z.string().min(1, { message: 'Bitte geben sie jeweils einen Mannschaftsnamen ein.' })
    .nullable()
    .refine(val => val !== null, {
      message: 'Der Wert darf nicht NULL sein.',
    }),
).length(teamCount.value, {
  message: `Du musst genau ${teamCount.value} Mannschaftsnamen eingeben.`,
},
);

const validate = () => {
  const result = schema.safeParse(teamNames.value);
  if (result.success) {
    emit('valid');
    emit('update', { teamNames: teamNames.value });
    error.value = null;
  }
  else {
    emit('invalid');
    error.value = result.error.issues[0].message;
  }
};

watch(teamNames, validate);

// Dynamically adjust the size of the team names array based on `numberOfTeams`
watch(
  () => teamCount.value,
  (newNumber) => {
    while (teamNames.value.length < newNumber) {
      teamNames.value.push(`Mannschaft ${teamNames.value.length + 1}`);
    }
    while (teamNames.value.length > newNumber) {
      teamNames.value.pop();
    }
  },
  { immediate: true },
);
</script>
