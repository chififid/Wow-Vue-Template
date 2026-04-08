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
// Add your policy page styles here
</style>
