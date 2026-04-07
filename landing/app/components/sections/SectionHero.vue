<script setup lang="ts">
const content = useContent<any>('hero')
const { trackCtaClick, trackPhoneClick, trackWhatsAppClick } = useAnalytics()
</script>

<template>
  <section id="top" class="hero section" aria-labelledby="hero-title">
    <div class="hero__inner">
      <div v-if="content.badges?.length" class="hero__badges">
        <span v-for="badge in content.badges" :key="badge" class="hero__badge">
          {{ badge }}
        </span>
      </div>

      <h1 id="hero-title" class="hero__title">{{ content.title }}</h1>
      <p class="hero__subtitle">{{ content.subtitle }}</p>

      <div class="hero__actions">
        <BaseButton
          size="lg"
          :text="content.ctaButton"
          href="#contact"
          @click="trackCtaClick('hero_cta', 'hero')"
        />

        <div v-if="content.contacts" class="hero__contacts">
          <span class="hero__contacts-label">{{ content.contacts.text }}</span>
          <div class="hero__contacts-links">
            <a
              v-for="link in content.contacts.links"
              :key="link.href"
              :href="link.href"
              class="hero__contact-link"
              @click="link.href.startsWith('tel:') ? trackPhoneClick('hero') : trackWhatsAppClick('hero')"
            >
              {{ link.text }}
            </a>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style lang="scss" scoped>
.hero {
  padding-top: calc($header-height + $spacing-3xl);
  @include flex-center;
  min-height: 80vh;

  @include below($bp-md) {
    padding-top: calc($header-height-mobile + $spacing-2xl);
    min-height: 60vh;
  }

  &__inner {
    @include container;
    text-align: center;
    max-width: 800px;
  }

  &__badges {
    display: flex;
    justify-content: center;
    gap: $spacing-sm;
    margin-bottom: $spacing-lg;
    flex-wrap: wrap;
  }

  &__badge {
    font-size: $font-size-sm;
    font-weight: 600;
    padding: $spacing-xs $spacing-md;
    background: $color-accent-light;
    color: $color-accent-dark;
    border-radius: $radius-full;
  }

  &__title {
    margin-bottom: $spacing-lg;
  }

  &__subtitle {
    font-size: $font-size-md;
    color: $color-text-muted;
    line-height: $line-height-relaxed;
    margin-bottom: $spacing-2xl;
  }

  &__actions {
    @include flex-center;
    flex-direction: column;
    gap: $spacing-lg;
  }

  &__contacts {
    text-align: center;
  }

  &__contacts-label {
    font-size: $font-size-sm;
    color: $color-text-light;
    display: block;
    margin-bottom: $spacing-sm;
  }

  &__contacts-links {
    display: flex;
    gap: $spacing-md;
    justify-content: center;
  }

  &__contact-link {
    font-size: $font-size-sm;
    font-weight: 600;
    color: $color-primary;
    @include focus-visible;
    &:hover { text-decoration: underline; }
  }
}
</style>
