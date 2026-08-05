<script setup>
import { ref } from "vue";
const activeTab = ref("buy");
const searchQuery = ref("");
const location = ref("");
const propertyType = ref("");

function handleSearch() {
  console.log("Search:", {
    searchQuery: searchQuery.value,
    location: location.value,
    propertyType: propertyType.value,
  });
}
</script>

<template>
  <div
    class="hero-bg relative min-h-[600px] bg-cover bg-center bg-no-repeat"
    style="background-image: url(&quot;/imagehome.png&quot;)"
  >
    <!-- Overlay -->
    <div class="absolute inset-0 bg-black/40"></div>

    <!-- Content -->
    <div class="relative max-w-7xl mx-auto px-4 pt-24 pb-32">
      <!-- Heading -->
      <div class="text-center text-white mb-12">
        <h1
          class="hero-title text-5xl md:text-6xl font-bold mb-4 leading-tight"
        >
          Create Lasting Wealth Through Re$h
        </h1>
        <p class="hero-subtitle text-lg md:text-xl text-gray-200">
          Amet consectetur adipisicing elit sed do eiusmod.
        </p>
      </div>

      <!-- Search Card Wrapper -->
      <div class="hero-card max-w-6xl mx-auto mt-8 px-3 md:px-0">
        <!-- BUY / RENT Tabs — sit on top of the card, centered -->
        <div class="flex justify-center gap-2">
          <button
            @click="activeTab = 'buy'"
            class="px-10 md:px-12 py-3.5 text-sm font-bold tracking-wide transition-colors rounded-tl-2xl rounded-tr-2xl"
            :class="
              activeTab === 'buy'
                ? 'bg-green-500 text-white'
                : 'bg-white text-gray-700 hover:bg-gray-50'
            "
          >
            BUY
          </button>
          <button
            @click="activeTab = 'rent'"
            class="px-10 md:px-12 py-3.5 text-sm font-bold tracking-wide transition-colors rounded-tl-2xl rounded-tr-2xl"
            :class="
              activeTab === 'rent'
                ? 'bg-green-500 text-white'
                : 'bg-white text-gray-700 hover:bg-gray-50'
            "
          >
            RENT
          </button>
        </div>

        <!-- White Card -->
        <div
          class="bg-white shadow-2xl flex flex-col md:flex-row items-stretch rounded-b-3xl rounded-tr-3xl overflow-hidden"
        >
          <!-- Fields area -->
          <div
            class="flex-1 grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-gray-200"
          >
            <!-- Search Property -->
            <div class="px-6 md:px-10 py-6 md:py-9">
              <label class="block text-sm font-bold text-gray-800 mb-4">
                Search Property
              </label>
              <div class="relative">
                <svg
                  class="absolute left-0 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                  />
                </svg>
                <input
                  v-model="searchQuery"
                  type="text"
                  placeholder="Search by Property, Location or L"
                  class="w-full pl-6 pr-2 py-2 text-sm text-gray-500 border-b border-gray-300 focus:outline-none focus:border-green-500 bg-transparent placeholder-gray-400"
                />
              </div>
            </div>

            <!-- Location -->
            <div class="px-6 md:px-10 py-6 md:py-9">
              <label class="block text-sm font-bold text-gray-800 mb-4">
                Location
              </label>
              <div class="relative">
                <svg
                  class="absolute left-0 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  viewBox="0 0 24 24"
                >
                  <circle cx="12" cy="12" r="10" />
                  <circle cx="12" cy="12" r="3" />
                  <line x1="12" y1="2" x2="12" y2="5" />
                  <line x1="12" y1="19" x2="12" y2="22" />
                  <line x1="2" y1="12" x2="5" y2="12" />
                  <line x1="19" y1="12" x2="22" y2="12" />
                </svg>
                <select
                  v-model="location"
                  size="1"
                  class="w-full pl-6 pr-6 py-2 text-sm text-gray-400 border-b border-gray-300 appearance-none focus:outline-none focus:border-green-500 bg-white"
                >
                  <option value="">INPUT LOCATION</option>
                  <option value="new-york">New York</option>
                  <option value="los-angeles">Los Angeles</option>
                  <option value="chicago">Chicago</option>
                  <option value="houston">Houston</option>
                </select>
                <svg
                  class="absolute right-0 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </div>
            </div>

            <!-- Property Type -->
            <div class="px-6 md:px-10 py-6 md:py-9">
              <label class="block text-sm font-bold text-gray-800 mb-4">
                Property Type
              </label>
              <div class="relative">
                <select
                  v-model="propertyType"
                  size="1"
                  class="w-full pr-6 py-2 text-sm text-gray-400 border-b border-gray-300 appearance-none focus:outline-none focus:border-green-500 bg-white"
                >
                  <option value="">ALL TYPE</option>
                  <option value="house">House</option>
                  <option value="apartment">Apartment</option>
                  <option value="condo">Condo</option>
                  <option value="villa">Villa</option>
                </select>
                <svg
                  class="absolute right-0 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </div>
            </div>
          </div>

          <!-- Search Button — full width on mobile, side column on md+ -->
          <button
            @click="handleSearch"
            class="bg-green-500 hover:bg-green-600 text-white font-semibold px-8 py-4 md:py-0 flex items-center justify-center gap-2 md:flex-col md:gap-1 transition-colors md:min-w-[120px]"
          >
            <svg
              class="w-5 h-5"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
            <span class="text-sm">Search</span>
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
/* ── Background: slow Ken Burns zoom ── */
.hero-bg {
  animation: heroBgZoom 2s cubic-bezier(0.4, 0, 0.2, 1) forwards;
  background-size: cover !important;
}
@keyframes heroBgZoom {
  from {
    transform: scale(1.1);
  }
  to {
    transform: scale(1);
  }
}

/* ── Heading: fade up + blur clear ── */
.hero-title {
  animation: heroFadeUp 1s cubic-bezier(0.4, 0, 0.2, 1) 0.2s both;
}
@keyframes heroFadeUp {
  from {
    opacity: 0;
    transform: translateY(40px);
    filter: blur(4px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
    filter: blur(0);
  }
}

/* ── Subtitle: fade up, slightly delayed ── */
.hero-subtitle {
  animation: heroFadeUp 0.9s cubic-bezier(0.4, 0, 0.2, 1) 0.5s both;
}

/* ── Search card: rise up from below ── */
.hero-card {
  animation: heroCardRise 0.9s cubic-bezier(0.4, 0, 0.2, 1) 0.75s both;
}
@keyframes heroCardRise {
  from {
    opacity: 0;
    transform: translateY(60px) scale(0.97);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}
</style>
