<script setup>
import { RouterLink } from "vue-router";

const categories = [
  {
    label: "Residential",
    count: 52,
    type: "residential",
    icon: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" stroke="currentColor" stroke-width="1.2" viewBox="0 0 64 64" class="w-14 h-14 text-gray-400">
      <path stroke-linecap="round" stroke-linejoin="round" d="M8 28L32 8l24 20v28H8V28z"/>
      <rect x="22" y="36" width="8" height="10" rx="1"/>
      <rect x="34" y="36" width="8" height="10" rx="1"/>
      <path stroke-linecap="round" d="M20 28h6v6h-6zM38 28h6v6h-6z"/>
      <path stroke-linecap="round" d="M26 8v-4h12v8"/>
    </svg>`,
  },
  {
    label: "Commercial",
    count: 20,
    type: "commercial",
    icon: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" stroke="currentColor" stroke-width="1.2" viewBox="0 0 64 64" class="w-14 h-14 text-gray-400">
      <rect x="10" y="10" width="20" height="46" rx="1"/>
      <rect x="34" y="22" width="20" height="34" rx="1"/>
      <line x1="16" y1="18" x2="24" y2="18"/>
      <line x1="16" y1="26" x2="24" y2="26"/>
      <line x1="16" y1="34" x2="24" y2="34"/>
      <line x1="16" y1="42" x2="24" y2="42"/>
      <line x1="40" y1="30" x2="48" y2="30"/>
      <line x1="40" y1="38" x2="48" y2="38"/>
      <line x1="40" y1="46" x2="48" y2="46"/>
      <rect x="18" y="46" width="8" height="10" rx="1"/>
      <rect x="40" y="46" width="8" height="10" rx="1"/>
    </svg>`,
  },
  {
    label: "Apartment",
    count: 35,
    type: "apartment",
    icon: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" stroke="currentColor" stroke-width="1.2" viewBox="0 0 64 64" class="w-14 h-14 text-gray-400">
      <rect x="14" y="6" width="36" height="52" rx="1"/>
      <line x1="22" y1="14" x2="30" y2="14"/>
      <line x1="34" y1="14" x2="42" y2="14"/>
      <line x1="22" y1="22" x2="30" y2="22"/>
      <line x1="34" y1="22" x2="42" y2="22"/>
      <line x1="22" y1="30" x2="30" y2="30"/>
      <line x1="34" y1="30" x2="42" y2="30"/>
      <line x1="22" y1="38" x2="30" y2="38"/>
      <line x1="34" y1="38" x2="42" y2="38"/>
      <rect x="26" y="46" width="12" height="12" rx="1"/>
    </svg>`,
  },
  {
    label: "Industrial",
    count: 10,
    type: "industrial",
    icon: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" stroke="currentColor" stroke-width="1.2" viewBox="0 0 64 64" class="w-14 h-14 text-gray-400">
      <rect x="6" y="28" width="52" height="28" rx="1"/>
      <path stroke-linecap="round" stroke-linejoin="round" d="M6 28L20 14v14"/>
      <path stroke-linecap="round" stroke-linejoin="round" d="M20 28L34 14v14"/>
      <path stroke-linecap="round" stroke-linejoin="round" d="M34 28L48 14v14"/>
      <rect x="14" y="36" width="8" height="8" rx="1"/>
      <rect x="28" y="36" width="8" height="8" rx="1"/>
      <rect x="42" y="36" width="8" height="8" rx="1"/>
      <rect x="26" y="46" width="12" height="10" rx="1"/>
    </svg>`,
  },
  {
    label: "Building Code",
    count: 27,
    type: "building-code",
    icon: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" stroke="currentColor" stroke-width="1.2" viewBox="0 0 64 64" class="w-14 h-14 text-gray-400">
      <rect x="10" y="20" width="44" height="38" rx="1"/>
      <path stroke-linecap="round" stroke-linejoin="round" d="M6 24L32 6l26 18"/>
      <rect x="20" y="36" width="10" height="10" rx="1"/>
      <rect x="34" y="36" width="10" height="10" rx="1"/>
      <rect x="20" y="48" width="10" height="10" rx="1"/>
      <rect x="34" y="48" width="10" height="10" rx="1"/>
      <path stroke-linecap="round" d="M28 6 v6 M36 6 v6"/>
    </svg>`,
  },
];
</script>

<template>
  <section class="py-16 bg-white">
    <div class="max-w-7xl mx-auto px-4">
      <!-- Cards Grid -->
      <div
        class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-5 mb-10 stagger-left"
      >
        <RouterLink
          v-for="cat in categories"
          :key="cat.label"
          :to="{ path: '/property-grid', query: { type: cat.type } }"
          class="group bg-white border border-gray-100 rounded-xl shadow-sm hover:shadow-md hover:border-green-300 transition-all cursor-pointer flex flex-col items-center justify-center py-8 px-4 text-center no-underline"
        >
          <!-- Icon -->
          <div
            class="mb-4 text-gray-400 group-hover:text-green-500 transition-colors"
            v-html="cat.icon"
          ></div>

          <!-- Label -->
          <p class="text-sm font-semibold text-gray-800 mb-3">
            {{ cat.label }}
          </p>

          <!-- Count badge -->
          <span
            class="inline-flex items-center justify-center w-9 h-9 rounded-full bg-gray-100 text-gray-500 text-xs font-semibold group-hover:bg-green-50 group-hover:text-green-600 transition-colors"
          >
            {{ cat.count }}
          </span>
        </RouterLink>
      </div>

      <!-- All Categories Button -->
      <div class="flex justify-center">
        <RouterLink
          to="/Categories"
          class="w-full md:w-auto bg-green-500 hover:bg-green-600 text-white font-semibold px-10 py-3 rounded-md transition-colors text-sm text-center"
        >
          All Categories
        </RouterLink>
      </div>
    </div>
  </section>
</template>
