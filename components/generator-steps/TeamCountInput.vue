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
    <ifta-label>
      <input-number
        v-model="count"
        :min="1"
        :invalid="'numberOfTeams' in fieldErrors"
        show-buttons
        fluid
      />
      <label>{{ t('labels.count') }}</label>
    </ifta-label>
  </div>
</template>

<script setup lang="ts">
import type { GeneratorStepProps, PlanData } from '~/types/generator';

const { t } = useI18n();

type returnType = Pick<PlanData, 'numberOfTeams'>;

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

const count = ref<number>(props.data.numberOfTeams);

const schemaConfig: SchemaObjectConfig = {
  numberOfTeams: {
    type: 'number',
    min: { value: 2, msg: t('errors.min_count') },
    max: { value: 32, msg: t('errors.max_count') },
    required: true,
  },
};

const { validate, globalError, fieldErrors } = useZodValidation<returnType>(schemaConfig);

const validateAndEmit = () => {
  const { parsedValue, valid } = validate({ numberOfTeams: count.value });
  model.value = valid;
  if (valid) {
    emit('update', parsedValue);
  }
};

watch(count, validateAndEmit, { immediate: true });
</script>

<i18n lang="yaml">
de:
  intro: Wie viele Mannschaften nehmen an dem Minifußball-Turnier teil?
  labels:
    count: Anzahl Mannschaften
  errors:
    min_count: Die Anzahl der Mannschaften muss mind. 2 betragen.
    max_count: Die Anzahl der Mannschaften darf max. 32 betragen.
</i18n>
