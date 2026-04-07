<script setup lang="ts">
const content = useContent<any>('contact')
const { locale } = useLocale()
const { trackFormSubmit } = useAnalytics()
const { getUtmData } = useUtmTracking()

const name = ref('')
const email = ref('')
const phone = ref('')
const isSubmitting = ref(false)
const isSuccess = ref(false)
const errorMessage = ref('')
const turnstileToken = ref('')

async function handleSubmit() {
  if (!name.value.trim() || !email.value.trim()) return

  isSubmitting.value = true
  errorMessage.value = ''

  try {
    await $fetch('/api/contact', {
      method: 'POST',
      body: {
        name: name.value.trim(),
        email: email.value.trim(),
        phone: phone.value.trim(),
        token: turnstileToken.value,
        utm: getUtmData(),
        locale: locale.value,
      },
    })

    isSuccess.value = true
    trackFormSubmit('contact', 'complete')
    name.value = ''
    email.value = ''
    phone.value = ''
  } catch (err: any) {
    errorMessage.value = err?.data?.statusMessage || content.value.formError
  } finally {
    isSubmitting.value = false
  }
}
</script>

<template>
  <form
    v-if="!isSuccess"
    class="form"
    novalidate
    @submit.prevent="handleSubmit"
  >
    <BaseInput
      v-model="name"
      :label="content.form?.name?.label"
      :placeholder="content.form?.name?.placeholder"
      type="text"
      required
      autocomplete="name"
    />

    <BaseInput
      v-model="email"
      :label="content.form?.email?.label"
      :placeholder="content.form?.email?.placeholder"
      type="email"
      required
      autocomplete="email"
    />

    <BaseInput
      v-model="phone"
      :label="content.form?.phone?.label"
      :placeholder="content.form?.phone?.placeholder"
      type="tel"
      autocomplete="tel"
    />

    <NuxtTurnstile v-model="turnstileToken" />

    <p v-if="errorMessage" class="form__error" role="alert">{{ errorMessage }}</p>

    <BaseButton
      type="submit"
      :text="content.button?.text"
      :loading="isSubmitting"
      :disabled="isSubmitting"
      size="lg"
      full-width
    />

    <p class="form__consent">
      {{ content.consent?.text }}
      <NuxtLink to="/privacy-policy" class="form__consent-link">
        {{ content.consent?.link }}
      </NuxtLink>
    </p>
  </form>

  <div v-else class="form__success" role="status">
    <p>{{ content.formSuccess }}</p>
  </div>
</template>

<style lang="scss" scoped>
.form {
  display: flex;
  flex-direction: column;
  gap: $spacing-md;
  text-align: left;

  &__error {
    color: $color-danger;
    font-size: $font-size-sm;
  }

  &__consent {
    font-size: $font-size-xs;
    color: $color-text-light;
    text-align: center;
  }

  &__consent-link {
    color: $color-primary;
    @include focus-visible;
  }

  &__success {
    @include card;
    padding: $spacing-2xl;
    text-align: center;
    color: $color-accent-dark;
    font-weight: 600;
  }
}
</style>
