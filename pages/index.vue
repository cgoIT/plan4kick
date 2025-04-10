<template>
  <article>
    <header>
      <nuxt-img
          alt="SVV logo"
          class="logo"
          src="/images/logo.png"
          width="125"
          height="125"
      />

      <div class="wrapper">
        <welcome-component headline="Herzlich willkommen!" />
      </div>
    </header>

    <main>
      <StepperNavigation
          v-model:current-step.number="currentStep"
          :steps="steps"
          @step-change="goToStep"
      />
      <tournament-generator v-model:current-step.number="currentStep" />
    </main>
  </article>
</template>

<script setup lang="ts">
import NuxtImg from '#components';
import WelcomeComponent from '~/components/WelcomeComponent.vue'
import TournamentGenerator from '~/components/TournamentGenerator.vue'
import StepperNavigation from '~/components/StepperNavigation.vue'
import { ref } from 'vue';

const steps = [
  'Anzahl Teams',
  'Teamnamen',
  '"Verbotene" Paarungen',
  'Anzahl Plätze',
  'Spielplan',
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
