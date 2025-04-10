<template>
  <h1>Spielplan</h1>
  <div v-if="plan">
    <div class="tournament-bracket">
      <!-- Loop over Rounds -->
      <div
        v-for="(round, roundIndex) in plan"
        :key="'round-' + roundIndex"
        class="round"
      >
        <!-- Round Title -->
        <h2 class="round-title">
          Runde {{ roundIndex + 1 }}
        </h2>

        <!-- Loop over Matches of the Round -->
        <div
          v-for="(match, matchIndex) in round"
          :key="'match-' + matchIndex"
          class="match"
        >
          <!-- Court Info -->
          <div class="court">
            Platz: {{ match.court }}
          </div>
          <div
            v-if="match.pair != null"
            class="match-content"
          >
            <!-- Teams -->
            <div class="team">
              {{ match.pair.team1 }}
            </div>
            <div class="score">
              -
            </div>
            <div class="team">
              {{ match.pair.team2 }}
            </div>
          </div>
        </div>
      </div>

      <div class="button-group mt-3">
        <button @click="exportToExcel">
          Exportieren als Excel
        </button>
        <button @click="$emit('share')">
          Plan per Link teilen
        </button>
      </div>
    </div>
  </div>
  <div v-else>
    <p>Plan konnte nicht berechnet werden.</p>
  </div>
  <div class="button-group mt-3">
    <button @click="$emit('prev')">
      {{ t('common.labels.back') }}
    </button>
    <button @click="$emit('reset')">
      {{ t('common.labels.restart') }}
    </button>
  </div>
</template>

<script setup lang="ts">
import * as XLSX from 'xlsx';

const props = defineProps({
  plan: {
    type: Array<Match[]>,
    default: () => [],
  },
});

const { t } = useI18n();

defineEmits(['reset', 'prev', 'share']);

const exportToExcel = () => {
  if (!props.plan || props.plan.length === 0) {
    alert('Es gibt keinen Plan, der exportiert werden kann!');
    return;
  }

  // Convert plan into a 2D Array for Excel
  const worksheetData = [['Runde', 'Platz', 'Team 1', 'Team 2']];
  props.plan.forEach((round, roundIndex) => {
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
};
</script>

<style scoped lang="scss">
.mt-3 {
  margin-top: 1rem;
}

h1 {
  text-align: center;
}

.round {
  margin-bottom: 20px;
  padding: 10px;
  border: 2px solid var(--color-primary);
  border-radius: 8px;
}

.round-title {
  color: var(--color-primary);
  text-align: center;
}

.match {
  margin: 10px 0;
}
.match-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 5px;
  padding: 10px;
  border: 1px solid #ccc;
  border-radius: 5px;
  color: var(--color-heading);
}

.team {
  flex: 1;
  text-align: center;
}

.score {
  width: 50px;
  text-align: center;
  font-weight: bold;
}

.court {
  font-size: 12px;
  color: var(--color-heading);
  text-align: center;
}
</style>
