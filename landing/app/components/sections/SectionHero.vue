<script setup lang="ts">
const content = useContent<any>('hero')
</script>

<template>
  <section id="hero" class="hero section" aria-labelledby="hero-title">
    <div class="hero__inner container">
      <h1 id="hero-title" class="hero__title">{{ content.title }}</h1>
      <p class="hero__subtitle">{{ content.subtitle }}</p>
    </div>
  </section>
</template>

<style lang="scss" scoped>
// Add your hero section styles here
</style>