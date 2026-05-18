<script setup>
import { ref, computed } from 'vue'

const agents = [
  {
    id: 1,
    name: 'Robert Niro',
    role: 'Senior Agent',
    image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&q=80',
  },
  {
    id: 2,
    name: 'Sarah Mitchell',
    role: 'Lead Agent',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&q=80',
  },
  {
    id: 3,
    name: 'Merrie Lewis',
    role: 'Senior Agent',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80',
  },
  {
    id: 4,
    name: 'Keira Mel',
    role: 'Property Consultant',
    image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&q=80',
  },
  {
    id: 5,
    name: 'Michael Bean',
    role: 'Real Estate Agent',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&q=80',
  },
]

const current = ref(1)
const animating = ref(false)
const direction = ref('next')

function go(dir) {
  if (animating.value) return
  direction.value = dir
  animating.value = true
  setTimeout(() => {
    current.value =
      dir === 'next'
        ? (current.value + 1) % agents.length
        : (current.value - 1 + agents.length) % agents.length
    animating.value = false
  }, 350)
}

const visible = computed(() => {
  const prev = (current.value - 1 + agents.length) % agents.length
  const next = (current.value + 1) % agents.length
  return [agents[prev], agents[current.value], agents[next]]
})
</script>

<template>
  <section class="relative py-20 bg-green-50 overflow-hidden">
    <div
      class="absolute inset-0 opacity-10 pointer-events-none"
      style="background-image: repeating-radial-gradient(circle at 50% 50%, transparent 0, transparent 40px, rgba(0,0,0,.03) 40px, rgba(0,0,0,.03) 41px);"
    ></div>

    <div class="max-w-6xl mx-auto px-4">

      <!-- Section Header -->
      <div class="text-center mb-12 reveal">
        <p class="text-green-500 text-sm font-bold tracking-widest uppercase mb-2">OUR AGENTS</p>
        <h2 class="text-4xl font-bold text-gray-900">Meet Our Excellent Agents</h2>
      </div>

      <!-- Carousel area -->
      <div class="relative">

        <!-- Cards row -->
        <div
          class="grid grid-cols-1 md:grid-cols-3 gap-5 items-start pb-16 md:pb-24"
          :style="{
            transform: animating
              ? direction === 'next' ? 'translateX(30px)' : 'translateX(-30px)'
              : 'translateX(0)',
            opacity: animating ? 0 : 1,
            transition: 'transform 0.35s ease, opacity 0.35s ease',
          }"
        >
          <div
            v-for="(agent, idx) in visible"
            :key="agent.id"
            :class="['group relative cursor-pointer', idx !== 1 ? 'hidden md:block' : '']"
          >
            <!-- Image -->
            <div class="rounded-2xl overflow-hidden" style="height: 320px;">
              <img
                :src="agent.image"
                :alt="agent.name"
                class="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
              />
            </div>

            <!-- Overlay info card — slides up on hover -->
            <div
              class="absolute left-4 right-4 z-20 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-400 ease-out"
              style="top: calc(100% - 2.5rem);"
            >
              <div class="bg-white rounded-2xl shadow-xl px-6 py-5 text-center">
                <p class="font-bold text-gray-900 text-base mb-1">{{ agent.name }}</p>
                <p class="text-gray-400 text-sm mb-4">{{ agent.role }}</p>
                <div class="flex items-center justify-center gap-3">
                  <a href="#" class="w-8 h-8 flex items-center justify-center rounded border border-gray-200 text-gray-400 hover:text-blue-600 hover:border-blue-400 transition-colors">
                    <svg class="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M22 12c0-5.522-4.477-10-10-10S2 6.478 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987H7.898V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z"/>
                    </svg>
                  </a>
                  <a href="#" class="w-8 h-8 flex items-center justify-center rounded border border-gray-200 text-gray-400 hover:text-sky-500 hover:border-sky-400 transition-colors">
                    <svg class="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84"/>
                    </svg>
                  </a>
                  <a href="#" class="w-8 h-8 flex items-center justify-center rounded border border-gray-200 text-gray-400 hover:text-red-500 hover:border-red-400 transition-colors">
                    <svg class="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12.545 10.239v3.821h5.445c-.712 2.315-2.647 3.972-5.445 3.972a6.033 6.033 0 110-12.064c1.498 0 2.866.549 3.921 1.453l2.814-2.814A9.969 9.969 0 0012.545 2C7.021 2 2.543 6.477 2.543 12s4.478 10 10.002 10c8.396 0 10.249-7.85 9.426-11.748l-9.426-.013z"/>
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Bottom arrows -->
        <div class="absolute bottom-0 left-0 right-0 flex items-center justify-between px-1">
          <button
            @click="go('prev')"
            class="w-10 h-10 bg-white border border-gray-200 rounded flex items-center justify-center text-gray-400 hover:text-green-500 hover:border-green-400 transition-colors shadow-sm"
          >
            <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M15 19l-7-7 7-7"/>
            </svg>
          </button>
          <button
            @click="go('next')"
            class="w-10 h-10 bg-white border border-gray-200 rounded flex items-center justify-center text-gray-400 hover:text-green-500 hover:border-green-400 transition-colors shadow-sm"
          >
            <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7"/>
            </svg>
          </button>
        </div>

      </div>
    </div>
  </section>

  <!-- ── Rent / Buy Banner ── -->
  <section class="relative bg-gray-900 overflow-hidden" style="min-height: 160px;">
    <div class="absolute inset-0 pointer-events-none opacity-25 flex items-end">
      <svg viewBox="0 0 1440 200" xmlns="http://www.w3.org/2000/svg" class="w-full" preserveAspectRatio="xMidYMax slice" fill="none" stroke="white" stroke-width="1">
        <ellipse cx="150" cy="25" rx="55" ry="16"/><ellipse cx="190" cy="18" rx="35" ry="12"/>
        <ellipse cx="500" cy="20" rx="60" ry="18"/><ellipse cx="545" cy="13" rx="38" ry="12"/>
        <ellipse cx="900" cy="22" rx="58" ry="17"/><ellipse cx="942" cy="15" rx="36" ry="11"/>
        <ellipse cx="1280" cy="24" rx="52" ry="16"/><ellipse cx="1318" cy="17" rx="33" ry="11"/>
        <rect x="0" y="100" width="40" height="100"/><line x1="0" y1="115" x2="40" y2="115"/><line x1="0" y1="130" x2="40" y2="130"/><line x1="13" y1="100" x2="13" y2="200"/><line x1="27" y1="100" x2="27" y2="200"/>
        <rect x="48" y="70" width="50" height="130"/><line x1="48" y1="85" x2="98" y2="85"/><line x1="65" y1="70" x2="65" y2="200"/><line x1="82" y1="70" x2="82" y2="200"/>
        <rect x="106" y="50" width="38" height="150"/><line x1="106" y1="65" x2="144" y2="65"/><line x1="119" y1="50" x2="119" y2="200"/><line x1="132" y1="50" x2="132" y2="200"/>
        <rect x="550" y="60" width="55" height="140"/><line x1="568" y1="60" x2="568" y2="200"/><line x1="587" y1="60" x2="587" y2="200"/>
        <rect x="613" y="40" width="65" height="160"/><line x1="635" y1="40" x2="635" y2="200"/><line x1="656" y1="40" x2="656" y2="200"/>
        <rect x="1100" y="55" width="60" height="145"/><line x1="1120" y1="55" x2="1120" y2="200"/><line x1="1140" y1="55" x2="1140" y2="200"/>
        <rect x="1168" y="80" width="48" height="120"/><line x1="1184" y1="80" x2="1184" y2="200"/><line x1="1200" y1="80" x2="1200" y2="200"/>
        <rect x="1287" y="70" width="70" height="130"/><line x1="1310" y1="70" x2="1310" y2="200"/><line x1="1333" y1="70" x2="1333" y2="200"/>
        <rect x="1365" y="90" width="75" height="110"/><line x1="1390" y1="90" x2="1390" y2="200"/><line x1="1415" y1="90" x2="1415" y2="200"/>
      </svg>
    </div>
    <div class="relative max-w-6xl mx-auto px-4 md:px-10 py-16 flex flex-col md:flex-row items-center justify-between gap-10">
      <h2 class="text-white text-3xl md:text-4xl font-bold leading-tight max-w-lg">
        Looking to Buy a New Property or<br/>Sell an Existing One?
      </h2>
      <div class="flex items-center gap-4 flex-shrink-0 flex-wrap">
        <button class="border-2 border-white text-white font-semibold px-8 py-3 rounded-md text-base hover:bg-white hover:text-gray-900 transition-colors whitespace-nowrap">
          Rent Properties
        </button>
        <button class="bg-green-500 hover:bg-green-600 text-white font-semibold px-8 py-3 rounded-md text-base transition-colors whitespace-nowrap">
          Buy Properties
        </button>
      </div>
    </div>
  </section>
</template>
