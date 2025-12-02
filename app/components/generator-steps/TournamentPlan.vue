<template>
  <div>
    <p class="font-semibold font-2xl">
      {{ t('intro') }}
    </p>
    <div v-if="tournamentPlan.length > 0">
      <div class="grid lg:grid-cols-3 gap-6">
        <!-- Loop over Rounds -->
        <panel
          v-for="(round, roundIndex) in tournamentPlan"
          :key="roundIndex"
          :header="t('labels.round_header', { n: roundIndex + 1 })"
          :pt="{
            content: { class: 'grid gap-3' },
          }"
          toggleable
        >
          <!-- Loop over Matches of the Round -->
          <div
            v-for="(match, matchIndex) in round"
            :key="matchIndex"
          >
            <div>
              <!-- Court Info -->
              <div class="text-sm text-color-muted">
                {{ t('labels.court', { n: match.court, court_type: match.court <= numberOfKleinfeldToreFelder ? t('court_types.small') : t('court_types.mini') }) }}
              </div>
              <div
                v-if="match.pair != null"
                class="flex col-span-12"
              >
                {{
                  t('labels.match', {
                    team_1: match.pair.team1 ?? '',
                    team_2: match.pair.team2 ?? '',
                  })
                }}
              </div>
            </div>
          </div>
        </panel>
      </div>
      <div class="grid lg:grid-cols-3 my-6">
        <p-button
          :label="t('labels.export_to_excel')"
          severity="success"
          class="col-start-1 justify-self-start mb-6"
          @click="exportToExcel"
        />
        <div class="col-start-1 overflow-hidden text-ellipsis whitespace-nowrap">
          <link-with-copy
            :url="shortLink != null ? shortLink : longUrl"
          />
        </div>
        <short-link-dialog
          class="col-start-1"
          :url="longUrl"
          @short-link="onUpdatedShortLink"
        />
      </div>
    </div>
    <div v-else>
      <message
        severity="error"
      >
        {{ t('errors.no_plan') }}
      </message>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { GeneratorStepProps, PlanData } from '~/types/generator';
import LinkWithCopy from '~/components/common/link/LinkWithCopy.vue';
import ShortLinkDialog from '~/components/app/ShortLinkDialog.vue';
import type { Match } from '~/composables/useSpielplanGenerator';

const props = defineProps<GeneratorStepProps & {
  data: PlanData;
}>();

const numberOfKleinfeldToreFelder = ref<number>(props.data.numberOfKleinfeldToreFelder);
const tournamentPlan = ref<Match[][]>(props.data.plan);

const emit = defineEmits<{
  export: [];
}>();

const { t } = useI18n();
const { $linkTools } = useNuxtApp();

const shortLink = ref<string | undefined>();

const longUrl = computed(() => $linkTools.createUrl(props.data));

function onUpdatedShortLink(link: string) {
  shortLink.value = link;
}

const exportToExcel = () => emit('export');
</script>

<i18n lang="yaml">
de:
  intro: Du kannst den erzeugten Spielplan als Excel-Arbeitsmappe exportieren.
    Außerdem hast du die Möglichkeit einen Kurz-Link für den Spielplan zu
    generieren.
  labels:
    round_header: Runde {n}
    court: Platz {n} ({court_type})
    match: "{team_1} - {team_2}"
    export_to_excel: Exportieren als Excel
  court_types:
    small: Kleinfeldtore
    mini: Minitore
  errors:
    no_plan: Es konnte leider kein Plan berechnet werden.
</i18n>
