<template>
  <div class="greetings">
    <h1 class="red">
      {{ headline }}
    </h1>
    <h3>
      Spielplan Generator für U9 Turniere des
      <a
        class="white-space-nowrap"
        href="https://svv10.de/"
        target="_blank"
        rel="noopener"
      >SV Vorwärts Kleinostheim</a>
      entwickelt von der
      <a
        class="white-space-nowrap"
        href="https://cgo-it.de/"
        target="_blank"
        rel="noopener"
      >cgo IT</a>.
    </h3>
  </div>
</template>

<script setup>
defineProps({
  headline: {
    type: String,
    required: true,
  },
})
</script>

<style scoped lang="scss">
h1 {
  font-weight: 500;
  font-size: 2.6rem;
  position: relative;
  top: -10px;
}

h3 {
  font-size: 1.2rem;
}

.greetings {
  h1,
  h3 {
    text-align: center;

    @media (min-width: 1024px) {
      & {
          text-align: left;
        }
    }
  }
}

.white-space-nowrap {
  white-space: nowrap;
}
</style>