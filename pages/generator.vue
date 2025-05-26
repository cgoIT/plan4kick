<template>
  <main>
    <StepperNavigation
      v-model:current-step.number="currentStep"
      :steps="steps"
      @step-change="goToStep"
    />
    <tournament-generator v-model:current-step.number="currentStep" />
  </main>
</template>

<script setup lang="ts">
const { t } = useI18n();

const steps = [
  t('steps.team_count.name')?.toLocaleString() ?? '',
  t('steps.team_names.name')?.toLocaleString() ?? '',
  t('steps.conflicting_pairs.name')?.toLocaleString() ?? '',
  t('steps.court_count.name')?.toLocaleString() ?? '',
  t('steps.match_plan.name')?.toLocaleString() ?? '',
];
const currentStep = ref(1);

const goToStep = (index: number) => {
  currentStep.value = index + 1;
};
</script>

<style scoped lang="scss">
welcome-component {
  line-height: 1.5;

  @media (min-width: 1024px) {
    & {
      display: flex;
      place-items: center;
      padding-right: calc(var(--section-gap) / 2);
    }

    & .wrapper {
      display: flex;
      place-items: flex-start;
      flex-wrap: wrap;
    }
  }
}

.logo {
  display: block;
  margin: 0 auto 2rem;

  @media (min-width: 1024px) {
    & {
      margin: 0 2rem 0 0;
    }
  }
}
</style>
