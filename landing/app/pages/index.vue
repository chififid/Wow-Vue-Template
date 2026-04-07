<script setup lang="ts">
const { setSeoMeta } = useSeoSetup('home')
setSeoMeta()

const faqContent = useContent<any>('faq')
const { setStructuredData } = useStructuredData({
  faqs: faqContent.value.items,
})
setStructuredData()
</script>

<template>
  <main>
    <SectionsSectionHero />
    <SectionsSectionAbout />
    <SectionsSectionServices />
    <SectionsSectionFaq />
    <SectionsSectionContact />
  </main>
</template>
