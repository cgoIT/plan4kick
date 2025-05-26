<template>
  <div class="grid grid-cols-12 gap-8">
    <welcome-widget />

    <div class="col-span-12">
      <card>
        <template #content>
          <features-widget />
        </template>
      </card>
    </div>
  </div>
</template>

<script setup lang="ts">
import WelcomeWidget from '~/components/dashboard/WelcomeWidget.vue';
import FeaturesWidget from '~/components/dashboard/FeaturesWidget.vue';
</script>
