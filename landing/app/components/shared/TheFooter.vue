<script setup lang="ts">
const content = useContent<any>('footer')
const { config, whatsAppLink, fullPhoneLink, currentYear } = useSiteConfig()
</script>

<template>
  <footer class="footer">
    <div class="footer__inner">
      <div class="footer__top">
        <div class="footer__brand">
          <span class="footer__logo">{{ config.name }}</span>
          <p class="footer__description">{{ content.company?.description }}</p>
        </div>

        <nav class="footer__nav" :aria-label="content.navigation?.ariaLabel">
          <h3 class="footer__title">{{ content.navigation?.title }}</h3>
          <ul class="footer__list">
            <li v-for="link in content.navigation?.links" :key="link.hash">
              <a :href="link.hash" class="footer__link">{{ link.label }}</a>
            </li>
          </ul>
        </nav>

        <div class="footer__contact">
          <h3 class="footer__title">{{ content.contact?.title }}</h3>
          <address class="footer__address">
            <p>{{ content.contact?.address?.text }}</p>
            <a :href="fullPhoneLink">{{ config.contact.phone }}</a>
            <a :href="whatsAppLink" target="_blank" rel="noopener">WhatsApp</a>
          </address>
        </div>
      </div>

      <div class="footer__bottom">
        <p class="footer__copyright">
          &copy; {{ currentYear }} {{ config.name }}. All rights reserved.
        </p>
        <div class="footer__policies">
          <NuxtLink
            v-for="policy in content.bottom?.policies"
            :key="policy.href"
            :to="policy.href"
            class="footer__policy"
          >
            {{ policy.label }}
          </NuxtLink>
        </div>
      </div>
    </div>
  </footer>
</template>

<style lang="scss" scoped>
.footer {
  background: $color-black;
  color: $color-white;
  padding: $spacing-3xl 0 $spacing-xl;

  &__inner {
    @include container;
  }

  &__top {
    @include grid(3, $spacing-2xl);
    padding-bottom: $spacing-2xl;
    border-bottom: 1px solid rgba($color-white, 0.1);

    @include below($bp-md) {
      @include grid(1, $spacing-2xl);
    }
  }

  &__logo {
    font-size: $font-size-lg;
    font-weight: 700;
  }

  &__description {
    font-size: $font-size-sm;
    color: rgba($color-white, 0.6);
    line-height: $line-height-relaxed;
    margin-top: $spacing-md;
  }

  &__title {
    font-size: $font-size-base;
    font-weight: 600;
    margin-bottom: $spacing-md;
  }

  &__list {
    display: flex;
    flex-direction: column;
    gap: $spacing-sm;
  }

  &__link {
    font-size: $font-size-sm;
    color: rgba($color-white, 0.6);
    @include focus-visible;
    &:hover { color: $color-white; }
  }

  &__address {
    font-style: normal;
    font-size: $font-size-sm;
    color: rgba($color-white, 0.6);

    a {
      display: block;
      margin-top: $spacing-sm;
      color: rgba($color-white, 0.8);
      @include focus-visible;
      &:hover { color: $color-white; }
    }
  }

  &__bottom {
    @include flex-between;
    padding-top: $spacing-xl;

    @include below($bp-sm) {
      flex-direction: column;
      gap: $spacing-md;
      text-align: center;
    }
  }

  &__copyright {
    font-size: $font-size-xs;
    color: rgba($color-white, 0.4);
  }

  &__policies {
    display: flex;
    gap: $spacing-md;
  }

  &__policy {
    font-size: $font-size-xs;
    color: rgba($color-white, 0.4);
    @include focus-visible;
    &:hover { color: rgba($color-white, 0.7); }
  }
}
</style>
