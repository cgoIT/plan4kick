<template>
  <div>
    <p class="font-semibold font-2xl">
      Du kannst den erzeugten Spielplan als Excel-Arbeitsmappe exportieren. Außerdem hast du die
      Möglichkeit einen Kurz-Link für den Spielplan zu generieren.
    </p>
    <div v-if="tournamentPlan.length > 0">
      <div class="grid lg:grid-cols-3 gap-6">
        <!-- Loop over Rounds -->
        <card
            v-for="(round, roundIndex) in tournamentPlan"
            :key="roundIndex"
            :pt="{
            root: { class: 'p-4' },
            header: { class: 'font-bold text-2xl' },
            content: { class: 'grid gap-3' },
          }"
        >
          <template #header>
            <div>Runde {{ roundIndex + 1 }}</div>
          </template>

          <template #content>
            <!-- Loop over Matches of the Round -->
            <div
                v-for="(match, matchIndex) in round"
                :key="matchIndex"
            >
              <div>
                <!-- Court Info -->
                <div class="text-sm text-color-muted">
                  Platz {{ match.court }}
                </div>
                <div
                    v-if="match.pair != null"
                    class="flex col-span-12"
                >
                  {{ match.pair.team1 }} - {{ match.pair.team2 }}
                </div>
              </div>
            </div>
          </template>
        </card>
      </div>
      <div class="mt-6">
        <p-button
            label="Exportieren als Excel"
            severity="success"
            @click="emit('export')"
            class="mb-6"
        />
        <short-link
            v-model="shortLink"
            :url="longUrl"
        />
      </div>
    </div>
    <div v-else>
      <message
          severity="error"
      >
        Es konnte leider kein Plan berechnet werden.
      </message>
    </div>
  </div>
</template>

<script setup lang="ts">
import ShortLink from '../short-link/ShortLink.vue';
import type {GeneratorStepProps, PlanData, Shortlink} from '~/utils/types/types';

const props = defineProps<GeneratorStepProps & {
  data: PlanData;
}>();

const tournamentPlan = ref<Match[][]>(props.data.plan);
const shortLink = ref<Shortlink>({link: ''} as Shortlink);

const emit = defineEmits<{
  export: [];
}>();

const longUrl = computed(() => createUrl(props.data));

// navigator.clipboard.writeText(shareLink);
// alert(t('common.success_link_copied_to_clipboard'));
// const planUrl = ref<string | null>(null);
//
// watch(
//   [planData, shortlink],
//   async () => {
//     const data: SharedData = {
//       planData: planData.value,
//       shortlink: shortlink.value,
//     };
//     const sharedData = await getShareLink(data);
//     planUrl.value = sharedData.link ?? null;
//   },
//   { immediate: true },
// );

const exportToExcel = () => {
  emit('export');
};
</script>

<style scoped lang="scss">
</style>
