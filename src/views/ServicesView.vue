<script setup>
import { ref, onMounted } from 'vue'
import { RouterLink } from 'vue-router'
import OurAgents from '../components/home/OurAgents.vue'

const testimonials = [
  {
    id: 1,
    text: '"Our goal each day is to ensure that our residents needs are not only met but exceeded. To make that happen we are committed to providing an environment."',
    name: 'Robert Niro',
    role: 'Founder CEO',
    avatar: 'https://randomuser.me/api/portraits/men/45.jpg',
  },
  {
    id: 2,
    text: '"Our goal each day is to ensure that our residents needs are not only met but exceeded. To make that happen we are committed to providing an environment."',
    name: 'Sarah Mitchell',
    role: 'Lead Agent',
    avatar: 'https://randomuser.me/api/portraits/women/44.jpg',
  },
]

const currentTesti = ref(0)
const testiAnimating = ref(false)
const testiDirection = ref('next')

function goTesti(dir) {
  if (testiAnimating.value) return
  testiDirection.value = dir
  testiAnimating.value = true
  setTimeout(() => {
    currentTesti.value = dir === 'next'
      ? (currentTesti.value + 1) % testimonials.length
      : (currentTesti.value - 1 + testimonials.length) % testimonials.length
    testiAnimating.value = false
  }, 350)
}

const services = [
  {
    label: 'Business Services',
    color: 'text-orange-400',
    bg: 'bg-orange-50',
    icon: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" stroke="currentColor" stroke-width="1.3" viewBox="0 0 48 48" class="w-10 h-10"><rect x="6" y="18" width="36" height="26" rx="2"/><path stroke-linecap="round" d="M6 18L24 6l18 12"/><rect x="18" y="28" width="12" height="16" rx="1"/></svg>`,
    desc: 'Lorem ipsum dolor sit amet consectetur adipisicing sed do eiusmod tempor.',
  },
  {
    label: 'Real Estate Services',
    color: 'text-green-500',
    bg: 'bg-green-50',
    icon: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" stroke="currentColor" stroke-width="1.3" viewBox="0 0 48 48" class="w-10 h-10"><path stroke-linecap="round" stroke-linejoin="round" d="M6 20L24 6l18 14v22H6V20z"/><rect x="18" y="28" width="12" height="14" rx="1"/></svg>`,
    desc: 'Lorem ipsum dolor sit amet consectetur adipisicing sed do eiusmod tempor.',
  },
  {
    label: 'Architecture Services',
    color: 'text-red-400',
    bg: 'bg-red-50',
    icon: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" stroke="currentColor" stroke-width="1.3" viewBox="0 0 48 48" class="w-10 h-10"><rect x="8" y="8" width="32" height="32" rx="2"/><line x1="8" y1="20" x2="40" y2="20"/><line x1="8" y1="32" x2="40" y2="32"/><line x1="20" y1="8" x2="20" y2="40"/><line x1="32" y1="8" x2="32" y2="40"/></svg>`,
    desc: 'Lorem ipsum dolor sit amet consectetur adipisicing sed do eiusmod tempor.',
  },
  {
    label: 'Trusted Agents',
    color: 'text-blue-400',
    bg: 'bg-blue-50',
    icon: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" stroke="currentColor" stroke-width="1.3" viewBox="0 0 48 48" class="w-10 h-10"><circle cx="24" cy="14" r="8"/><path stroke-linecap="round" d="M8 42c0-8.837 7.163-16 16-16s16 7.163 16 16"/><path stroke-linecap="round" d="M30 20l3 3 6-6"/></svg>`,
    desc: 'Lorem ipsum dolor sit amet consectetur adipisicing sed do eiusmod tempor.',
  },
  {
    label: 'Rent Properties',
    color: 'text-purple-400',
    bg: 'bg-purple-50',
    icon: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" stroke="currentColor" stroke-width="1.3" viewBox="0 0 48 48" class="w-10 h-10"><rect x="6" y="14" width="36" height="28" rx="2"/><path stroke-linecap="round" d="M16 14V10a8 8 0 0116 0v4"/><circle cx="24" cy="28" r="4"/></svg>`,
    desc: 'Lorem ipsum dolor sit amet consectetur adipisicing sed do eiusmod tempor.',
  },
  {
    label: 'Loan Properties',
    color: 'text-yellow-500',
    bg: 'bg-yellow-50',
    icon: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" stroke="currentColor" stroke-width="1.3" viewBox="0 0 48 48" class="w-10 h-10"><rect x="6" y="10" width="36" height="28" rx="2"/><line x1="6" y1="20" x2="42" y2="20"/><line x1="14" y1="30" x2="22" y2="30"/><line x1="14" y1="34" x2="18" y2="34"/></svg>`,
    desc: 'Lorem ipsum dolor sit amet consectetur adipisicing sed do eiusmod tempor.',
  },
]

// Animations
const heroRef    = ref(null)
const servRef    = ref(null)
const testiRef   = ref(null)
const partnerRef = ref(null)

onMounted(() => {
  const io = new IntersectionObserver(
    (entries) => entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('sv-visible'); io.unobserve(e.target) }
    }),
    { threshold: 0.1 }
  )
  ;[heroRef, servRef, testiRef, partnerRef].forEach(r => { if (r.value) io.observe(r.value) })
})
</script>

<template>
  <div>

    <!-- ── Hero Banner ── -->
    <div
      ref="heroRef"
      class="sv-hero relative h-40 md:h-56 bg-cover bg-center flex items-center justify-center"
      style="background-image: url('https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=1200&q=80');"
    >
      <div class="absolute inset-0 bg-black/55"></div>
      <div class="relative text-center text-white">
        <h1 class="text-3xl md:text-4xl font-bold mb-2">Our Services</h1>
        <p class="text-sm text-gray-300 flex items-center justify-center gap-1">
          <RouterLink to="/" class="hover:text-green-400 transition-colors">Home</RouterLink>
          <span>&rsaquo;</span>
          <span>Our Services</span>
        </p>
      </div>
    </div>

    <!-- ── Services Grid ── -->
    <section class="py-16 bg-white">
      <div class="max-w-7xl mx-auto px-4">
        <div ref="servRef" class="sv-grid grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          <div
            v-for="svc in services"
            :key="svc.label"
            class="border border-gray-100 rounded-xl p-8 shadow-sm hover:shadow-lg hover:-translate-y-1.5 transition-all duration-300 group"
          >
            <div :class="['w-14 h-14 rounded-full flex items-center justify-center mb-5', svc.bg]">
              <div :class="svc.color" v-html="svc.icon"></div>
            </div>
            <h3 class="font-bold text-gray-800 text-base mb-2 group-hover:text-green-500 transition-colors">{{ svc.label }}</h3>
            <p class="text-gray-400 text-sm leading-relaxed">{{ svc.desc }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- ── Testimonial Banner ── -->
    <section
      ref="testiRef"
      class="sv-testi relative py-20 bg-cover bg-center overflow-hidden"
      style="background-image: url('https://images.unsplash.com/photo-1560250097-0b93528c311a?w=1200&q=80');"
    >
      <div class="absolute inset-0 bg-black/60"></div>

      <!-- Prev arrow -->
      <button
        @click="goTesti('prev')"
        class="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/20 hover:bg-white/40 rounded flex items-center justify-center text-white transition-colors z-10"
      >
        <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" d="M15 19l-7-7 7-7"/>
        </svg>
      </button>

      <!-- Next arrow -->
      <button
        @click="goTesti('next')"
        class="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/20 hover:bg-white/40 rounded flex items-center justify-center text-white transition-colors z-10"
      >
        <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7"/>
        </svg>
      </button>

      <div class="relative max-w-2xl mx-auto px-12 text-center text-white">
        <!-- Orange quote icon -->
        <div class="w-10 h-10 bg-orange-400 rounded-full flex items-center justify-center mx-auto mb-6">
          <svg class="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
            <path d="M4.583 17.321C3.553 16.227 3 15 3 13.011c0-3.5 2.457-6.637 6.03-8.188l.893 1.378c-3.335 1.804-3.987 4.145-4.247 5.621.537-.278 1.24-.375 1.929-.311 1.804.167 3.226 1.648 3.226 3.489a3.5 3.5 0 01-3.5 3.5c-1.073 0-2.099-.49-2.748-1.179zm10 0C13.553 16.227 13 15 13 13.011c0-3.5 2.457-6.637 6.03-8.188l.893 1.378c-3.335 1.804-3.987 4.145-4.247 5.621.537-.278 1.24-.375 1.929-.311 1.804.167 3.226 1.648 3.226 3.489a3.5 3.5 0 01-3.5 3.5c-1.073 0-2.099-.49-2.748-1.179z"/>
          </svg>
        </div>

        <!-- Slide content -->
        <div
          :style="{
            transform: testiAnimating ? (testiDirection === 'next' ? 'translateX(40px)' : 'translateX(-40px)') : 'translateX(0)',
            opacity: testiAnimating ? 0 : 1,
            transition: 'transform 0.35s ease, opacity 0.35s ease',
          }"
        >
          <p class="text-base md:text-lg leading-relaxed mb-8 italic">
            {{ testimonials[currentTesti].text }}
          </p>
          <div class="flex items-center justify-center gap-3">
            <img
              :src="testimonials[currentTesti].avatar"
              :alt="testimonials[currentTesti].name"
              class="w-12 h-12 rounded-full object-cover border-2 border-green-400"
            />
            <div class="text-left">
              <p class="font-bold text-green-400 text-sm">{{ testimonials[currentTesti].name }}</p>
              <p class="text-gray-300 text-xs">{{ testimonials[currentTesti].role }}</p>
            </div>
          </div>
        </div>

        <!-- Dots -->
        <div class="flex justify-center gap-2 mt-8">
          <button
            v-for="(t, i) in testimonials"
            :key="t.id"
            @click="currentTesti = i"
            class="w-2.5 h-2.5 rounded-full transition-colors"
            :class="i === currentTesti ? 'bg-green-400' : 'bg-white/40'"
          />
        </div>
      </div>
    </section>

    <!-- ── Our Agents ── -->
    <OurAgents />

    <!-- ── Partners ── -->
    <section class="py-14 bg-green-50">
      <div class="max-w-7xl mx-auto px-4">
        <div ref="partnerRef" class="sv-partner flex flex-col md:flex-row items-center gap-10 md:gap-16">
          <div class="flex-shrink-0 max-w-xs">
            <p class="text-green-500 text-xs font-bold tracking-widest uppercase mb-2">OUR PARTNERS</p>
            <h2 class="text-2xl font-bold text-gray-900 leading-snug">
              We're going to Became Partners for the Long Run.
            </h2>
          </div>
          <div class="flex flex-wrap items-center gap-8 md:gap-12">
            <span class="text-xl font-bold text-gray-400 hover:text-gray-600 transition-colors cursor-pointer">business<span class="text-green-500">○</span> LLIED</span>
            <span class="text-xl font-bold text-gray-400 hover:text-gray-600 transition-colors cursor-pointer"><span class="text-red-400">Biz</span>Espresso</span>
            <span class="text-xl font-bold text-gray-400 hover:text-gray-600 transition-colors cursor-pointer">Bloomberg<br/><span class="font-normal text-sm">Business</span></span>
            <span class="text-xl font-bold text-gray-400 hover:text-gray-600 transition-colors cursor-pointer italic">monat</span>
            <span class="text-xl font-bold text-gray-400 hover:text-gray-600 transition-colors cursor-pointer">Pix<span class="text-green-500">codes</span></span>
          </div>
        </div>
      </div>
    </section>

  </div>
</template>

<style scoped>
/* Hero zoom in */
.sv-hero {
  animation: svHeroIn 0.9s cubic-bezier(0.4,0,0.2,1) both;
}
@keyframes svHeroIn {
  from { opacity: 0; transform: scale(1.04); }
  to   { opacity: 1; transform: scale(1); }
}

/* Services grid stagger from left */
.sv-grid > * {
  opacity: 0;
  transform: translateX(-50px);
  transition: opacity 0.7s cubic-bezier(0.4,0,0.2,1),
              transform 0.7s cubic-bezier(0.4,0,0.2,1);
  will-change: opacity, transform;
}
.sv-grid.sv-visible > *:nth-child(1) { transition-delay: 0.05s; opacity: 1; transform: translateX(0); }
.sv-grid.sv-visible > *:nth-child(2) { transition-delay: 0.15s; opacity: 1; transform: translateX(0); }
.sv-grid.sv-visible > *:nth-child(3) { transition-delay: 0.25s; opacity: 1; transform: translateX(0); }
.sv-grid.sv-visible > *:nth-child(4) { transition-delay: 0.35s; opacity: 1; transform: translateX(0); }
.sv-grid.sv-visible > *:nth-child(5) { transition-delay: 0.45s; opacity: 1; transform: translateX(0); }
.sv-grid.sv-visible > *:nth-child(6) { transition-delay: 0.55s; opacity: 1; transform: translateX(0); }

/* Testimonial banner fade in */
.sv-testi {
  opacity: 0;
  transition: opacity 0.9s ease;
}
.sv-testi.sv-visible { opacity: 1; }

/* Partners slide from left */
.sv-partner {
  opacity: 0;
  transform: translateX(-60px);
  transition: opacity 0.8s cubic-bezier(0.4,0,0.2,1),
              transform 0.8s cubic-bezier(0.4,0,0.2,1);
  will-change: opacity, transform;
}
.sv-partner.sv-visible { opacity: 1; transform: translateX(0); }
</style>
