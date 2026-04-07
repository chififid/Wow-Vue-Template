<template>
  <div class="page page--blank">
    <slot />
  </div>
</template>

<style lang="scss" scoped>
.page--blank {
  background: $color-bg;
  min-height: 100vh;
  padding: $spacing-3xl 0;
}
</style>
