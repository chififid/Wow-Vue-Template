<script setup lang="ts">
const content = useContent<any>('header')
const { config } = useSiteConfig()

const isMobileMenuOpen = ref(false)
const isScrolled = ref(false)

function toggleMobileMenu() {
  isMobileMenuOpen.value = !isMobileMenuOpen.value
}

if (import.meta.client) {
  const onScroll = () => { isScrolled.value = window.scrollY > 50 }
  onMounted(() => window.addEventListener('scroll', onScroll, { passive: true }))
  onUnmounted(() => window.removeEventListener('scroll', onScroll))
}
</script>

<template>
  <header class="header" :class="{ 'header--scrolled': isScrolled }">
    <div class="header__inner">
      <NuxtLink to="/" class="header__logo" :aria-label="config.name">
        <span class="header__logo-text">{{ config.name }}</span>
      </NuxtLink>

      <nav
        class="header__nav"
        :class="{ 'header__nav--open': isMobileMenuOpen }"
        :aria-label="content.navigation?.ariaLabel"
      >
        <a
          v-for="link in content.navigation?.links"
          :key="link.hash"
          :href="link.hash"
          class="header__link"
          @click="isMobileMenuOpen = false"
        >
          {{ link.label }}
        </a>

        <SharedLanguageSwitcher />
      </nav>

      <BaseButton
        class="header__cta"
        :text="content.navigation?.ctaButton?.text"
        :href="content.navigation?.ctaButton?.hash"
        size="sm"
      />

      <button
        class="header__burger"
        :aria-label="isMobileMenuOpen ? content.closeMenu : content.openMenu"
        :aria-expanded="isMobileMenuOpen"
        @click="toggleMobileMenu"
      >
        <span class="header__burger-line" />
        <span class="header__burger-line" />
        <span class="header__burger-line" />
      </button>
    </div>
  </header>
</template>

<style lang="scss" scoped>
.header {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 100;
  background: $color-bg;
  transition: box-shadow $transition-base;

  &--scrolled {
    box-shadow: $shadow-sm;
  }

  &__inner {
    @include container;
    @include flex-between;
    height: $header-height;

    @include below($bp-md) {
      height: $header-height-mobile;
    }
  }

  &__logo {
    @include focus-visible;
  }

  &__logo-text {
    font-size: $font-size-lg;
    font-weight: 700;
    color: $color-primary;
  }

  &__nav {
    display: flex;
    align-items: center;
    gap: $spacing-lg;

    @include below($bp-lg) {
      display: none;

      &--open {
        display: flex;
        flex-direction: column;
        position: absolute;
        top: 100%;
        left: 0;
        right: 0;
        background: $color-bg;
        padding: $spacing-xl;
        box-shadow: $shadow-md;
        gap: $spacing-md;
      }
    }
  }

  &__link {
    font-size: $font-size-sm;
    font-weight: 500;
    color: $color-text;
    transition: color $transition-base;
    @include focus-visible;

    &:hover {
      color: $color-primary;
    }
  }

  &__cta {
    @include below($bp-lg) {
      display: none;
    }
  }

  &__burger {
    display: none;
    flex-direction: column;
    gap: 5px;
    padding: $spacing-sm;
    @include focus-visible;

    @include below($bp-lg) {
      display: flex;
    }
  }

  &__burger-line {
    width: 24px;
    height: 2px;
    background: $color-text;
    transition: transform $transition-base;
  }
}
</style>
