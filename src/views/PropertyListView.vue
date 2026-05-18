<script setup>
import { ref, computed, onMounted } from 'vue'
import { RouterLink } from 'vue-router'

const newsletter = ref('')
const sortBy = ref('newest')
const currentPage = ref(1)
const perPage = 5

const filters = ref({ type: '', location: '', status: '' })
const priceRange = ref(100000)
const selectedAmenities = ref([])

const propertyTypes = ['All Type', 'House', 'Apartment', 'Villa', 'Condo', 'Commercial']
const locations = ['All Location', 'New York', 'Los Angeles', 'Chicago', 'Houston']
const statusOptions = ['All Type', 'For Sale', 'For Rent', 'Sold Out']
const amenities = ['Air Conditioning', 'Swimming Pool', 'Gym', 'Parking', 'Garden', 'Security', 'Elevator', 'Balcony', 'Fireplace', 'Laundry']

const allProperties = [
  { id: 1, image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=600&q=80', badge: 'FEATURED', status: 'FOR BUY', statusColor: 'bg-indigo-600', agent: { name: 'Michael Bean', avatar: 'https://randomuser.me/api/portraits/women/44.jpg' }, title: 'Villa on Grand Avenue', price: '$30,000.00', desc: 'Lorem ipsum dolor sit amet consectetur adipisicing sed do eiusmod tempor incididunt ut labore et dolore magna aliqua enim.', beds: 3, baths: 2, sqft: 600 },
  { id: 2, image: 'https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?w=600&q=80', badge: 'FEATURED', status: 'FOR RENT', statusColor: 'bg-green-500', agent: { name: 'Michael Bean', avatar: 'https://randomuser.me/api/portraits/women/44.jpg' }, title: 'Contemporary Apartment', price: '$45,000.00', desc: 'Lorem ipsum dolor sit amet consectetur adipisicing sed do eiusmod tempor incididunt ut labore et dolore magna aliqua enim.', beds: 3, baths: 2, sqft: 600 },
  { id: 3, image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=600&q=80', badge: 'FEATURED', status: 'FOR BUY', statusColor: 'bg-indigo-600', agent: { name: 'Michael Bean', avatar: 'https://randomuser.me/api/portraits/women/44.jpg' }, title: 'Luxury Villa With Pool', price: '$63,000.00', desc: 'Lorem ipsum dolor sit amet consectetur adipisicing sed do eiusmod tempor incididunt ut labore et dolore magna aliqua enim.', beds: 4, baths: 3, sqft: 900 },
  { id: 4, image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=600&q=80', badge: 'FEATURED', status: 'FOR RENT', statusColor: 'bg-green-500', agent: { name: 'Michael Bean', avatar: 'https://randomuser.me/api/portraits/women/44.jpg' }, title: 'Apartment in Glasgow', price: '$25,000.00', desc: 'Lorem ipsum dolor sit amet consectetur adipisicing sed do eiusmod tempor incididunt ut labore et dolore magna aliqua enim.', beds: 2, baths: 1, sqft: 450 },
  { id: 5, image: 'https://images.unsplash.com/photo-1560520653-9e0e4c89eb11?w=600&q=80', badge: 'FEATURED', status: 'FOR RENT', statusColor: 'bg-green-500', agent: { name: 'Michael Bean', avatar: 'https://randomuser.me/api/portraits/women/44.jpg' }, title: 'Family Home For Sale', price: '$52,000.00', desc: 'Lorem ipsum dolor sit amet consectetur adipisicing sed do eiusmod tempor incididunt ut labore et dolore magna aliqua enim.', beds: 5, baths: 3, sqft: 1100 },
  { id: 6, image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=600&q=80', badge: 'FEATURED', status: 'FOR BUY', statusColor: 'bg-indigo-600', agent: { name: 'Michael Bean', avatar: 'https://randomuser.me/api/portraits/women/44.jpg' }, title: 'Estate on Patrick Way', price: '$38,000.00', desc: 'Lorem ipsum dolor sit amet consectetur adipisicing sed do eiusmod tempor incididunt ut labore et dolore magna aliqua enim.', beds: 3, baths: 2, sqft: 750 },
]

const totalPages = computed(() => Math.ceil(allProperties.length / perPage))
const paginatedProperties = computed(() => {
  const start = (currentPage.value - 1) * perPage
  return allProperties.slice(start, start + perPage)
})

function resetFilters() {
  filters.value = { type: '', location: '', status: '' }
  selectedAmenities.value = []
  priceRange.value = 100000
}

function subscribe() {
  console.log('Newsletter:', newsletter.value)
}

// Animations
const sideRef   = ref(null)
const headerRef = ref(null)
const listRef   = ref(null)

onMounted(() => {
  const io = new IntersectionObserver(
    (entries) => entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('pl-visible'); io.unobserve(e.target) }
    }),
    { threshold: 0.05 }
  )
  ;[sideRef, headerRef, listRef].forEach(r => { if (r.value) io.observe(r.value) })
})
</script>

<template>
  <div>

    <!-- ── Hero Banner ── -->
    <div class="relative bg-green-50 py-10 md:py-14 flex items-center justify-center overflow-hidden">
      <div class="absolute inset-0 opacity-20 pointer-events-none"
        style="background-image: repeating-radial-gradient(circle at 50% 50%, transparent 0, transparent 40px, rgba(0,0,0,.04) 40px, rgba(0,0,0,.04) 41px);">
      </div>
      <div class="relative text-center">
        <h1 class="text-3xl md:text-4xl font-bold text-gray-900 mb-2">Property List</h1>
        <p class="text-sm text-gray-400 flex items-center justify-center gap-1">
          <RouterLink to="/" class="hover:text-green-500 transition-colors">Home</RouterLink>
          <span>&rsaquo;</span>
          <span>Property List</span>
        </p>
      </div>
    </div>

    <!-- ── Main Content ── -->
    <section class="py-10 bg-white">
      <div class="max-w-7xl mx-auto px-4">
        <div class="flex flex-col lg:flex-row gap-8">

          <!-- ── Sidebar ── -->
          <aside ref="sideRef" class="pl-side w-full lg:w-64 flex-shrink-0 space-y-5">

            <!-- Property type -->
            <div class="border border-gray-100 rounded-xl p-5 shadow-sm">
              <h4 class="font-bold text-gray-800 text-sm mb-4">Property</h4>
              <div class="space-y-2 mb-4">
                <div v-for="type in propertyTypes" :key="type">
                  <label class="flex items-center gap-2 cursor-pointer group">
                    <input type="radio" :value="type" v-model="filters.type" class="accent-green-500"/>
                    <span class="text-sm text-gray-600 group-hover:text-green-500 transition-colors">{{ type }}</span>
                  </label>
                </div>
              </div>
              <button @click="resetFilters" class="w-full bg-green-500 hover:bg-green-600 text-white text-xs font-semibold py-2.5 rounded-md transition-colors">
                + Filter
              </button>
            </div>

            <!-- Price Range -->
            <div class="border border-gray-100 rounded-xl p-5 shadow-sm">
              <h4 class="font-bold text-gray-800 text-sm mb-4">Select Price Range</h4>
              <div class="flex items-center justify-between text-xs text-green-500 font-semibold mb-2">
                <span>$0</span>
                <span>${{ (priceRange / 1000).toFixed(0) }}k</span>
              </div>
              <input type="range" min="0" max="100000" v-model="priceRange" class="w-full accent-green-500"/>
            </div>

            <!-- Status -->
            <div class="border border-gray-100 rounded-xl p-5 shadow-sm">
              <h4 class="font-bold text-gray-800 text-sm mb-4">Status Of Property</h4>
              <div class="space-y-2">
                <label v-for="s in statusOptions" :key="s" class="flex items-center justify-between cursor-pointer group">
                  <span class="flex items-center gap-2 text-sm text-gray-600 group-hover:text-green-500 transition-colors">
                    <input type="radio" :value="s" v-model="filters.status" class="accent-green-500"/>
                    {{ s }}
                  </span>
                  <span class="text-xs text-gray-400">({{ Math.floor(Math.random() * 20) + 5 }})</span>
                </label>
              </div>
            </div>

            <!-- Amenities -->
            <div class="border border-gray-100 rounded-xl p-5 shadow-sm">
              <h4 class="font-bold text-gray-800 text-sm mb-4">Amenities</h4>
              <div class="space-y-2">
                <label v-for="a in amenities" :key="a" class="flex items-center gap-2 cursor-pointer group">
                  <input type="checkbox" :value="a" v-model="selectedAmenities" class="accent-green-500"/>
                  <span class="text-sm text-gray-600 group-hover:text-green-500 transition-colors">{{ a }}</span>
                </label>
              </div>
            </div>

          </aside>

          <!-- ── Right: List ── -->
          <div class="flex-1 min-w-0">

            <!-- Header bar -->
            <div ref="headerRef" class="pl-header flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-6">
              <p class="text-sm text-gray-500">
                Search Results: Showing <span class="font-semibold text-gray-800">{{ paginatedProperties.length }}</span> of <span class="font-semibold text-gray-800">{{ allProperties.length }}</span> Listings
              </p>
              <div class="flex items-center gap-2">
                <label class="text-sm text-gray-500">Sort By:</label>
                <select v-model="sortBy" class="border border-gray-200 rounded-md px-3 py-2 text-sm focus:outline-none focus:border-green-500">
                  <option value="newest">Newest</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                </select>
                <!-- Grid/List toggle -->
                <RouterLink to="/property-grid" class="w-8 h-8 flex items-center justify-center border border-gray-200 rounded text-gray-400 hover:border-green-500 hover:text-green-500 transition-colors">
                  <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M3 3h7v7H3zm11 0h7v7h-7zM3 14h7v7H3zm11 0h7v7h-7z"/></svg>
                </RouterLink>
                <button class="w-8 h-8 flex items-center justify-center bg-green-500 text-white rounded">
                  <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M3 5h18v2H3zm0 6h18v2H3zm0 6h18v2H3z"/></svg>
                </button>
              </div>
            </div>

            <!-- Property list — horizontal cards -->
            <div ref="listRef" class="pl-list space-y-5 mb-8">
              <div
                v-for="prop in paginatedProperties"
                :key="prop.id"
                class="border border-gray-100 rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow duration-300 flex flex-col sm:flex-row"
              >
                <!-- Image -->
                <div class="relative w-full sm:w-56 flex-shrink-0">
                  <img :src="prop.image" :alt="prop.title" class="w-full h-48 sm:h-full object-cover"/>
                  <div class="absolute top-3 left-3 flex items-center gap-1 bg-orange-400 text-white text-xs font-bold px-2 py-1 rounded">
                    <svg class="w-3 h-3" fill="currentColor" viewBox="0 0 24 24"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>
                    {{ prop.badge }}
                  </div>
                  <div class="absolute top-3 right-3">
                    <span class="text-xs font-bold text-white px-2 py-1 rounded" :class="prop.statusColor">{{ prop.status }}</span>
                  </div>
                </div>

                <!-- Info -->
                <div class="flex-1 p-5">
                  <div class="flex items-start justify-between mb-2">
                    <h3 class="font-bold text-gray-900 text-base">{{ prop.title }}</h3>
                    <!-- Agent -->
                    <div class="flex items-center gap-2 flex-shrink-0 ml-3">
                      <img :src="prop.agent.avatar" :alt="prop.agent.name" class="w-7 h-7 rounded-full object-cover"/>
                      <span class="text-xs text-gray-500 hidden sm:block">{{ prop.agent.name }}</span>
                    </div>
                  </div>

                  <div class="mb-2">
                    <p class="text-xs text-gray-400">Start From</p>
                    <p class="text-green-500 font-bold text-base">{{ prop.price }}</p>
                  </div>

                  <p class="text-gray-400 text-sm leading-relaxed mb-4">{{ prop.desc }}</p>

                  <!-- Stats -->
                  <div class="flex items-center gap-3 text-xs text-gray-500 mb-4">
                    <span class="flex items-center gap-1">
                      <svg class="w-3.5 h-3.5 text-gray-400" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M3 12V7a1 1 0 011-1h16a1 1 0 011 1v5M3 12h18M3 12v5m18-5v5M3 17h18"/></svg>
                      {{ prop.beds }} Beds
                    </span>
                    <span class="text-gray-200">|</span>
                    <span class="flex items-center gap-1">
                      <svg class="w-3.5 h-3.5 text-gray-400" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M4 12h16M4 12V7a3 3 0 016 0v5M4 12v5a2 2 0 002 2h12a2 2 0 002-2v-5"/></svg>
                      {{ prop.baths }} Baths
                    </span>
                    <span class="text-gray-200">|</span>
                    <span class="flex items-center gap-1">
                      <svg class="w-3.5 h-3.5 text-gray-400" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="7" rx="0.5"/><rect x="14" y="3" width="7" height="7" rx="0.5"/><rect x="3" y="14" width="7" height="7" rx="0.5"/><rect x="14" y="14" width="7" height="7" rx="0.5"/></svg>
                      {{ prop.sqft }} Sq Ft
                    </span>
                  </div>

                  <div class="flex items-center justify-between">
                    <RouterLink to="/property-grid" class="border border-gray-200 text-gray-600 text-xs font-medium px-5 py-2 rounded-lg hover:border-green-500 hover:text-green-500 transition-colors">
                      See Details
                    </RouterLink>
                    <div class="flex gap-2">
                      <button class="text-gray-400 hover:text-green-500 transition-colors">
                        <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z"/></svg>
                      </button>
                      <button class="text-gray-400 hover:text-red-400 transition-colors">
                        <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/></svg>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <!-- Pagination -->
            <div class="flex items-center justify-center gap-2">
              <button
                v-for="page in totalPages"
                :key="page"
                @click="currentPage = page"
                class="w-9 h-9 rounded-lg text-sm font-semibold transition-colors"
                :class="currentPage === page ? 'bg-green-500 text-white' : 'border border-gray-200 text-gray-500 hover:border-green-500 hover:text-green-500'"
              >{{ page }}</button>
            </div>

          </div>
        </div>
      </div>
    </section>

    <!-- ── Newsletter ── -->
    <section class="relative bg-green-500 py-12 overflow-hidden">
      <div class="absolute inset-0 opacity-10 pointer-events-none">
        <svg viewBox="0 0 1440 120" class="w-full h-full" fill="none" stroke="white" stroke-width="1" preserveAspectRatio="xMidYMax slice">
          <rect x="0" y="60" width="40" height="60"/><rect x="48" y="40" width="50" height="80"/>
          <rect x="613" y="20" width="65" height="100"/><rect x="1100" y="30" width="60" height="90"/>
        </svg>
      </div>
      <div class="relative max-w-6xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-6">
        <div class="text-white max-w-md">
          <span class="inline-block bg-orange-400 text-white text-xs font-bold px-3 py-1 rounded mb-3 tracking-widest uppercase">SUBSCRIBE</span>
          <h2 class="text-xl md:text-2xl font-bold leading-snug">Sign Up To Our Newsletter To Get The Latest News And Offers.</h2>
        </div>
        <form @submit.prevent="subscribe" class="flex w-full md:w-auto gap-0 max-w-md">
          <input v-model="newsletter" type="email" placeholder="Enter your email"
            class="flex-1 px-5 py-3 text-sm text-gray-700 bg-white focus:outline-none rounded-l-md"/>
          <button type="submit" class="bg-gray-900 hover:bg-gray-800 text-white font-semibold px-6 py-3 text-sm transition-colors rounded-r-md whitespace-nowrap">
            Subscribe Now
          </button>
        </form>
      </div>
    </section>

  </div>
</template>

<style scoped>
/* Sidebar slide from left */
.pl-side {
  opacity: 0;
  transform: translateX(-50px);
  transition: opacity 0.8s cubic-bezier(0.4,0,0.2,1),
              transform 0.8s cubic-bezier(0.4,0,0.2,1);
  will-change: opacity, transform;
}
.pl-side.pl-visible { opacity: 1; transform: translateX(0); }

/* Header slide down */
.pl-header {
  opacity: 0;
  transform: translateY(-20px);
  transition: opacity 0.6s ease 0.1s, transform 0.6s ease 0.1s;
}
.pl-header.pl-visible { opacity: 1; transform: translateY(0); }

/* List cards stagger from right */
.pl-list > * {
  opacity: 0;
  transform: translateX(50px);
  transition: opacity 0.7s cubic-bezier(0.4,0,0.2,1),
              transform 0.7s cubic-bezier(0.4,0,0.2,1);
  will-change: opacity, transform;
}
.pl-list.pl-visible > *:nth-child(1) { transition-delay: 0.05s; opacity: 1; transform: translateX(0); }
.pl-list.pl-visible > *:nth-child(2) { transition-delay: 0.15s; opacity: 1; transform: translateX(0); }
.pl-list.pl-visible > *:nth-child(3) { transition-delay: 0.25s; opacity: 1; transform: translateX(0); }
.pl-list.pl-visible > *:nth-child(4) { transition-delay: 0.35s; opacity: 1; transform: translateX(0); }
.pl-list.pl-visible > *:nth-child(5) { transition-delay: 0.45s; opacity: 1; transform: translateX(0); }
</style>
