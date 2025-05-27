<template>
  <p class="font-semibold font-2xl">
    Wie viele Mannschaften nehmen an dem Minifußball-Turnier teil?
  </p>
  <div class="card">
    <Form
      v-slot="$form"
      v-model="model"
      :resolver="resolver"
      :initial-values="initialValues"
    >
      <input-number
        name="teamCount"
        placeholder="Anzahl der Mannschaften"
        fluid
        @submit="onFormSubmit"
        @keydown.enter="onFormSubmit"
      />
      <message
        v-if="$form.teamCount?.invalid"
        severity="error"
        size="small"
        variant="simple"
      >
        {{ $form.teamCount.error?.message }}
      </message>
    </Form>
  </div>
</template>

<script setup lang="ts">
import { zodResolver } from '@primevue/forms/resolvers/zod';
import { z } from 'zod';

const model = defineModel<number>();

defineEmits(['next']);

useAutoFocusFirstInput();

const initialValues = ref({
  teamCount: 2,
});
const resolver = ref(zodResolver(
  z.object({
    amount: z.union([
      z.number()
        .gt(1, { message: 'Die Anzahl der Mannschaften muss mind. 2 betragen.' })
        .lt(32, { message: 'Die Anzahl der Mannschaften darf max. 32 betragen.' }),
      z.literal(null)]).refine(val => val !== null, { message: 'Bitte gib die Anzahl der Mannschaften ein.' }),
  }),
));

const onFormSubmit = ({ valid }) => {
  if (valid) {
    model.value = $form.teamCount.value;
  }
};
</script>
