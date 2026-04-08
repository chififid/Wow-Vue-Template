<script setup lang="ts">
const { setSeoMeta } = useSeoSetup('home')
setSeoMeta()

const faqContent = useContent<any>('faq')
const { setStructuredData } = useStructuredData({
  faqs: faqContent.value?.items,
})
setStructuredData()
</script>

<template>
  <main>
    <!-- Add your page sections here -->
    <!-- Example: <SectionsSectionHero /> -->
    <SectionsSectionHero />
  </main>
</template>