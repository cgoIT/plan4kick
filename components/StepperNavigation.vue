<template>
  <nav class="stepper">
    <ol class="step-list">
      <li
        v-for="(step, index) in steps"
        :key="index"
        :class="stepClasses[index]"
        @click="onStepClick(index)"
      >
        <span class="step-number">{{ index + 1 }}</span>
        <span class="step-label">{{ step }}</span>
      </li>
    </ol>
  </nav>
</template>

<script setup lang="ts">
import { computed } from 'vue';

const currentStep = defineModel<number>('currentStep', { default: 0 });

// Props
const props = defineProps({
  steps: {
    type: Array<string>,
    required: true,
  },
});

// Emit event for step clicks
const emit = defineEmits(['stepChange']);

// Get CSS class for each step
const stepClasses = computed(() =>
    props.steps.map((_, index) => {
      if (index + 1 < currentStep.value) return 'completed';
      if (index + 1 === currentStep.value) return 'active';
      return 'pending';
    })
);

// Emit step change when a step is clicked
const onStepClick = (index: number) => {
  if (index <= currentStep.value) {
    emit('stepChange', index);
  }
};
</script>

<style scoped lang="scss">
.stepper {
  display: flex;
  justify-content: center;
  width: 100%;
  margin: 1em 0;
}

.step-list {
  display: flex;
  justify-content: space-between;
  width: 100%;
  list-style: none;
  padding: 0;
  margin: 0;
  gap: 1em;

  li {
    flex: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
    position: relative;
    cursor: pointer;

    &:not(:first-child)::before {
      content: '';
      position: absolute;
      top: 20%;
      left: -1.5em;
      width: 2em;
      height: 2px;
      background-color: var(--line-color, lightgray);
      z-index: -1;
    }

    &.active {
      font-weight: bold;

      .step-number {
        color: var(--primary-color, #da291c);
        border: 2px solid var(--primary-color, #da291c);
      }
    }

    &.completed {
      .step-number {
        color: white;
        background-color: var(--primary-color, #da291c);
      }

      &::before {
        background-color: var(--primary-color, #da291c);
      }
    }

    .step-number {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 2em;
      height: 2em;
      border-radius: 50%;
      background-color: white;
      border: 2px solid lightgray;
      color: lightgray;
      margin-bottom: 0.5em;
    }
  }

  .step-label {
    font-size: 0.875rem;
    text-align: center;
  }
}
</style>