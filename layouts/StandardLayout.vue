<template>
  <div id="app">
    <header>
      <nuxt-img
        fit="inside"
        alt="SVV logo"
        class="logo"
        src="/images/logo.png"
        width="125"
        height="125"
      />

      <div class="wrapper">
        <welcome-component headline="Herzlich willkommen!" />
      </div>
    </header>

    <main>
      <slot />
    </main>

    <footer class="footer">
      <nav class="footer-links">
        <NuxtLink to="/impressum">Impressum</NuxtLink>
        <span>&nbsp;|&nbsp;</span>
        <NuxtLink to="/datenschutz">Datenschutz</NuxtLink>
      </nav>
    </footer>
  </div>
</template>

<script setup lang="ts">
</script>

<style scoped>
.footer {
  margin-top: 2rem;
  padding: 1rem;
  border-top: 1px solid #ccc;
  text-align: center;
}
.footer-links a {
  margin: 0 0.5rem;
  text-decoration: none;
}
</style>
