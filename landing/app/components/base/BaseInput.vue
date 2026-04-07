<script setup lang="ts">
interface Props {
  modelValue: string
  label?: string
  placeholder?: string
  type?: 'text' | 'email' | 'tel' | 'number'
  required?: boolean
  autocomplete?: string
  error?: string
}

withDefaults(defineProps<Props>(), {
  type: 'text',
  required: false,
})

const emit = defineEmits<{
  'update:modelValue': [value: string]
}>()

const id = useId()
</script>

<template>
  <div class="input" :class="{ 'input--error': error }">
    <label v-if="label" :for="id" class="input__label">
      {{ label }}
      <span v-if="required" class="input__required">*</span>
    </label>
    <input
      :id="id"
      :value="modelValue"
      :type="type"
      :placeholder="placeholder"
      :required="required"
      :autocomplete="autocomplete"
      class="input__field"
      @input="emit('update:modelValue', ($event.target as HTMLInputElement).value)"
    />
    <p v-if="error" class="input__error" role="alert">{{ error }}</p>
  </div>
</template>

<style lang="scss" scoped>
.input {
  display: flex;
  flex-direction: column;
  gap: $spacing-xs;

  &__label {
    font-size: $font-size-sm;
    font-weight: 500;
    color: $color-text;
  }

  &__required {
    color: $color-danger;
  }

  &__field {
    height: $button-height;
    padding-inline: $spacing-md;
    background: $color-white;
    border: 1px solid $color-border-dark;
    border-radius: $radius-md;
    font-size: $font-size-base;
    transition: border-color $transition-base, box-shadow $transition-base;
    @include focus-visible;

    &::placeholder {
      color: $color-text-light;
    }

    &:focus {
      border-color: $color-primary;
      box-shadow: 0 0 0 3px $color-primary-light;
      outline: none;
    }
  }

  &--error &__field {
    border-color: $color-danger;

    &:focus {
      box-shadow: 0 0 0 3px $color-danger-light;
    }
  }

  &__error {
    font-size: $font-size-xs;
    color: $color-danger;
  }
}
</style>
