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
          <h1>{{ t('title') }}</h1>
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
                  v-if="index + 1 === activeStep"
                  v-bind="stepProps"
                  v-model:valid="isStepValid[index + 1]"
                  @update="onStepUpdate"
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
import * as XLSX from 'xlsx';
import type { GeneratorStepProps, PlanData } from '~/types/generator';
import TeamCountInput from '~/components/generator-steps/TeamCountInput.vue';
import TeamNamesInput from '~/components/generator-steps/TeamNamesInput.vue';
import ConflictPairSelector from '~/components/generator-steps/ConflictPairSelector.vue';
import CourtCountInput from '~/components/generator-steps/CourtCountInput.vue';
import TournamentPlan from '~/components/generator-steps/TournamentPlan.vue';
import type { ButtonProps } from 'primevue';

const { t } = useI18n();

const activeStep = ref<number>(1);
const isStepValid = ref<Record<number, boolean>>({
  1: false,
  2: false,
  3: false,
  4: false,
});
const toast = useToast();
const { decompressJson } = useCompress();
const { generate } = useSpielplanGenerator();

useSeoMeta({
  title: t('title'),
});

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

const generateTournament = () => {
  useTrackEvent('Spielplan Generator: Generate');

  formData.value.plan = generate(
    formData.value.teamNames,
    formData.value.conflictPairs,
    formData.value.numberOfKleinfeldToreFelder,
    formData.value.numberOfMinitoreFelder,
    formData.value.onlyCompleteRounds,
  );

  // goto last step
  if (activeStep.value < stepItems.value.length) {
    activeStep.value = stepItems.value.length;
  }
};

const reset = () => {
  formData.value = defaultPlanData;
  activeStep.value = 1;
  for (const step in isStepValid.value) {
    isStepValid.value[step] = false;
  }
};

const exportToExcel = () => {
  if (!formData.value.plan || formData.value.plan.length === 0) {
    toast.add({
      severity: 'error',
      summary: t('errors.export.summary'),
      detail: t('errors.export.detail'),
      life: 3000,
    });
    return;
  }

  // Convert plan into a 2D Array for Excel
  const worksheetData = [['Runde', 'Platz', 'Team 1', 'Team 2']];
  formData.value.plan.forEach((round: Match[], roundIndex: number) => {
    round.forEach((match) => {
      worksheetData.push([
        `Runde ${roundIndex + 1}`,
        `Platz ${match.court}`,
        match.pair?.team1 ?? '',
        match.pair?.team2 ?? '',
      ]);
    });
  });

  // Create a worksheet from the data
  const worksheet = XLSX.utils.aoa_to_sheet(worksheetData);

  // Create a workbook and append the worksheet
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, 'Spielplan');

  // Write the file and trigger a download
  XLSX.writeFile(workbook, 'Spielplan.xlsx');

  useTrackEvent('Spielplan Generator: Export');
};

const stepItems = computed<GeneratorStepProps[]>(() => [
  {
    label: t('steps.team_count'),
    component: TeamCountInput,
    buttons: [
      {
        label: nextLabel,
        severity: 'success',
        icon: 'pi pi-arrow-right',
        onClick: nextStep,
        disabled: !isStepValid.value[1],
      },
    ],
  },
  {
    label: t('steps.team_names'),
    component: TeamNamesInput,
    buttons: [
      {
        label: prevLabel,
        severity: 'secondary',
        icon: 'pi pi-arrow-left',
        onClick: prevStep,
      },
      {
        label: nextLabel,
        severity: 'success',
        icon: 'pi pi-arrow-right',
        onClick: nextStep,
        disabled: !isStepValid.value[2],
      },
    ],
  },
  {
    label: t('steps.conflicting_pairs'),
    component: ConflictPairSelector,
    buttons: [
      {
        label: prevLabel,
        severity: 'secondary',
        icon: 'pi pi-arrow-left',
        onClick: prevStep,
      },
      {
        label: nextLabel,
        severity: 'success',
        icon: 'pi pi-arrow-right',
        onClick: nextStep,
        disabled: !isStepValid.value[3],
      },
    ],
  },
  {
    label: t('steps.court_count'),
    component: CourtCountInput,
    buttons: [
      {
        label: prevLabel,
        severity: 'secondary',
        icon: 'pi pi-arrow-left',
        onClick: prevStep,
      },
      {
        label: generateLabel,
        severity: 'success',
        icon: 'pi pi-cog',
        onClick: generateTournament,
        disabled: !isStepValid.value[4],
      },
    ],
  },
  {
    label: t('steps.tournament_plan'),
    component: TournamentPlan,
    onExport: exportToExcel,
    buttons: [
      {
        label: prevLabel,
        severity: 'secondary',
        icon: '',
        onClick: prevStep,
      },
      {
        label: restartLabel,
        severity: 'danger',
        onClick: reset,
      },
    ],
  },
]);

const formData = ref<PlanData>({
  ...defaultPlanData,
});

const stepProps = computed<Omit<GeneratorStepProps, 'label' | 'component'> & {
  data: PlanData;
}>(() => {
  const currentStep = stepItems.value[activeStep.value - 1] || {
    label: 'label',
    component: 'comp',
    buttons: [] as ButtonProps[],
  };
  const { label, component, ...rest } = currentStep;

  return {
    ...rest,
    data: formData.value,
  };
});

function onStepUpdate(updatedData: Partial<PlanData>) {
  formData.value = { ...formData.value, ...updatedData };
}

function nextStep() {
  if (activeStep.value < stepItems.value.length) {
    useTrackEvent('Spielplan Generator: Weiter', {
      props: {
        fromStep: stepItems.value[activeStep.value - 1]?.label ?? activeStep.value,
        toStep: stepItems.value[activeStep.value]?.label ?? activeStep.value + 1,
      },
    });
    activeStep.value++;
  }
}

function prevStep() {
  if (activeStep.value > 1) {
    useTrackEvent('Spielplan Generator: Zurück', {
      props: {
        fromStep: stepItems.value[activeStep.value - 1]?.label ?? activeStep.value,
        toStep: stepItems.value[activeStep.value - 2]?.label ?? activeStep.value - 1,
      },
    });
    activeStep.value--;
  }
}

// Load the plan from the URL on component mount
onMounted(() => {
  const urlPlan = loadPlanFromUrl(); // Get the plan data from the URL
  if (urlPlan) {
    formData.value = urlPlan;
    activeStep.value = stepItems.value.length;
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
      const errorMessage = e instanceof Error ? e.message : t('errors.load_plan.default_message');
      toast.add({
        severity: 'error',
        summary: t('errors.load_plan.summary'),
        detail: t('errors.load_plan.detail', { errorMessage }),
        life: 5000,
      });
      console.error('Invalid plan in URL:', e);
    }
  }
  return null;
};
</script>

<style scoped lang="scss">
.p-stepitem:last-of-type .p-steppanel {
  padding-inline-start: 0;
}
</style>

<i18n lang="yaml">
de:
  title: Spielplan erzeugen
  steps:
    team_count: Anzahl Mannschaften
    team_names: Namen der Mannschaften
    conflicting_pairs: "\"Ausgeschlossene\" Paarungen"
    court_count: Spielfelder
    tournament_plan: Spielplan
  errors:
    load_plan:
      summary: Fehler beim Laden des Spielplans
      detail: Der Spielplan konnte nicht geladen werden ({errorMessage}).
      default_message: Unbekannter Fehler
    export:
      summary: Export nach Excel
      detail: Es gibt keinen Spielplan, der exportiert werden kann!
</i18n>
