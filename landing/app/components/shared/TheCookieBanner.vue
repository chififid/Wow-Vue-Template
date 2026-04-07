<script setup lang="ts">
const content = useContent<any>('cookie-banner')
const { isVisible, accept, reject } = useCookieConsent()
</script>

<template>
  <Transition name="slide-up">
    <div v-if="isVisible" class="cookie" role="alert">
      <div class="cookie__inner">
        <p class="cookie__text">
          {{ content.message }}
          <NuxtLink v-if="content.learnMore" :to="content.learnMore.href" class="cookie__link">
            {{ content.learnMore.text }}
          </NuxtLink>
        </p>
        <div class="cookie__actions">
          <BaseButton :text="content.necessaryOnly" variant="outline" size="sm" @click="reject" />
          <BaseButton :text="content.acceptAll" size="sm" @click="accept" />
        </div>
      </div>
    </div>
  </Transition>
</template>

<style lang="scss" scoped>
.cookie {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  z-index: 150;
  background: $color-white;
  border-top: 1px solid $color-border;
  box-shadow: 0 -4px 20px $color-shadow;

  &__inner {
    @include container;
    @include flex-between;
    gap: $spacing-lg;
    padding-block: $spacing-lg;

    @include below($bp-md) {
      flex-direction: column;
      text-align: center;
    }
  }

  &__text {
    font-size: $font-size-sm;
    color: $color-text-muted;
    max-width: 600px;
  }

  &__link {
    color: $color-primary;
    font-weight: 500;
    @include focus-visible;
  }

  &__actions {
    display: flex;
    gap: $spacing-sm;
    flex-shrink: 0;
  }
}

.slide-up-enter-active,
.slide-up-leave-active {
  transition: transform $transition-slow, opacity $transition-slow;
}

.slide-up-enter-from,
.slide-up-leave-to {
  transform: translateY(100%);
  opacity: 0;
}
</style>
