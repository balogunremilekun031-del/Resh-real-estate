<script setup>
import { RouterLink } from 'vue-router'
const listings = [
  {
    id: 1,
    image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=600&q=80',
    badge: 'FEATURED',
    agent: { name: 'Michael Bean', avatar: 'https://randomuser.me/api/portraits/women/44.jpg' },
    status: 'FOR BUY',
    statusColor: 'bg-indigo-600',
    title: 'Villa on Grand Avenue',
    price: '$30,000.00',
    description: 'Lorem ipsum dolor sit amet consectetur adipisicing sed.',
    beds: 3,
    baths: 2,
    sqft: 600,
  },
  {
    id: 2,
    image: 'https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?w=600&q=80',
    badge: 'FEATURED',
    agent: { name: 'Robert Niro', avatar: 'https://randomuser.me/api/portraits/men/32.jpg' },
    status: 'FOR RENT',
    statusColor: 'bg-green-500',
    title: 'Contemporary Apartment',
    price: '$45,000.00',
    description: 'Lorem ipsum dolor sit amet consectetur adipisicing sed.',
    beds: 3,
    baths: 2,
    sqft: 600,
  },
  {
    id: 3,
    image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=600&q=80',
    badge: 'FEATURED',
    agent: { name: 'Keira Mel', avatar: 'https://randomuser.me/api/portraits/women/68.jpg' },
    status: 'SOLD OUT',
    statusColor: 'bg-indigo-600',
    title: 'Luxury Villa With Pool',
    price: '$63,000.00',
    description: 'Lorem ipsum dolor sit amet consectetur adipisicing sed.',
    beds: 3,
    baths: 2,
    sqft: 600,
  },
]
</script>

<template>
  <section class="py-16 bg-green-50">
    <div class="max-w-7xl mx-auto px-4">

      <!-- Section Header -->
      <div class="text-center mb-12 reveal">
        <p class="text-green-500 text-sm font-bold tracking-widest uppercase mb-2">FEATURES</p>
        <h2 class="text-4xl font-bold text-gray-900 mb-4">Featured Property</h2>
        <p class="text-gray-500 max-w-xl mx-auto text-sm leading-relaxed">
          Lorem ipsum dolor sit amet consectetur adipisicing sed do eiusmod tempor incididunt
          labore dolore magna aliqua enim.
        </p>
      </div>

      <!-- Cards Grid -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6 stagger-children">
        <div
          v-for="listing in listings"
          :key="listing.id"
          class="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow"
        >
          <!-- Image -->
          <div class="relative">
            <img
              :src="listing.image"
              :alt="listing.title"
              class="w-full h-52 object-cover"
            />

            <!-- Featured badge -->
            <div class="absolute top-3 left-3 flex items-center gap-1 bg-orange-400 text-white text-xs font-bold px-3 py-1 rounded">
              <svg class="w-3 h-3" fill="currentColor" viewBox="0 0 24 24">
                <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>
              </svg>
              {{ listing.badge }}
            </div>

            <!-- Agent + Status pill — overlaps image bottom -->
            <div class="absolute -bottom-5 left-4 right-4 bg-white rounded-lg shadow-md px-4 py-2 flex items-center justify-between">
              <div class="flex items-center gap-2">
                <img
                  :src="listing.agent.avatar"
                  :alt="listing.agent.name"
                  class="w-9 h-9 rounded-full object-cover"
                />
                <span class="text-sm font-semibold text-gray-800">{{ listing.agent.name }}</span>
              </div>
              <span
                class="text-xs font-bold text-white px-3 py-1 rounded"
                :class="listing.statusColor"
              >
                {{ listing.status }}
              </span>
            </div>
          </div>

          <!-- Card Body -->
          <div class="pt-10 px-5 pb-5">
            <!-- Title -->
            <h3 class="text-lg font-bold text-gray-900 mb-1">{{ listing.title }}</h3>

            <!-- Price + actions -->
            <div class="flex items-center justify-between mb-3">
              <div>
                <p class="text-xs text-gray-400">Start From</p>
                <p class="text-green-500 font-bold text-base">{{ listing.price }}</p>
              </div>
              <div class="flex items-center gap-3">
                <!-- Share -->
                <button class="text-gray-400 hover:text-green-500 transition-colors">
                  <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
                  </svg>
                </button>
                <!-- Wishlist -->
                <button class="text-gray-400 hover:text-red-400 transition-colors">
                  <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                </button>
              </div>
            </div>

            <!-- Description -->
            <p class="text-gray-400 text-sm mb-4 leading-relaxed">{{ listing.description }}</p>

            <!-- Divider -->
            <div class="border-t border-gray-100 mb-4"></div>

            <!-- Stats -->
            <div class="flex items-center gap-4 text-xs text-gray-500 mb-5">
              <span class="flex items-center gap-1">
                <!-- Bed icon -->
                <svg class="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M3 12V7a1 1 0 011-1h16a1 1 0 011 1v5M3 12h18M3 12v5m18-5v5M3 17h18" />
                </svg>
                {{ listing.beds }} Beds
              </span>
              <span class="text-gray-200">|</span>
              <span class="flex items-center gap-1">
                <!-- Bath icon -->
                <svg class="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M4 12h16M4 12V7a3 3 0 016 0v5M4 12v5a2 2 0 002 2h12a2 2 0 002-2v-5" />
                </svg>
                {{ listing.baths }} Baths
              </span>
              <span class="text-gray-200">|</span>
              <span class="flex items-center gap-1">
                <!-- Grid/area icon -->
                <svg class="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24">
                  <rect x="3" y="3" width="7" height="7" rx="0.5"/>
                  <rect x="14" y="3" width="7" height="7" rx="0.5"/>
                  <rect x="3" y="14" width="7" height="7" rx="0.5"/>
                  <rect x="14" y="14" width="7" height="7" rx="0.5"/>
                </svg>
                {{ listing.sqft }} Sq Ft
              </span>
            </div>

            <!-- See Details -->
            <button class="w-40 border border-gray-200 text-gray-600 text-sm font-medium py-2.5 rounded-lg hover:border-green-500 hover:text-green-500 transition-colors">
              See Details
            </button>
          </div>
        </div>
      </div>

      <!-- View All Listing Button -->
      <div class="flex justify-center mt-10">
        <RouterLink
          to="/property-list"
          class="bg-green-500 hover:bg-green-600 text-white font-bold px-16 py-4 rounded-xl text-base transition-colors"
        >
          View All Listing
        </RouterLink>
      </div>

    </div>
  </section>
</template>
