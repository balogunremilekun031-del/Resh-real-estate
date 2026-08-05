<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { RouterView, useRouter } from 'vue-router'
import Navbar from './components/layout/Navbar.vue'
import Footer from './components/layout/Footer.vue'
import Preloader from './components/layout/Preloader.vue'
import { useScrollAnimation } from './composables/useScrollAnimation.js'

useScrollAnimation()

const loading = ref(true)
const preloaderDuration = ref(3000)
const router = useRouter()
let loadTimer = null

function triggerPreloader(ms = 3000) {
  if (loadTimer) clearTimeout(loadTimer)
  preloaderDuration.value = ms
  loading.value = true
  loadTimer = setTimeout(() => {
    loading.value = false
  }, ms)
}

// Global navigation guard: trigger 3-second preloader on route changes
const removeGuard = router.beforeEach((to, from, next) => {
  if (from.path && to.path !== from.path) {
    triggerPreloader(3000)
  }
  next()
})

onMounted(() => {
  // Initial preloader on app startup (3 seconds)
  triggerPreloader(3000)
})

onUnmounted(() => {
  if (removeGuard) removeGuard()
  if (loadTimer) clearTimeout(loadTimer)
})
</script>

<template>
  <Preloader :visible="loading" :duration="preloaderDuration" />
  <Navbar />
  <RouterView />
  <Footer />
</template>
