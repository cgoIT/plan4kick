<template>
  <div>
    <h1>{{ t('title') }}</h1>

    <p>
      Der Schutz Ihrer persönlichen Daten ist uns ein besonderes Anliegen.
      Wir verarbeiten Ihre Daten daher ausschließlich auf Grundlage der geltenden Datenschutzgesetze,
      insbesondere der Datenschutz-Grundverordnung (DSGVO) und des Telekommunikation-Telemedien-Datenschutz-Gesetzes (TTDSG).
    </p>

    <h2>Allgemeine Hinweise</h2>
    <p>
      Diese Website dient der Erstellung von Spielplänen für Kinderfußball-Festivals (U9, Fußball5 des BFV).
      Sie ist kostenfrei nutzbar und verfolgt keinerlei kommerzielle Interessen.
      Es werden keine personenbezogenen Daten verarbeitet oder gespeichert.
    </p>

    <h2>Zugriffsdaten / Server-Logfiles</h2>
    <p>
      Der Hosting-Provider dieser Website kann automatisch Informationen über Zugriffe auf die Seite erheben
      (sogenannte Server-Logfiles). Diese beinhalten z.B. IP-Adresse, Uhrzeit des Zugriffs, verwendeter Browser
      und Betriebssystem. Diese Daten dienen ausschließlich der technischen Absicherung und werden nicht zur
      Erstellung von Nutzerprofilen verwendet.
    </p>

    <h2>Plausible Analytics</h2>
    <p>
      Diese Website nutzt <strong>Plausible Analytics</strong>, einen datenschutzfreundlichen Webanalysedienst.
      Plausible verzichtet vollständig auf Cookies und speichert keine personenbezogenen Daten wie IP-Adressen
      oder Nutzer-IDs. Die Analyse erfolgt vollständig anonymisiert und dient ausschließlich der
      Verbesserung des Angebots.
    </p>
    <p>
      Weitere Informationen finden Sie unter:
      <a
        href="https://plausible.io/data-policy"
        target="_blank"
        rel="noopener"
      >https://plausible.io/data-policy</a>
    </p>

    <h2>Kontaktaufnahme</h2>
    <p>
      Bei Fragen zum Datenschutz wenden Sie sich bitte an die im <NuxtLink to="/(meta)/impressum">Impressum</NuxtLink>
      angegebenen Kontaktdaten.
    </p>

    <h2>Ihre Rechte</h2>
    <p>
      Ihnen stehen grundsätzlich die Rechte auf Auskunft, Berichtigung, Löschung, Einschränkung, Datenübertragbarkeit,
      Widerruf und Widerspruch zu. Wenn Sie glauben, dass die Verarbeitung Ihrer Daten gegen Datenschutzrecht
      verstößt, können Sie sich bei der zuständigen Aufsichtsbehörde beschweren.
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
  title: "Datenschutzerklärung"
</i18n>
