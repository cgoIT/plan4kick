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
      :plan="matchPlan"
      @prev="goToPreviousStep"
      @reset="reset"
      @share="sharePlanUrl"
    />
  </div>
</template>

<script setup lang="ts">
import ConflictPairSelector from './steps/ConflictPairSelector.vue';
import CourtCountInput from './steps/CourtCountInput.vue';
import TeamCountInput from './steps/TeamCountInput.vue';
import TeamNamesInput from './steps/TeamNamesInput.vue';
import TournamentPlan from './steps/TournamentPlan.vue';
import { compressJson, decompressJson } from '~/utils/compress-lz';

type AppData = {
  numberOfTeams: number;
  teamNames: string[];
  conflictPairs: Pair[];
  numberOfKleinfeldToreFelder: number;
  numberOfMinitoreFelder: number;
  onlyCompleteRounds: boolean;
  plan: Array<Match[]>;
  step: number;
};

const { t } = useI18n();

const step = defineModel<number>('currentStep', { default: 1 });
const numberOfTeams = ref<number>(0);
const teamNames = ref<Array<string>>([]);
const conflictPairs = ref<Array<Pair>>([]);
const numberOfKleinfeldToreFelder = ref<number>(0);
const numberOfMinitoreFelder = ref<number>(0);
const onlyCompleteRounds = ref<boolean>(false);
const matchPlan = ref<Array<Match[]>>([]);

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

const sharePlanUrl = async () => {
  const data = {
    numberOfTeams: numberOfTeams.value,
    teamNames: teamNames.value,
    conflictPairs: conflictPairs.value,
    numberOfKleinfeldToreFelder: numberOfKleinfeldToreFelder.value,
    numberOfMinitoreFelder: numberOfMinitoreFelder.value,
    onlyCompleteRounds: onlyCompleteRounds.value,
    plan: matchPlan.value,
  };

  const compressedPlan = compressJson(data);
  const shareableURL = `${window.location.origin}${window.location.pathname}?plan=${compressedPlan}`;

  let linkToCopy = shareableURL;
  try {
    const { address } = await $fetch('/api/shorten', {
      method: 'POST',
      body: { targetUrl: shareableURL },
    });
    linkToCopy = address ?? shareableURL;
  }
  catch (error) {
    console.error('Error while shortening URL:', error);
  }

  navigator.clipboard.writeText(linkToCopy);
  alert(t('common.success_link_copied_to_clipboard'));
};

const loadPlanFromUrl = (): AppData | null => {
  const urlParams = new URLSearchParams(window.location.search);
  const compressedPlan = urlParams.get('plan');

  if (compressedPlan) {
    try {
      // Decode Base64 data
      return decompressJson(compressedPlan) as AppData;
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
  numberOfTeams.value = 0;
  teamNames.value = [];
  conflictPairs.value = [];
  numberOfKleinfeldToreFelder.value = 0;
  numberOfMinitoreFelder.value = 0;
  matchPlan.value = [];
};
</script>
