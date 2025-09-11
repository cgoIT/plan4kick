<template>
  <div>
    <p class="font-semibold font-2xl">
      {{ t('intro') }}
    </p>
    <message
      v-for="error in globalError"
      :key="error"
      class="mb-2"
      severity="error"
    >
      {{ error }}
    </message>
    <div class="grid gap-2">
      <ifta-label>
        <input-number
          v-model="numberOfKleinfeldToreFelder"
          :invalid="'numberOfKleinfeldToreFelder' in fieldErrors"
          fluid
          show-buttons
        />
        <label class="mr-3">{{ t('labels.anz_kleinfeldtore') }}</label>
      </ifta-label>
      <ifta-label>
        <input-number
          v-model="numberOfMinitoreFelder"
          :invalid="'numberOfMinitoreFelder' in fieldErrors"
          fluid
          show-buttons
        />
        <label class="mr-3">{{ t('labels.anz_minitore') }}</label>
      </ifta-label>
      <div class="flex gap-2">
        <checkbox
          v-model="onlyCompleteRounds"
          input-id="onlyCompleteRounds"
          binary
        />
        <label for="onlyCompleteRounds">{{ t('labels.only_complete_rounds') }}</label>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { z } from 'zod';
import type { GeneratorStepProps, PlanData } from '~/types/generator';

const { t } = useI18n();

type returnType = Pick<PlanData, 'numberOfKleinfeldToreFelder' | 'numberOfMinitoreFelder' | 'onlyCompleteRounds'>;
const model = defineModel<boolean>('valid', {
  default: () => false,
},
);
const props = defineProps<GeneratorStepProps & {
  data: PlanData;
}>();
const emit = defineEmits<{
  update: [returnType];
}>();

const numberOfKleinfeldToreFelder = ref<number>(props.data.numberOfKleinfeldToreFelder);
const numberOfMinitoreFelder = ref<number>(props.data.numberOfMinitoreFelder);
const onlyCompleteRounds = ref<boolean>(props.data.onlyCompleteRounds);

const schema = z.object({
  numberOfKleinfeldToreFelder: z.number(),
  numberOfMinitoreFelder: z.number(),
  onlyCompleteRounds: z.boolean(),
})
  .refine(({
    numberOfKleinfeldToreFelder,
    numberOfMinitoreFelder,
  }) => numberOfKleinfeldToreFelder + numberOfMinitoreFelder > 0,
  { message: t('errors.min_count') },
  );

const { validate, globalError, fieldErrors } = useZodValidation<returnType>(schema);

function validateAndEmit() {
  const { parsedValue, valid } = validate({
    numberOfKleinfeldToreFelder: numberOfKleinfeldToreFelder.value,
    numberOfMinitoreFelder: numberOfMinitoreFelder.value,
    onlyCompleteRounds: onlyCompleteRounds.value,
  });
  model.value = valid;

  if (valid) {
    emit('update', parsedValue);
  }
}

watch([
  numberOfKleinfeldToreFelder,
  numberOfMinitoreFelder,
  onlyCompleteRounds,
], validateAndEmit, { immediate: true });
</script>

<i18n lang="yaml">
de:
  intro: Bitte erfasse die Anzahl der Felder. Wähle außerdem, ob im Spielplan nur
    "vollständige Runden" (Runden, bei denen alle Felder belegt sind) erzeugt
    werden sollen.
  labels:
    anz_kleinfeldtore: Felder mit Kleinfeldtoren
    anz_minitore: Felder mit Minitoren
    only_complete_rounds: Nur vollständige Runden im Spielplan generieren
    generate_button: Spielplan generieren
  errors:
    min_count: Die Anzahl der Spielfelder muss mindestens 1 betragen.
</i18n>
