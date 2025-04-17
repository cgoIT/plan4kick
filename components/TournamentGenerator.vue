<template>
  <div class="tournament-generator">
    <!-- Step 1 -->
    <team-count-input
      v-if="step === 1"
      v-model="numberOfTeams"
      @next="goToNextStep"
    />

    <!-- Step 2 -->
    <team-names-input
      v-if="step === 2"
      v-model="teamNames"
      :number-of-teams="numberOfTeams"
      @prev="goToPreviousStep"
      @next="goToNextStep"
    />

    <!-- Step 3 -->
    <conflict-pair-selector
      v-if="step === 3"
      v-model="conflictPairs"
      :team-names="teamNames"
      @prev="goToPreviousStep"
      @next="goToNextStep"
    />

    <!-- Step 4 -->
    <court-count-input
      v-if="step === 4"
      v-model:anz-kleinfeldtore="numberOfKleinfeldToreFelder"
      v-model:anz-minitore="numberOfMinitoreFelder"
      v-model:nur-vollstaendige-runden="onlyCompleteRounds"
      @prev="goToPreviousStep"
      @generate="generateTournament"
    />

    <!-- Step 5 -->
    <tournament-plan
      v-if="step === 5"
      :data="planData"
      @next="goToNextStep"
      @prev="goToPreviousStep"
      @reset="reset"
    />
  </div>
</template>

<script setup lang="ts">
import ConflictPairSelector from './steps/ConflictPairSelector.vue';
import CourtCountInput from './steps/CourtCountInput.vue';
import TeamCountInput from './steps/TeamCountInput.vue';
import TeamNamesInput from './steps/TeamNamesInput.vue';
import TournamentPlan from './steps/TournamentPlan.vue';
import type { PlanData } from '~/utils/types/types';
import { decompressJson } from '~/utils/compress-lz';

const step = defineModel<number>('currentStep', { default: 1 });
const numberOfTeams = ref<number>(8);
const teamNames = ref<Array<string>>([]);
const conflictPairs = ref<Array<Pair>>([]);
const numberOfKleinfeldToreFelder = ref<number>(2);
const numberOfMinitoreFelder = ref<number>(2);
const onlyCompleteRounds = ref<boolean>(true);
const matchPlan = ref<Array<Match[]>>([]);

// Properties for shortened link
// const shortlink = ref<Shortlink | undefined>();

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
    step.value = 5;

    // shortlink.value = urlPlan.shortlink;
  }
});

const generateTournament = () => {
  const generator = new SpielplanGenerator();
  matchPlan.value = generator.generate(
    teamNames.value,
    conflictPairs.value,
    numberOfKleinfeldToreFelder.value,
    numberOfMinitoreFelder.value,
    onlyCompleteRounds.value,
  );
  step.value++;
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

// Methods to manage steps
const goToNextStep = () => {
  step.value++;
};
const goToPreviousStep = () => {
  step.value--;
};
const reset = () => {
  step.value = 1;
  numberOfTeams.value = 8;
  teamNames.value = [];
  conflictPairs.value = [];
  numberOfKleinfeldToreFelder.value = 2;
  numberOfMinitoreFelder.value = 2;
  matchPlan.value = [];
};
</script>
