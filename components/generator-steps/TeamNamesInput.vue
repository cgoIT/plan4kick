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
    <div
      v-for="(_, index) in teamNames"
      :key="index"
      class="mb-3"
    >
      <ifta-label>
        <input-text
          v-model="teamNames[index]"
          :invalid="`teamNames.${index}` in fieldErrors"
          :placeholder="t('labels.team', { n: index + 1 })"
          fluid
          @blur="handleBlur"
          @focus="handleFocus"
        />
        <label class="mr-3">{{ t('labels.team', { n: index + 1 }) }}</label>
      </ifta-label>
    </div>
  </div>
</template>

<script setup lang="ts">
import { z } from 'zod';
import type { GeneratorStepProps, PlanData } from '~/types/generator';

type returnType = Pick<PlanData, 'teamNames'>;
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

const { t } = useI18n();

const teamCount = ref<number>(props.data.numberOfTeams);
const teamNames = ref<string[]>(props.data.teamNames);
const isFieldFocused = ref(false);

const schema = z.object({
  teamNames: z.array(
    z.string().min(1, t('errors.not_empty')),
  ),
});

const { validate, globalError, fieldErrors } = useZodValidation<returnType>(schema);

function initTeamNames() {
  teamNames.value = Array.from({ length: teamCount.value },
    (_, i) => teamNames.value[i]
      || (t('labels.team', { n: i + 1 }) ?? ''));
  validateAndEmit();
}

watch(teamCount, initTeamNames, { immediate: true });

function validateAndEmit() {
  const { parsedValue, valid } = validate({ teamNames: teamNames.value });
  model.value = valid;

  if (valid) {
    emit('update', parsedValue);
  }
}

function handleFocus() {
  isFieldFocused.value = true;
}

function handleBlur() {
  isFieldFocused.value = false;

  // Wait a tick to ensure no other input gains focus
  setTimeout(() => {
    if (!isFieldFocused.value) {
      // Trigger validation if all fields are blurred
      validateAndEmit();
    }
  }, 0);
}
</script>

<i18n lang="yaml">
de:
  intro: Bitte erfasse die Namen der einzelnen Teams.
  labels:
    team: Mannschaft {n}
  errors:
    not_empty: Bitte gib einen Mannschaftsnamen ein.
</i18n>
