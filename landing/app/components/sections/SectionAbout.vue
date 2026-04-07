<script setup lang="ts">
const content = useContent<any>('about')
</script>

<template>
  <section id="about" class="about section" aria-labelledby="about-title">
    <div class="about__inner">
      <h2 id="about-title">{{ content.title }}</h2>
      <p class="about__description">{{ content.description }}</p>

      <div v-if="content.stats?.length" class="about__stats">
        <div v-for="stat in content.stats" :key="stat.label" class="about__stat">
          <span class="about__stat-value">{{ stat.value }}</span>
          <span class="about__stat-label">{{ stat.label }}</span>
        </div>
      </div>
    </div>
  </section>
</template>

<style lang="scss" scoped>
.about {
  background: $color-bg-alt;

  &__inner {
    @include container;
    text-align: center;
    max-width: 800px;
  }

  &__description {
    font-size: $font-size-md;
    color: $color-text-muted;
    line-height: $line-height-relaxed;
    margin-top: $spacing-lg;
    margin-bottom: $spacing-2xl;
  }

  &__stats {
    display: flex;
    justify-content: center;
    gap: $spacing-2xl;

    @include below($bp-sm) {
      flex-direction: column;
      gap: $spacing-lg;
    }
  }

  &__stat {
    display: flex;
    flex-direction: column;
    gap: $spacing-xs;
  }

  &__stat-value {
    font-size: $font-size-3xl;
    font-weight: 700;
    color: $color-primary;
  }

  &__stat-label {
    font-size: $font-size-sm;
    color: $color-text-muted;
  }
}
</style>
