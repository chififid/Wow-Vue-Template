<script setup lang="ts">
definePageMeta({ layout: 'blank' })

const content = useContent<any>('privacy-policy')
const { setSeoMeta } = useSeoSetup('privacy-policy')
setSeoMeta()
</script>

<template>
  <main class="policy">
    <div class="policy__inner">
      <h1>{{ content.title }}</h1>
      <p v-if="content.lastUpdated" class="policy__date">
        Last updated: {{ content.lastUpdated }}
      </p>

      <div
        v-for="section in content.sections"
        :key="section.title"
        class="policy__section"
      >
        <h2>{{ section.title }}</h2>
        <p>{{ section.text }}</p>
      </div>

      <NuxtLink to="/" class="policy__back">&larr; Back to home</NuxtLink>
    </div>
  </main>
</template>

<style lang="scss" scoped>
.policy {
  padding-top: $spacing-3xl;

  &__inner {
    @include container;
    max-width: 800px;
  }

  &__date {
    color: $color-text-light;
    font-size: $font-size-sm;
    margin-top: $spacing-sm;
    margin-bottom: $spacing-2xl;
  }

  &__section {
    margin-bottom: $spacing-xl;

    h2 {
      font-size: $font-size-lg;
      margin-bottom: $spacing-sm;
      text-align: left;
    }

    p {
      color: $color-text-muted;
      line-height: $line-height-relaxed;
    }
  }

  &__back {
    display: inline-block;
    margin-top: $spacing-2xl;
    color: $color-primary;
    font-weight: 500;
    @include focus-visible;

    &:hover {
      text-decoration: underline;
    }
  }
}
</style>
