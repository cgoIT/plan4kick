<template>
  <div>
    <p class="font-semibold font-2xl">
      {{ t('steps.team_count.intro') }}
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
      <label>{{ t('steps.team_count.labels.count') }}</label>
    </ifta-label>
  </div>
</template>

<script setup lang="ts">
import type { GeneratorStepProps, PlanData } from '~/utils/types';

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
    min: { value: 2, msg: t('steps.team_count.errors.min_count')?.toLocaleString() },
    max: { value: 32, msg: t('steps.team_count.errors.max_count')?.toLocaleString() },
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
