<template>
  <div class="page">
    <SharedTheHeader />
    <div class="content">
      <slot />
    </div>
    <SharedTheFooter />
    <SharedTheCookieBanner />
  </div>
</template>

<style lang="scss" scoped>
.page {
  background: $color-bg;
  min-height: 100vh;
}
</style>
