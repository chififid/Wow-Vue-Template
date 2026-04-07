<script setup lang="ts">
const content = useContent<any>('contact')
</script>

<template>
  <section id="contact" class="contact section" aria-labelledby="contact-title">
    <div class="contact__inner">
      <h2 id="contact-title">{{ content.title }}</h2>
      <p class="contact__description">{{ content.description }}</p>
      <FormsContactForm />
    </div>
  </section>
</template>

<style lang="scss" scoped>
.contact {
  &__inner {
    @include container;
    max-width: 600px;
    text-align: center;
  }

  &__description {
    color: $color-text-muted;
    margin-top: $spacing-md;
    margin-bottom: $spacing-2xl;
  }
}
</style>
