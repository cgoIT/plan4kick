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
      v-for="(pair, index) in pairs"
      :key="index"
      class="flex flex-col gap-4 md:flex-row md:items-center md:gap-2 p-2 md:p-0 mb-2 md:border-none border border-gray-300"
    >
      <p-select
        v-model="pair.team1"
        :options="getAvailableTeams(index, 'A')"
        :placeholder="t('labels.team_1')"
        class="w-full md:w-5/12"
      />
      <div class="flex flex-col md:flex-row justify-between items-center w-full md:w-7/12 gap-4">
        <p-select
          v-model="pair.team2"
          :options="getAvailableTeams(index, 'B')"
          :disabled="!pair.team1"
          :placeholder="t('labels.team_2')"
          class="w-full md:w-2/3"
          @change="onChange"
        />

        <p-button
          icon="pi pi-minus"
          severity="danger"
          class="self-center md:self-auto"
          @click="remove(index)"
        />
      </div>
    </div>
    <p-button
      :label="t('labels.add_pair')"
      icon="pi pi-plus"
      severity="success"
      @click="add"
    />
  </div>
</template>

<script setup lang="ts">
import { z } from 'zod';
import type { GeneratorStepProps, PlanData } from '~/types/generator';
import { Pair } from '~/composables/useSpielplanGenerator';

type returnType = Pick<PlanData, 'conflictPairs'>;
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

const teamOptions = ref<string[]>(props.data.teamNames);
const pairs = ref<Pair[]>(props.data.conflictPairs.length ? props.data.conflictPairs : []);

const schema = z.object({
  conflictPairs: z.array(
    z.object({
      team1: z.string().min(1, t('errors.select_team')),
      team2: z.string().min(1, t('errors.select_team')),
    })
      .transform(({ team1, team2 }) => {
        return new Pair(team1, team2);
      }),
  )
    .refine(
      (arr) => {
        const seen = new Set();
        for (const p of arr) {
          const key = [p.team1, p.team2].sort().join('-');
          if (seen.has(key)) return false;
          seen.add(key);
        }
        return true;
      },
      { message: t('errors.duplicated') },
    ),
});

const { validate, globalError } = useZodValidation<returnType>(schema);

function validateAndEmit() {
  const { parsedValue, valid } = validate({ conflictPairs: pairs.value });
  model.value = valid;

  if (valid) {
    emit('update', parsedValue);
  }
}

function onChange() {
  validateAndEmit();
}

function add() {
  pairs.value.push(new Pair('', ''));
}

function remove(index: number) {
  pairs.value.splice(index, 1);
  validateAndEmit();
}

function getBlockedPairs(currentIndex: number) {
  const blocked = new Set();

  pairs.value.forEach((p, idx) => {
    if (idx === currentIndex || !p.team1 || !p.team2) return;

    const key1 = `${p.team1}-${p.team2}`;
    const key2 = `${p.team2}-${p.team1}`;
    blocked.add(key1);
    blocked.add(key2);
  });

  return blocked;
}

function getAvailableTeams(index: number, side: string) {
  const selected = pairs.value[index];
  const blockedPairs = getBlockedPairs(index);

  return teamOptions.value.filter((team) => {
    if (side === 'A') {
      if (selected?.team1) {
        const key1 = `${team}-${selected.team2}`;
        const key2 = `${selected.team2}-${team}`;
        return !blockedPairs.has(key1) && !blockedPairs.has(key2);
      }
    }
    else if (side === 'B') {
      if (selected?.team1) {
        const key1 = `${selected.team1}-${team}`;
        const key2 = `${team}-${selected.team1}`;
        return team !== selected.team1 && !blockedPairs.has(key1) && !blockedPairs.has(key2);
      }
    }

    return true;
  });
}

onMounted(() => {
  validateAndEmit();
});

watch(() => props.data.teamNames, () => {
  teamOptions.value = props.data.teamNames;
});
</script>

<i18n lang="yaml">
de:
  intro: Bitte erfasse in diesem Schritt alle Paarungen, die bei der Erzeugung des
    Spielplans ausgeschlossen werden sollen. Wenn du keine
    Paarungen ausschließen willst, dann klicke einfach auf "Weiter".
  labels:
    team_1: Mannschaft 1
    team_2: Mannschaft 2
    add_pair: Paarung hinzufügen
  errors:
    select_team: Bitte wähle eine Mannschaft aus.
    duplicated: Bitte erfasse keine Paarung doppelt. Dabei spielt die Reihenfolge
      der Mannschaften keine Rolle.
</i18n>
