<template>
  <div>
    <h1>{{ t('title') }}</h1>

    <p>Angaben gemäß § 5 TMG:</p>

    <p>
      Carsten Götzinger<br>
      Schillerstr. 37<br>
      63801 Kleinostheim<br>
      Deutschland
    </p>

    <p>
      Kontakt:<br>
      E-Mail: <a href="mailto:carsten.goetzinger@svv10.de">carsten.goetzinger@svv10.de</a>
    </p>

    <h2>Verantwortlich für den Inhalt nach § 55 Abs. 2 RStV</h2>

    <p>
      siehe oben
    </p>

    <h2>Haftungsausschluss</h2>
    <p>
      Dieses Tool dient zur Erstellung von Spielplänen für Kinderfußball-Festivals im Bereich U9
      (Fußball5 des BFV). Es wird kostenfrei und ohne kommerzielle Absicht angeboten.
      Für die Richtigkeit, Vollständigkeit und Aktualität der Inhalte wird keine Haftung übernommen.
    </p>
  </div>
</template>

<script setup lang="ts">
const { t } = useI18n({
  useScope: 'local',
});

useSeoMeta({
  title: t('title'),
});
</script>

<style scoped>
h2 {
  margin-top: 1rem;
}
</style>

<i18n lang="yaml">
de:
  title: "Impressum"
</i18n>
