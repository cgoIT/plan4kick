<template>
  <div class="grid grid-cols-12 gap-8">
    <div class="col-span-12">
      <card
        :pt="{
          root: { class: 'p-6' },
        }"
      >
        <template #header>
          <h1>Spielplan generieren</h1>
        </template>
        <template #content>
          <div class="card">
            <Stepper
              v-model:value="activeStep"
              class="basis-[50rem]"
              linear
              @update:value="gotoStep"
            >
              <StepList>
                <Step :value="1">
                  {{ t('steps.team_count.name') }}
                </Step>
                <Step :value="2">
                  {{ t('steps.team_names.name') }}
                </Step>
                <Step :value="3">
                  {{ t('steps.conflicting_pairs.name') }}
                </Step>
                <Step :value="4">
                  {{ t('steps.court_count.name') }}
                </Step>
                <Step :value="5">
                  {{ t('steps.match_plan.name') }}
                </Step>
              </StepList>
              <StepPanels>
                <StepPanel
                  v-slot="{ activateCallback }"
                  :value="1"
                >
                  <div class="flex flex-col w-full">
                    <team-count-input
                      v-model="numberOfTeams"
                      @next="activateCallback(2)"
                    />
                  </div>
                  <div class="flex pt-6 justify-end">
                    <Button
                      :label="nextLabel?.toLocaleString()"
                      severity="success"
                      icon="pi pi-arrow-right"
                      icon-pos="right"
                      @click="activateCallback(2)"
                    />
                  </div>
                </StepPanel>
                <StepPanel
                  v-slot="{ activateCallback }"
                  :value="2"
                >
                  <div class="flex flex-col">
                    <team-names-input
                      v-model="teamNames"
                      :number-of-teams="numberOfTeams"
                      @next="activateCallback(3)"
                    />
                  </div>
                  <div class="flex pt-6 justify-between">
                    <Button
                      :label="prevLabel?.toLocaleString()"
                      severity="secondary"
                      icon="pi pi-arrow-left"
                      @click="activateCallback(1)"
                    />
                    <Button
                      :label="nextLabel?.toLocaleString()"
                      severity="success"
                      icon="pi pi-arrow-right"
                      icon-pos="right"
                      @click="activateCallback(3)"
                    />
                  </div>
                </StepPanel>
                <StepPanel
                  v-slot="{ activateCallback }"
                  :value="3"
                >
                  <div class="flex flex-col">
                    <conflict-pair-selector
                      v-model="conflictPairs"
                      :team-names="teamNames"
                      @next="activateCallback(4)"
                    />
                  </div>
                  <div class="flex pt-6 justify-between">
                    <Button
                      :label="prevLabel?.toLocaleString()"
                      severity="secondary"
                      icon="pi pi-arrow-left"
                      @click="activateCallback(2)"
                    />
                    <Button
                      :label="nextLabel?.toLocaleString()"
                      severity="success"
                      icon="pi pi-arrow-right"
                      icon-pos="right"
                      @click="activateCallback(4)"
                    />
                  </div>
                </StepPanel>
                <StepPanel
                  v-slot="{ activateCallback }"
                  :value="4"
                >
                  <div class="flex flex-col">
                    <court-count-input
                      v-model:anz-kleinfeldtore="numberOfKleinfeldToreFelder"
                      v-model:anz-minitore="numberOfMinitoreFelder"
                      v-model:nur-vollstaendige-runden="onlyCompleteRounds"
                      @generate="generateTournament(activateCallback)"
                    />
                  </div>
                  <div class="flex pt-6 justify-between">
                    <Button
                      :label="prevLabel?.toLocaleString()"
                      severity="secondary"
                      icon="pi pi-arrow-left"
                      @click="activateCallback(3)"
                    />
                    <Button
                      :label="generateLabel?.toLocaleString()"
                      severity="success"
                      icon="pi pi-arrow-right"
                      icon-pos="right"
                      @click="generateTournament(activateCallback)"
                    />
                  </div>
                </StepPanel>
                <StepPanel
                  v-slot="{ activateCallback }"
                  :value="5"
                >
                  <div class="flex flex-col h-48">
                    <tournament-plan
                      :data="planData"
                      @reset="reset"
                    />
                  </div>
                  <div class="flex pt-6 justify-between">
                    <Button
                      :label="prevLabel?.toLocaleString()"
                      severity="secondary"
                      icon="pi pi-arrow-left"
                      @click="activateCallback(4)"
                    />
                    <Button
                      :label="restartLabel?.toLocaleString()"
                      severity="secondary"
                      @click="reset"
                    />
                  </div>
                </StepPanel>
              </StepPanels>
            </Stepper>
          </div>
        </template>
      </card>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { PlanData } from '~/utils/types/types';
import { decompressJson } from '~/utils/compress-lz';
import TeamCountInput from '~/components/generator-steps/TeamCountInput.vue';
import TeamNamesInput from '~/components/generator-steps/TeamNamesInput.vue';
import ConflictPairSelector from '~/components/generator-steps/ConflictPairSelector.vue';
import CourtCountInput from '~/components/generator-steps/CourtCountInput.vue';
import TournamentPlan from '~/components/generator-steps/TournamentPlan.vue';

const { t } = useI18n();

const activeStep = ref<number>(1);
const numberOfTeams = ref<number>(8);
const teamNames = ref<Array<string>>([]);
const conflictPairs = ref<Array<Pair>>([]);
const numberOfKleinfeldToreFelder = ref<number>(2);
const numberOfMinitoreFelder = ref<number>(2);
const onlyCompleteRounds = ref<boolean>(true);
const matchPlan = ref<Array<Match[]>>([]);

const prevLabel = t('common.labels.back');
const nextLabel = t('common.labels.continue');
const generateLabel = t('common.labels.generate');
const restartLabel = t('common.labels.restart');

const gotoStep = (index: number) => {
  activeStep.value = index;
};
const planData = computed<PlanData>(() => {
  return {
    numberOfTeams: numberOfTeams.value,
    teamNames: teamNames.value,
    conflictPairs: conflictPairs.value,
    numberOfKleinfeldToreFelder: numberOfKleinfeldToreFelder.value,
    numberOfMinitoreFelder: numberOfMinitoreFelder.value,
    onlyCompleteRounds: onlyCompleteRounds.value,
    plan: matchPlan.value,
  };
});

// Load the plan from the URL on component mount
onMounted(() => {
  const urlPlan = loadPlanFromUrl(); // Get the plan data from the URL
  if (urlPlan) {
    numberOfTeams.value = urlPlan.numberOfTeams || 0;
    teamNames.value = urlPlan.teamNames || [];
    conflictPairs.value = urlPlan.conflictPairs || [];
    numberOfKleinfeldToreFelder.value = urlPlan.numberOfKleinfeldToreFelder || 0;
    numberOfMinitoreFelder.value = urlPlan.numberOfMinitoreFelder || 0;
    onlyCompleteRounds.value = urlPlan.onlyCompleteRounds || false;
    matchPlan.value = urlPlan.plan || [];
    activeStep.value = 5;

    // shortlink.value = urlPlan.shortlink;
  }
});

const generateTournament = (cb: (value: number | string) => void) => {
  const generator = new SpielplanGenerator();
  matchPlan.value = generator.generate(
    teamNames.value,
    conflictPairs.value,
    numberOfKleinfeldToreFelder.value,
    numberOfMinitoreFelder.value,
    onlyCompleteRounds.value,
  );
  activeStep.value++;

  cb(5);
};

const loadPlanFromUrl = (): PlanData | null => {
  const urlParams = new URLSearchParams(window.location.search);
  const compressedPlan = urlParams.get('d');

  if (compressedPlan) {
    try {
      // Decode Base64 data
      return decompressJson(compressedPlan) as PlanData;
    }
    catch (e) {
      console.error('Invalid plan in URL:', e);
    }
  }
  return null;
};

const reset = () => {
  activeStep.value = 1;
  numberOfTeams.value = 8;
  teamNames.value = [];
  conflictPairs.value = [];
  numberOfKleinfeldToreFelder.value = 2;
  numberOfMinitoreFelder.value = 2;
  matchPlan.value = [];
};
</script>

<style scoped lang="scss">
</style>
