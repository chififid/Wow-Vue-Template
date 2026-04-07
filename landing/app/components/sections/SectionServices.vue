<script setup lang="ts">
const content = useContent<any>('services')
</script>

<template>
  <section id="services" class="services section" aria-labelledby="services-title">
    <div class="services__inner">
      <h2 id="services-title">{{ content.title }}</h2>
      <p v-if="content.subtitle" class="services__subtitle">{{ content.subtitle }}</p>

      <div class="services__grid">
        <article v-for="item in content.items" :key="item.title" class="services__card">
          <h3 class="services__card-title">{{ item.title }}</h3>
          <p class="services__card-text">{{ item.description }}</p>
        </article>
      </div>
    </div>
  </section>
</template>

<style lang="scss" scoped>
.services {
  &__inner {
    @include container;
    text-align: center;
  }

  &__subtitle {
    font-size: $font-size-md;
    color: $color-text-muted;
    margin-top: $spacing-md;
    margin-bottom: $spacing-2xl;
  }

  &__grid {
    @include grid(3, $spacing-lg);
    margin-top: $spacing-2xl;

    @include below($bp-lg) { @include grid(2, $spacing-lg); }
    @include below($bp-sm) { @include grid(1, $spacing-lg); }
  }

  &__card {
    @include card;
    padding: $spacing-xl;
    text-align: left;
    transition: transform $transition-base, box-shadow $transition-base;

    &:hover {
      transform: translateY(-4px);
      box-shadow: $shadow-md;
    }
  }

  &__card-title {
    font-size: $font-size-lg;
    margin-bottom: $spacing-sm;
  }

  &__card-text {
    font-size: $font-size-sm;
    color: $color-text-muted;
    line-height: $line-height-relaxed;
  }
}
</style>
