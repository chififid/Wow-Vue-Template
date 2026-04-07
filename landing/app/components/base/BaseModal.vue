<script setup lang="ts">
interface Props {
  open: boolean
}

defineProps<Props>()
const emit = defineEmits<{ close: [] }>()

function onOverlayClick(e: MouseEvent) {
  if (e.target === e.currentTarget) emit('close')
}

function onKeydown(e: KeyboardEvent) {
  if (e.key === 'Escape') emit('close')
}

onMounted(() => window.addEventListener('keydown', onKeydown))
onUnmounted(() => window.removeEventListener('keydown', onKeydown))
</script>

<template>
  <Teleport to="body">
    <Transition name="modal">
      <div v-if="open" class="modal" @click="onOverlayClick" role="dialog" aria-modal="true">
        <div class="modal__content">
          <button class="modal__close" @click="emit('close')" aria-label="Close">
            &times;
          </button>
          <slot />
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style lang="scss" scoped>
.modal {
  position: fixed;
  inset: 0;
  z-index: 200;
  @include flex-center;
  background: rgba($color-black, 0.5);
  padding: $spacing-md;

  &__content {
    position: relative;
    background: $color-white;
    border-radius: $radius-lg;
    padding: $spacing-2xl;
    max-width: 560px;
    width: 100%;
    max-height: 90vh;
    overflow-y: auto;
  }

  &__close {
    position: absolute;
    top: $spacing-md;
    right: $spacing-md;
    font-size: $font-size-2xl;
    line-height: 1;
    color: $color-text-light;
    @include focus-visible;

    &:hover {
      color: $color-text;
    }
  }
}

.modal-enter-active,
.modal-leave-active {
  transition: opacity $transition-slow;

  .modal__content {
    transition: transform $transition-slow;
  }
}

.modal-enter-from,
.modal-leave-to {
  opacity: 0;

  .modal__content {
    transform: translateY(20px);
  }
}
</style>
