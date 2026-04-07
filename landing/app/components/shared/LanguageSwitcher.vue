<script setup lang="ts">
const { locale, locales, setLocale } = useLocale()

const availableLocales = computed(() =>
  locales.filter(l => l.code !== locale.value)
)
</script>

<template>
  <div class="lang">
    <span class="lang__current">{{ locale.toUpperCase() }}</span>
    <button
      v-for="loc in availableLocales"
      :key="loc.code"
      class="lang__option"
      @click="setLocale(loc.code)"
    >
      {{ loc.code.toUpperCase() }}
    </button>
  </div>
</template>

<style lang="scss" scoped>
.lang {
  display: flex;
  align-items: center;
  gap: $spacing-xs;

  &__current {
    font-size: $font-size-sm;
    font-weight: 600;
    color: $color-primary;
    padding: $spacing-xs;
  }

  &__option {
    font-size: $font-size-sm;
    font-weight: 500;
    color: $color-text-muted;
    padding: $spacing-xs;
    border-radius: $radius-sm;
    @include focus-visible;

    &:hover {
      color: $color-primary;
      background: $color-primary-light;
    }
  }
}
</style>
