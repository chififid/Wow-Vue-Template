<script setup lang="ts">
const { locale } = useLocale()
</script>

<template>
  <div :dir="locale === 'ar' ? 'rtl' : 'ltr'">
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
  </div>
</template>
