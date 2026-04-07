<script setup lang="ts">
const content = useContent<any>('faq')
const openIndex = ref<number | null>(null)

function toggle(index: number) {
  openIndex.value = openIndex.value === index ? null : index
}
</script>

<template>
  <section id="faq" class="faq section" aria-labelledby="faq-title">
    <div class="faq__inner">
      <h2 id="faq-title">{{ content.title }}</h2>

      <div class="faq__list">
        <div
          v-for="(item, i) in content.items"
          :key="i"
          class="faq__item"
          :class="{ 'faq__item--open': openIndex === i }"
        >
          <button
            class="faq__question"
            :aria-expanded="openIndex === i"
            @click="toggle(i)"
          >
            <span>{{ item.question }}</span>
            <span class="faq__icon">{{ openIndex === i ? '−' : '+' }}</span>
          </button>
          <Transition name="faq-expand">
            <div v-if="openIndex === i" class="faq__answer">
              <p>{{ item.answer }}</p>
            </div>
          </Transition>
        </div>
      </div>
    </div>
  </section>
</template>

<style lang="scss" scoped>
.faq {
  background: $color-bg-alt;

  &__inner {
    @include container;
    max-width: 800px;
    text-align: center;
  }

  &__list {
    margin-top: $spacing-2xl;
    text-align: left;
  }

  &__item {
    border-bottom: 1px solid $color-border;

    &:first-child {
      border-top: 1px solid $color-border;
    }
  }

  &__question {
    @include flex-between;
    width: 100%;
    padding: $spacing-lg 0;
    font-size: $font-size-base;
    font-weight: 600;
    text-align: left;
    gap: $spacing-md;
    @include focus-visible;
  }

  &__icon {
    font-size: $font-size-xl;
    color: $color-primary;
    flex-shrink: 0;
    transition: transform $transition-base;
  }

  &__answer {
    padding-bottom: $spacing-lg;

    p {
      font-size: $font-size-sm;
      color: $color-text-muted;
      line-height: $line-height-relaxed;
    }
  }
}

.faq-expand-enter-active,
.faq-expand-leave-active {
  transition: opacity $transition-base;
}

.faq-expand-enter-from,
.faq-expand-leave-to {
  opacity: 0;
}
</style>
