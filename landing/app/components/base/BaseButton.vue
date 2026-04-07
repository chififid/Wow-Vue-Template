<script setup lang="ts">
interface Props {
  text?: string
  href?: string
  type?: 'button' | 'submit'
  size?: 'sm' | 'md' | 'lg'
  variant?: 'primary' | 'secondary' | 'outline'
  fullWidth?: boolean
  loading?: boolean
  disabled?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  type: 'button',
  size: 'md',
  variant: 'primary',
  fullWidth: false,
  loading: false,
  disabled: false,
})

const isLink = computed(() => !!props.href)
const tag = computed(() => isLink.value ? resolveComponent('NuxtLink') : 'button')
</script>

<template>
  <component
    :is="tag"
    :to="isLink ? href : undefined"
    :type="!isLink ? type : undefined"
    :disabled="disabled || loading"
    class="btn"
    :class="[
      `btn--${size}`,
      `btn--${variant}`,
      { 'btn--full': fullWidth, 'btn--loading': loading },
    ]"
  >
    <span v-if="loading" class="btn__spinner" />
    <slot>{{ text }}</slot>
  </component>
</template>

<style lang="scss" scoped>
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: $spacing-sm;
  font-family: $font-family-base;
  font-weight: 600;
  border: none;
  border-radius: $radius-md;
  cursor: pointer;
  text-decoration: none;
  white-space: nowrap;
  @include button-hover;
  @include focus-visible;

  &--sm {
    height: $button-height-sm;
    padding-inline: $spacing-lg;
    font-size: $font-size-sm;
  }

  &--md {
    height: $button-height;
    padding-inline: $spacing-xl;
    font-size: $font-size-base;
  }

  &--lg {
    height: $button-height-lg;
    padding-inline: $spacing-2xl;
    font-size: $font-size-md;
  }

  &--primary {
    background: $color-primary;
    color: $color-white;
  }

  &--secondary {
    background: $color-accent;
    color: $color-white;
  }

  &--outline {
    background: transparent;
    color: $color-primary;
    border: 2px solid $color-primary;
  }

  &--full {
    width: 100%;
  }

  &--loading {
    pointer-events: none;
    opacity: 0.7;
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
    pointer-events: none;
  }

  &__spinner {
    width: 1em;
    height: 1em;
    border: 2px solid currentColor;
    border-right-color: transparent;
    border-radius: 50%;
    animation: spin 0.6s linear infinite;
  }
}
</style>
