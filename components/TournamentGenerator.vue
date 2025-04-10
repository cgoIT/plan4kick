<template>
  <div class="tournament-generator">
    <!-- Step 1 -->
    <TeamCountInput
      v-if="step === 1"
      v-model="numberOfTeams"
      @next="goToNextStep"
    />

    <!-- Step 2 -->
    <TeamNamesInput
      v-if="step === 2"
      v-model="teamNames"
      :number-of-teams="numberOfTeams"
      @prev="goToPreviousStep"
      @next="goToNextStep"
    />

    <!-- Step 3 -->
    <ConflictPairSelector
      v-if="step === 3"
      v-model="conflictPairs"
      :team-names="teamNames"
      @prev="goToPreviousStep"
      @next="goToNextStep"
    />

    <!-- Step 4 -->
    <CourtCountInput
      v-if="step === 4"
      v-model:anz-kleinfeldtore="numberOfKleinfeldToreFelder"
      v-model:anz-minitore="numberOfMinitoreFelder"
      v-model:nur-vollstaendige-runden="onlyCompleteRounds"
      @prev="goToPreviousStep"
      @generate="generateTournament"
    />

    <!-- Step 5 -->
    <TournamentPlan
      v-if="step === 5"
      :plan="tournamentPlan"
      @prev="goToPreviousStep"
      @reset="reset"
      @share="sharePlanUrl"
    />
  </div>
</template>

<script setup lang="ts">
  import { ref, onMounted } from 'vue';
  import TeamCountInput from './steps/TeamCountInput.vue';
  import TeamNamesInput from './steps/TeamNamesInput.vue';
  import ConflictPairSelector from './steps/ConflictPairSelector.vue';
  import CourtCountInput from './steps/CourtCountInput.vue';
  import TournamentPlan from './steps/TournamentPlan.vue';
  import type { Match, Pair} from '~/services/SpielplanGenerator';
  import { SpielplanGenerator } from '~/services/SpielplanGenerator';

  const step = defineModel<number>('currentStep', {default: 1});
  const numberOfTeams = ref<number>(0);
  const teamNames = ref<Array<string>>([]);
  const conflictPairs = ref<Array<Pair>>([]);
  const numberOfKleinfeldToreFelder = ref<number>(0);
  const numberOfMinitoreFelder = ref<number>(0);
  const onlyCompleteRounds = ref<boolean>(false);
  const tournamentPlan = ref<Array<Match[]>>([]);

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
      tournamentPlan.value = urlPlan.plan || [];
      step.value = 5;
    }
  });

  const generateTournament = () => {
    const generator = new SpielplanGenerator();
    tournamentPlan.value = generator.generate(
        teamNames.value,
        conflictPairs.value,
        numberOfKleinfeldToreFelder.value,
        numberOfMinitoreFelder.value,
        onlyCompleteRounds.value,
    );
    step.value++;
  };

  const sharePlanUrl = () => {
    const data = {
      numberOfTeams: numberOfTeams.value,
      teamNames: teamNames.value,
      conflictPairs: conflictPairs.value,
      numberOfKleinfeldToreFelder: numberOfKleinfeldToreFelder.value,
      numberOfMinitoreFelder: numberOfMinitoreFelder.value,
      onlyCompleteRounds: onlyCompleteRounds.value,
      plan: tournamentPlan.value,
    };

    const encodedPlan = btoa(JSON.stringify(data));
    const shareableURL = `${window.location.origin}${window.location.pathname}?plan=${encodedPlan}`;
    navigator.clipboard.writeText(shareableURL);
    alert('Der Link wurde in die Zwischenablage kopiert.');
  };

  const loadPlanFromUrl = () => {
    const urlParams = new URLSearchParams(window.location.search);
    const encodedPlan = urlParams.get('plan');

    if (encodedPlan) {
      try {
        // Decode Base64 data
        return JSON.parse(atob(encodedPlan));
      } catch (e) {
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
    tournamentPlan.value = [];
  };
</script>
