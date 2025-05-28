<template>
  <div class="card">
    <p class="font-semibold font-2xl">
      Wie viele Mannschaften nehmen an dem Minifußball-Turnier teil?
    </p>
    <message
      v-if="error != null"
      class="mb-2"
      severity="error"
    >
      {{ error }}
    </message>
    <input-number
      v-model="count"
      :min="1"
      fluid
      @input="validate"
    />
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
  update: [Pick<PlanData, 'numberOfTeams'>];
  valid: [];
  invalid: [];
}>();

const count = ref<number>(props.data.numberOfTeams);
const error = ref<string | null>(null);

const schema = z.union([
  z.number()
    .gt(1, { message: 'Die Anzahl der Mannschaften muss mind. 2 betragen.' })
    .lt(32, { message: 'Die Anzahl der Mannschaften darf max. 32 betragen.' }),
  z.literal(null),
]).refine(val => val !== null, { message: 'Bitte gib die Anzahl der Mannschaften ein.' })
;

const validate = () => {
  const result = schema.safeParse(count.value);
  if (result.success) {
    emit('valid');
    emit('update', { numberOfTeams: count.value });
    error.value = null;
  }
  else {
    emit('invalid');
    error.value = result.error.issues[0].message;
  }
};

watch(count, validate, { immediate: true });
</script>
