<template>
  <div class="grid grid-cols-12 gap-8">
    <div class="col-span-12">
      <card
        :pt="{
          root: { class: 'p-6' },
          footer: {
            class: 'flex ' + (stepProps.buttons.length > 1 ? 'justify-between' : 'justify-end'),
          },
        }"
      >
        <template #header>
          <h1>Spielplan generieren</h1>
        </template>
        <template #content>
          <stepper
            :value="activeStep"
            linear
          >
            <step-item
              v-for="(step, index) in stepItems"
              :key="index"
              :value="index + 1"
            >
              <step>{{ step.label }}</step>
              <step-panel>
                <component
                  :is="step.component"
                  v-bind="stepProps"
                  @update="onStepUpdate"
                  @valid="stepValid(true)"
                  @invalid="stepValid(false)"
                />
              </step-panel>
            </step-item>
          </stepper>
        </template>
        <template #footer>
          <Button
            v-for="buttonProps in stepProps.buttons"
            :key="buttonProps.label"
            v-bind="buttonProps"
          />
        </template>
      </card>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { GeneratorStepProps, PlanData } from '~/utils/types/types';
import { decompressJson } from '~/utils/compress-lz';
import TeamCountInput from '~/components/generator-steps/TeamCountInput.vue';
import TeamNamesInput from '~/components/generator-steps/TeamNamesInput.vue';
import ConflictPairSelector from '~/components/generator-steps/ConflictPairSelector.vue';
import CourtCountInput from '~/components/generator-steps/CourtCountInput.vue';
import TournamentPlan from '~/components/generator-steps/TournamentPlan.vue';

const { t } = useI18n();

const activeStep = ref(1);
const isStepValid = ref(false);

const prevLabel = t('common.labels.back');
const nextLabel = t('common.labels.continue');
const generateLabel = t('common.labels.generate');
const restartLabel = t('common.labels.restart');
const defaultPlanData: PlanData = {
  numberOfTeams: 8,
  teamNames: [],
  conflictPairs: [],
  numberOfKleinfeldToreFelder: 2,
  numberOfMinitoreFelder: 2,
  onlyCompleteRounds: false,
  plan: [],
};

const stepValid = (valid: boolean) => isStepValid.value = valid;

const generateTournament = () => {
  const generator = new SpielplanGenerator();
  formData.value.plan = generator.generate(
    formData.value.teamNames,
    formData.value.conflictPairs,
    formData.value.numberOfKleinfeldToreFelder,
    formData.value.numberOfMinitoreFelder,
    formData.value.onlyCompleteRounds,
  );
};

const reset = () => {
  formData.value = defaultPlanData;
  activeStep.value = 1;
  isStepValid.value = false;
};

const stepItems = computed<GeneratorStepProps[]>(() => [
  {
    label: t('steps.team_count.hl')?.toLocaleString(),
    component: TeamCountInput,
    buttons: [
      {
        label: nextLabel?.toLocaleString(),
        severity: 'success',
        icon: 'pi pi-arrow-right',
        onClick: nextStep,
        disabled: !isStepValid.value,
      },
    ],
  },
  {
    label: t('steps.team_names.hl')?.toLocaleString(),
    component: TeamNamesInput,
    buttons: [
      {
        label: prevLabel?.toLocaleString(),
        severity: 'secondary',
        icon: 'pi pi-arrow-left',
        onClick: prevStep,
      },
      {
        label: nextLabel?.toLocaleString(),
        severity: 'success',
        icon: 'pi pi-arrow-right',
        onClick: nextStep,
        disabled: !isStepValid.value,
      },
    ],
  },
  {
    label: t('steps.conflicting_pairs.hl')?.toLocaleString(),
    component: ConflictPairSelector,
    buttons: [
      {
        label: prevLabel?.toLocaleString(),
        severity: 'secondary',
        icon: 'pi pi-arrow-left',
        onClick: prevStep,
      },
      {
        label: nextLabel?.toLocaleString(),
        severity: 'success',
        icon: 'pi pi-arrow-right',
        onClick: nextStep,
        disabled: !isStepValid.value,
      },
    ],
  },
  {
    label: t('steps.court_count.hl')?.toLocaleString(),
    component: CourtCountInput,
    buttons: [
      {
        label: prevLabel?.toLocaleString(),
        severity: 'secondary',
        icon: 'pi pi-arrow-left',
        onClick: prevStep,
      },
      {
        label: generateLabel?.toLocaleString(),
        severity: 'success',
        icon: 'pi pi-cog',
        onClick: generateTournament,
        disabled: !isStepValid.value,
      },
    ],
  },
  {
    label: t('steps.match_plan.hl')?.toLocaleString(),
    component: TournamentPlan,
    buttons: [
      {
        label: prevLabel?.toLocaleString(),
        severity: 'secondary',
        icon: '',
        onClick: prevStep,
      },
      {
        label: restartLabel?.toLocaleString(),
        severity: 'danger',
        onClick: reset,
      },
    ],
  },
]);

const formData = ref<PlanData>({
  ...defaultPlanData,
});

const stepProps = computed<GeneratorStepProps & {
  data: PlanData;
}>(() => ({
  ...stepItems.value[activeStep.value],
  data: formData.value,
}));

function onStepUpdate(updatedData: Partial<PlanData>) {
  formData.value = { ...formData.value, ...updatedData };
}

function nextStep() {
  if (activeStep.value < stepItems.value.length) {
    activeStep.value++;
    isStepValid.value = false;
  }
}

function prevStep() {
  if (activeStep.value > 1) {
    activeStep.value--;
    isStepValid.value = true;
  }
}

// Load the plan from the URL on component mount
onMounted(() => {
  const urlPlan = loadPlanFromUrl(); // Get the plan data from the URL
  if (urlPlan) {
    formData.value = urlPlan;
  }
});

const loadPlanFromUrl = (): PlanData | null => {
  const urlParams = new URLSearchParams(window.location.search);
  const compressedPlan = urlParams.get('d');

  if (compressedPlan) {
    try {
      // Decode Base64 data
      return {
        ...defaultPlanData,
        ...decompressJson(compressedPlan),
      };
    }
    catch (e) {
      console.error('Invalid plan in URL:', e);
    }
  }
  return null;
};
</script>

<style scoped lang="scss">
</style>
