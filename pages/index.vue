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
import WelcomeWidget from '~/components/index/WelcomeWidget.vue';
import FeaturesWidget from '~/components/index/FeaturesWidget.vue';

onMounted(() => {
  checkPlanParamInUrl();
});

const checkPlanParamInUrl = (): void => {
  const urlParams = new URLSearchParams(window.location.search);
  const compressedPlan = urlParams.get('d');

  if (compressedPlan) {
    const router = useRouter();
    router.push({
      path: '/generator',
      query: { d: compressedPlan },
    });
  }
};
</script>
