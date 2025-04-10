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

    <slot />
  </div>
</template>