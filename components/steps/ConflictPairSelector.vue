<template>
  <h1>"Verbotene" Paarungen</h1>
  <div
    v-for="(pair, index) in model"
    :key="index"
  >
    <div class="no-break">
      <select
        v-model="pair.team1"
        class="compact"
      >
        <option
          value=""
          disabled
        >
          Mannschaft wählen
        </option>
        <option
          v-for="team in teamNames"
          :key="team"
          :value="team"
        >
          {{ team }}
        </option>
      </select>
      <span> - </span>
      <select
        v-model="pair.team2"
        class="compact"
      >
        <option
          value=""
          disabled
        >
          Mannschaft wählen
        </option>
        <option
          v-for="team in availableTeamsForPair(index, pair.team1)"
          :key="team"
          :value="team"
        >
          {{ team }}
        </option>
      </select>
      <button @click="removePair(index)">
        Entfernen
      </button>
    </div>
  </div>
  <div class="button-group vertical">
    <button @click="addConflictPair">
      Paarung hinzufügen
    </button>
    <div class="button-group">
      <button @click="$emit('prev')">
        Zurück
      </button>
      <button
        :disabled="!areAllPairsValid"
        @click="$emit('next')"
      >
        Weiter
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { Pair } from '~/services/SpielplanGenerator';

const model = defineModel<Array<Pair>>({default: []});
const props = defineProps({
  teamNames: {
    type: Array<string>,
    default: () => [],
  },
});
defineEmits(['prev', 'next']);

// Computed property, die die Verfügbarkeit von Teams für den zweiten Select dynamisch berechnet
const availableTeamsForPair = (index: number, firstSelectedTeam?: string) => {
  return props.teamNames.filter(
      (team: string) =>
          team !== firstSelectedTeam && // Ausschließen, dass beide Selects dasselbe Team haben
          !model.value.some(
              (pair, pairIndex) =>
                  pairIndex !== index && // Vermeide, dass der aktuelle Eintrag sich selbst blockiert
                  ((pair.team1 === firstSelectedTeam && pair.team2 === team) || // Paar existiert in Vorwärtsrichtung
                      (pair.team1 === team && pair.team2 === firstSelectedTeam)) // Paar existiert in umgekehrter Richtung
          )
  );
};

const addConflictPair = () => {
  model.value.push(new Pair('', ''));
};

const removePair = (index: number) => {
  model.value.splice(index, 1);
};

const areAllPairsValid = computed(() =>
    model.value.every(
        (pair) => pair.team1 && pair.team2 && pair.team1 !== pair.team2
    )
);
</script>

<style scoped lang="scss">
.no-break {
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  gap: 3px;
}
</style>