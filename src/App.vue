<script setup>
import { RouterView } from 'vue-router'
import Navbar from './components/layout/Navbar.vue'
import Footer from './components/layout/Footer.vue'
import { useScrollAnimation } from './composables/useScrollAnimation.js'

useScrollAnimation()
</script>

<template>
  <Navbar />
  <RouterView />
  <Footer />
</template>
