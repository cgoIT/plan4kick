<!-- eslint-disable @intlify/vue-i18n/no-raw-text -->
<template>
  <div
    id="features"
    class="py-6 px-6 lg:px-20 mt-8 mx-0 lg:mx-20"
  >
    <div class="grid grid-cols-12 gap-4 justify-center">
      <div class="col-span-12 text-center mt-20 mb-6">
        <div class="text-surface-900 dark:text-surface-0 font-normal mb-2 text-4xl">
          Der Spielplan-Generator
        </div>
        <span class="text-muted-color text-2xl">Funktionen im Überblick</span>
      </div>

      <div
        v-for="feature in features"
        :key="feature.heading"
        class="col-span-12 md:col-span-12 lg:col-span-4 p-0 lg:pr-8 lg:pb-8 mt-6 lg:mt-0"
      >
        <highlight-box :props="feature" />
      </div>

      <div
        class="col-span-12 mt-20 mb-20 p-2 md:p-20"
        style="border-radius: 20px; background: linear-gradient(0deg, rgba(255, 255, 255, 0.6), rgba(255, 255, 255, 0.6)), radial-gradient(77.36% 256.97% at 77.36% 57.52%, #efe1af 0%, #c3dcfa 100%)"
      >
        <div class="flex flex-col justify-center items-center text-center px-4 py-4 md:py-0">
          <div class="text-gray-900 mb-2 text-3xl font-semibold">
            Carsten Götzinger
          </div>
          <span class="text-gray-600 text-2xl">Plan4Kick</span>
          <p
            class="text-gray-900 sm:line-height-2 md:line-height-4 lg:text-2xl mt-6"
            style="max-width: 800px"
          >
            “Ich habe selbst lange nach einem geeigneten Tool gesucht, um unsere Spieltage einfach und schnell planen zu
            können.
            Leider habe ich nie das richtige gefunden. Entweder fehlte eine passende Funktion oder es war nicht
            kostenlos. Nach
            einigem Suchen ist dann nach und nach die Idee gereift dieses Tool hier zu entwickeln.”
          </p>
          <nuxt-img
            src="/logo.svg"
            width="100px"
            class="mt-6"
            alt="Plan4Kick"
          />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { HighlightBoxProps } from '~/components/common/highlight-box/highlight-box';
import HighlightBox from '~/components/common/highlight-box/HighlightBox.vue';

const features = ref<HighlightBoxProps[]>([
  {
    heading: 'Unterschiedliche Feldtypen',
    subHeading: 'Berücksichtigung unterschiedlicher Spielfelder (Mini- und Kleinfeldtore).',
    icon: 'pi-images',
    color: 'yellow',
  },
  {
    heading: 'Gerechte Verteilung',
    subHeading: 'Gleichmäßige Verteilung der Spiele auf den verschiedenen Feldern.',
    icon: 'pi-users',
    color: 'cyan',
  },
  {
    heading: 'Einfach konfigurierbar',
    subHeading: 'Konfiguration von Paarungseinschränkungen (z.B. keine vereinsinternen Duelle).',
    icon: 'pi-cog',
    color: 'indigo',
  },
  {
    heading: 'Responsives Layout',
    subHeading: 'Nutze den Spielplan-Generator auf deinem Handy oder zu Hause an deinem PC.',
    icon: 'pi-id-card',
    color: 'slate',
  },
  {
    heading: 'Dark Mode',
    subHeading: 'Ein moderner Dark Mode, der deine Augen schont.',
    icon: 'pi-moon',
    color: 'pink',
  },
  {
    heading: 'Export-Möglichkeiten',
    subHeading: 'Export des Spielplans als Excel-Datei.',
    icon: 'pi-file-excel',
    color: 'orange',
  },
  {
    heading: 'Kurzlinks',
    subHeading: 'Generierung eines Kurzlinks zur einfachen Weitergabe an andere Beteiligte.',
    icon: 'pi-share-alt',
    color: 'teal',
  },
  {
    heading: 'DSGVO-konform',
    subHeading: 'Keine Speicherung von Daten auf dem Server – alle Inhalte sind in der URL enthalten.',
    icon: 'pi-power-off',
    color: 'blue',
  },
  {
    heading: 'Absolut kostenlos',
    subHeading: 'Bei uns erwarten dich keine Werbung und keine versteckten Kosten.',
    icon: 'pi-euro',
    color: 'purple',
  },
]);
</script>
