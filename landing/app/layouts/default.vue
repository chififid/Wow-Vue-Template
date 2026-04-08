<template>
  <div class="page">
    <!-- Add your header component here, e.g. <SharedTheHeader /> -->
    <main>
      <slot />
    </main>
    <!-- Add your footer component here, e.g. <SharedTheFooter /> -->
    <!-- Add your cookie banner here, e.g. <SharedTheCookieBanner /> -->
  </div>
</template>

<style lang="scss" scoped>
.page {
  min-height: 100vh;
}
</style>