<!-- eslint-disable @intlify/vue-i18n/no-raw-text -->
<template>
  <div class="grid grid-cols-12 gap-8">
    <div class="col-span-12">
      <card
        :pt="{
          root: { class: 'p-6' },
        }"
      >
        <template #header>
          <h1>{{ t('title') }}</h1>
        </template>
        <template #content>
          <accordion value="0">
            <accordion-panel value="0">
              <accordion-header>Was kann ich mit Plan4Kick machen?</accordion-header>
              <accordion-content>
                <p class="m-0">
                  Mit dem kostenfreien Online-Tool Plan4Kick kannst du ganz einfach Spielpläne für U9-Fußball5-Spieltage
                  nach den Vorgaben des Bayerischen Fußball-Verbands (BFV) erstellen. Das Tool richtet sich an
                  Jugendtrainer
                  und Organisatoren, die den Ablauf eines Spieltags effizient und fair planen möchten.
                </p>
              </accordion-content>
            </accordion-panel>
            <accordion-panel value="1">
              <accordion-header>
                Was unterscheidet dieses Tool von anderen Online-Spielplan-Generatoren?
              </accordion-header>
              <accordion-content>
                <p class="m-0">
                  Im Unterschied zu allgemeinen Turnierplanungs-Tools wie "MeinTurnierplan.de" wurde dieses Tool
                  speziell
                  für die Organisation von U9-Fußball5-Spieltagen entwickelt. Es sorgt dafür, dass alle teilnehmenden
                  Mannschaften möglichst gleich oft auf den unterschiedlichen Feldtypen (z.B. mit Mini- und
                  Kleinfeldtoren)
                  eingesetzt werden – das sorgt für eine faire und ausgewogene Nutzung der Spielflächen.
                </p>
                <p class="m-0">
                  Darüber hinaus kannst du bestimmte Paarungen gezielt ausschließen. So lässt sich beispielsweise
                  verhindern,
                  dass zwei Mannschaften desselben Vereins gegeneinander spielen. Das erleichtert dir die Organisation
                  und hilft,
                  ungewünschte Konstellationen von Anfang an zu vermeiden. Diese Funktion ist auch für Festivals mit
                  ausschließlich gleichen Feldtypen interessant.
                </p>
              </accordion-content>
            </accordion-panel>
            <accordion-panel value="2">
              <accordion-header>Welche Daten von mir werden bei Plan4Kick gespeichert?</accordion-header>
              <accordion-content>
                <p class="m-0">
                  Wir haben uns bewusst dafür entschieden, keine personenbezogenen Daten dauerhaft zu speichern.
                  Daher ist auch keine Registrierung oder Einrichtung eines Benutzerkontos erforderlich.
                </p>
                <p class="m-0">
                  Eine Ausnahme bildet die optionale Funktion zur Erstellung eines Kurz-Links: Wenn du diese nutzt,
                  wird dein Spielplan mit dem entsprechenden Kurz-Link auf unserem Server hinterlegt.
                  Die Nutzung dieser Funktion ist freiwillig – du kannst alternativ auf die Kurz-Link-Erstellung
                  verzichten oder einen Anbieter deiner Wahl verwenden.
                </p>
                <p class="m-0">
                  Weitere Informationen zur Speicherung und Verarbeitung von Daten findest du in unserer
                  <nuxt-link to="/datenschutz">Datenschutzerklärung</nuxt-link>
                  .
                </p>
              </accordion-content>
            </accordion-panel>
            <accordion-panel value="3">
              <accordion-header>Ist Plan4Kick wirklich kostenlos?</accordion-header>
              <accordion-content>
                <p class="m-0">
                  Ja, die Nutzung von Plan4Kick ist vollständig kostenlos. Es gibt weder versteckte Kosten noch
                  kostenpflichtige Zusatzfunktionen. Du kannst alle angebotenen Funktionen ohne Einschränkungen
                  nutzen – ganz ohne Abo, In-App-Käufe oder Werbung.
                </p>
                <p class="m-0">
                  Unser Ziel ist es, dir ein hilfreiches und unkompliziertes Tool zur Verfügung zu stellen –
                  ohne finanzielle Hürden.
                </p>
              </accordion-content>
            </accordion-panel>
            <accordion-panel value="4">
              <accordion-header>
                Ich habe einen Fehler gefunden oder eine Idee zur Verbesserung – was kann ich tun?
              </accordion-header>
              <accordion-content>
                <p class="m-0">
                  Wir freuen uns über jedes Feedback! Wenn dir ein Fehler aufgefallen ist oder du einen Vorschlag hast,
                  wie wir Plan4Kick weiter verbessern können, sende uns gerne eine Nachricht an
                  <nuxt-link
                    to="mailto:kontakt@plan4kick.de"
                    target="_blank"
                    external
                  >kontakt@plan4kick.de
                  </nuxt-link>
                  .
                </p>
                <p class="m-0">
                  Jede Rückmeldung hilft uns, das Angebot noch nutzerfreundlicher und besser zu gestalten.
                  Vielen Dank für deine Unterstützung!
                </p>
              </accordion-content>
            </accordion-panel>
          </accordion>
        </template>
      </card>
    </div>
  </div>
</template>

<script setup lang="ts">
const { t } = useI18n();

useSeoMeta({
  title: t('title'),
});
</script>

<i18n lang="yaml">
de:
  title: Häufige Fragen
</i18n>
