<template>
  <section class="py-14 bg-white">
    <div class="max-w-5xl mx-auto px-4">
      <div ref="touchRef" class="cv-fade-up text-center mb-10">
        <p
          class="text-green-500 text-xs font-bold tracking-widest uppercase mb-2"
        >
          CONTACT US
        </p>
        <h2 class="text-3xl font-bold text-gray-900">Get In Touch</h2>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <!-- Email -->
        <ContactemailCard />
        <!-- Phone -->
        <ContactphoneCard />
        <!-- Office -->
        <ContactofficeCard />
      </div>
    </div>
  </section>
</template>

<script setup>
import ContactemailCard from "../ui/ContactemailCard.vue";
import ContactphoneCard from "../ui/ContactofficeCard.vue";
import ContactofficeCard from "../ui/ContactofficeCard.vue";
</script>

<style lang="scss" scoped></style>
