<template>
  <div id="app">
    <header>
      <nuxt-link
        to="/"
        class="no-hover"
      >
        <nuxt-img
          fit="inside"
          alt="SVV logo"
          class="logo"
          src="/images/logo.png"
          width="125"
          height="125"
        />
      </nuxt-link>

      <div class="wrapper">
        <welcome-component headline="Herzlich willkommen!" />
      </div>
    </header>

    <main>
      <slot />
    </main>

    <footer class="footer">
      <nav class="footer-links">
        <nuxt-link to="/impressum">Impressum</nuxt-link>
        <span>&nbsp;|&nbsp;</span>
        <nuxt-link to="/datenschutz">Datenschutz</nuxt-link>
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
