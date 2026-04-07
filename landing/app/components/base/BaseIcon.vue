<script setup lang="ts">
interface Props {
  name: string
  size?: number | string
}

const props = withDefaults(defineProps<Props>(), {
  size: 24,
})

const sizeValue = computed(() =>
  typeof props.size === 'number' ? `${props.size}px` : props.size
)
</script>

<template>
  <svg
    class="icon"
    :width="sizeValue"
    :height="sizeValue"
    aria-hidden="true"
    focusable="false"
  >
    <use :href="`/icons/sprite.svg#${name}`" />
  </svg>
</template>

<style lang="scss" scoped>
.icon {
  display: inline-block;
  vertical-align: middle;
  fill: currentColor;
  flex-shrink: 0;
}
</style>
