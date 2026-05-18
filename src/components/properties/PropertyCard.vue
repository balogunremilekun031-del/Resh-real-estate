<script setup>
import { ref } from 'vue'

const deals = [
  {
    id: 1,
    title: 'Villa on Grand Avenue',
    price: '$30,000.00',
    description: 'Lorem ipsum dolor sit amet consectetur adipisicing sed eiusm tempor incididunt labore.',
    beds: 3,
    baths: 2,
    sqft: 600,
    image: 'https://images.unsplash.com/photo-1560520653-9e0e4c89eb11?w=800&q=80',
  },
  {
    id: 2,
    title: 'Contemporary Apartment',
    price: '$45,000.00',
    description: 'Lorem ipsum dolor sit amet consectetur adipisicing sed eiusm tempor incididunt labore.',
    beds: 3,
    baths: 2,
    sqft: 600,
    image: 'https://images.unsplash.com/photo-1560520653-9e0e4c89eb11?w=800&q=80',
  },
  {
    id: 3,
    title: 'Luxury Villa With Pool',
    price: '$63,000.00',
    description: 'Lorem ipsum dolor sit amet consectetur adipisicing sed eiusm tempor incididunt labore.',
    beds: 3,
    baths: 2,
    sqft: 600,
    image: 'https://images.unsplash.com/photo-1560520653-9e0e4c89eb11?w=800&q=80',
  },
]

const current = ref(0)
const direction = ref('next') // 'next' | 'prev'
const animating = ref(false)

function go(dir) {
  if (animating.value) return
  direction.value = dir
  animating.value = true
  setTimeout(() => {
    if (dir === 'next') {
      current.value = (current.value + 1) % deals.length
    } else {
      current.value = (current.value - 1 + deals.length) % deals.length
    }
    animating.value = false
  }, 350)
}
</script>

<template>
  <section class="py-16 bg-white">
    <div class="max-w-7xl mx-auto px-4">

      <!-- Section Header -->
      <div class="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8 reveal">
        <div>
          <p class="text-green-500 text-sm font-bold tracking-widest uppercase mb-1">HOT PROPERTY</p>
          <h2 class="text-3xl font-bold text-gray-900">Our Best Deals</h2>
        </div>
        <!-- Prev / Next arrows -->
        <div class="flex items-center gap-3 mt-2">
          <button
            @click="go('prev')"
            class="w-12 h-12 flex items-center justify-center border border-gray-200 rounded-xl hover:border-green-500 hover:text-green-500 text-gray-400 transition-colors shadow-sm"
          >
            <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <button
            @click="go('next')"
            class="w-12 h-12 flex items-center justify-center border border-gray-200 rounded-xl hover:border-green-500 hover:text-green-500 text-gray-400 transition-colors shadow-sm"
          >
            <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>

      <!-- Slider wrapper — clips overflow -->
      <div class="overflow-hidden rounded-xl reveal">
        <div
          class="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch transition-all duration-350"
          :class="{
            'translate-x-4 opacity-0': animating && direction === 'next',
            '-translate-x-4 opacity-0': animating && direction === 'prev',
            'translate-x-0 opacity-100': !animating,
          }"
          style="transition: transform 0.35s ease, opacity 0.35s ease;"
        >
          <!-- Property Card -->
          <div class="border border-gray-100 rounded-xl p-6 shadow-sm">
            <!-- Badges row -->
            <div class="flex items-center justify-between mb-5">
              <span class="bg-orange-400 text-white text-xs font-bold px-3 py-1 rounded">FEATURED</span>
              <span class="bg-red-500 text-white w-9 h-9 flex items-center justify-center rounded">
                <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>
                </svg>
              </span>
            </div>

            <!-- Title -->
            <h3 class="text-xl font-bold text-gray-900 mb-3">{{ deals[current].title }}</h3>

            <!-- Price + actions -->
            <div class="flex items-center justify-between mb-3">
              <div>
                <p class="text-xs text-gray-400">Start From</p>
                <p class="text-green-500 font-bold text-lg">{{ deals[current].price }}</p>
              </div>
              <div class="flex items-center gap-3">
                <button class="text-gray-400 hover:text-green-500 transition-colors">
                  <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
                  </svg>
                </button>
                <button class="text-gray-400 hover:text-red-400 transition-colors">
                  <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                </button>
              </div>
            </div>

            <!-- Description -->
            <p class="text-gray-400 text-sm leading-relaxed mb-5">{{ deals[current].description }}</p>

            <!-- Divider -->
            <div class="border-t border-gray-100 mb-4"></div>

            <!-- Stats -->
            <div class="flex items-center gap-4 text-xs text-gray-500 mb-6">
              <span class="flex items-center gap-1">
                <svg class="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M3 12V7a1 1 0 011-1h16a1 1 0 011 1v5M3 12h18M3 12v5m18-5v5M3 17h18" />
                </svg>
                {{ deals[current].beds }} Beds
              </span>
              <span class="text-gray-200">|</span>
              <span class="flex items-center gap-1">
                <svg class="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M4 12h16M4 12V7a3 3 0 016 0v5M4 12v5a2 2 0 002 2h12a2 2 0 002-2v-5" />
                </svg>
                {{ deals[current].baths }} Baths
              </span>
              <span class="text-gray-200">|</span>
              <span class="flex items-center gap-1">
                <svg class="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24">
                  <rect x="3" y="3" width="7" height="7" rx="0.5"/>
                  <rect x="14" y="3" width="7" height="7" rx="0.5"/>
                  <rect x="3" y="14" width="7" height="7" rx="0.5"/>
                  <rect x="14" y="14" width="7" height="7" rx="0.5"/>
                </svg>
                {{ deals[current].sqft }} Sq Ft
              </span>
            </div>

            <!-- See Details button -->
            <button class="bg-green-500 hover:bg-green-600 text-white font-semibold px-8 py-2.5 rounded-lg text-sm transition-colors">
              See Details
            </button>
          </div>

          <!-- Right side image -->
          <div class="rounded-xl overflow-hidden">
            <img
              :src="deals[current].image"
              :alt="deals[current].title"
              class="w-full h-full object-cover min-h-[380px]"
            />
          </div>
        </div>
      </div>

    </div>
  </section>
</template>
