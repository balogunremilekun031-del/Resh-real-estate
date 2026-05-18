<script setup>
import { ref, computed, onMounted } from 'vue'
import { RouterLink } from 'vue-router'

const newsletter = ref('')
const searchAgent = ref('')
const filterType = ref('')
const filterProperty = ref('')
const sortBy = ref('newest')
const currentPage = ref(1)
const perPage = 4

const agentTypes = ['All Agents', 'Senior Agent', 'Lead Agent', 'Property Consultant', 'Real Estate Agent']
const propertyOptions = ['All Property', 'House', 'Apartment', 'Villa', 'Commercial']

const allAgents = [
  {
    id: 1,
    name: 'Michael Bean',
    role: 'Senior Agent',
    image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=300&q=80',
    email: 'michael@example.com',
    phone: '+(320) 567-7562',
    desc: 'Our goal each day is to ensure that our residents needs are not only met but exceeded. To make that happen we are committed.',
  },
  {
    id: 2,
    name: 'Jennifer Lawrence',
    role: 'Lead Agent',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=300&q=80',
    email: 'jennifer@example.com',
    phone: '+(320) 567-7562',
    desc: 'Our goal each day is to ensure that our residents needs are not only met but exceeded. To make that happen we are committed.',
  },
  {
    id: 3,
    name: 'Benedict Cumberbatch',
    role: 'Senior Agent',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&q=80',
    email: 'benedict@example.com',
    phone: '+(320) 567-7562',
    desc: 'Our goal each day is to ensure that our residents needs are not only met but exceeded. To make that happen we are committed.',
  },
  {
    id: 4,
    name: 'Elizabeth Morrison',
    role: 'Property Consultant',
    image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=300&q=80',
    email: 'elizabeth@example.com',
    phone: '+(320) 567-7562',
    desc: 'Our goal each day is to ensure that our residents needs are not only met but exceeded. To make that happen we are committed.',
  },
  {
    id: 5,
    name: 'Morgan Blake',
    role: 'Real Estate Agent',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&q=80',
    email: 'morgan@example.com',
    phone: '+(320) 567-7562',
    desc: 'Our goal each day is to ensure that our residents needs are not only met but exceeded. To make that happen we are committed.',
  },
  {
    id: 6,
    name: 'Jennifer Lee',
    role: 'Lead Agent',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&q=80',
    email: 'jenniferlee@example.com',
    phone: '+(320) 567-7562',
    desc: 'Our goal each day is to ensure that our residents needs are not only met but exceeded. To make that happen we are committed.',
  },
]

const totalPages = computed(() => Math.ceil(allAgents.length / perPage))
const paginatedAgents = computed(() => {
  const start = (currentPage.value - 1) * perPage
  return allAgents.slice(start, start + perPage)
})

function subscribe() {
  console.log('Newsletter:', newsletter.value)
}

// Animations
const headerRef = ref(null)
const listRef   = ref(null)
const sideRef   = ref(null)

onMounted(() => {
  const io = new IntersectionObserver(
    (entries) => entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('ag-visible'); io.unobserve(e.target) }
    }),
    { threshold: 0.08 }
  )
  ;[headerRef, listRef, sideRef].forEach(r => { if (r.value) io.observe(r.value) })
})
</script>

<template>
  <div>

    <!-- ── Hero Banner ── -->
    <div
      class="relative h-40 md:h-56 bg-cover bg-center flex items-center justify-center"
      style="background-image: url('https://azim.commonsupport.com/Realshed/assets/images/background/page-title.jpg');"
    >
      <div class="absolute inset-0 bg-black/55"></div>
      <div class="relative text-center text-white">
        <h1 class="text-3xl md:text-4xl font-bold mb-2">List of our Agents</h1>
        <p class="text-sm text-gray-300 flex items-center justify-center gap-1">
          <RouterLink to="/" class="hover:text-green-400 transition-colors">Home</RouterLink>
          <span>&rsaquo;</span>
          <span>Agents</span>
        </p>
      </div>
    </div>

    <!-- ── Main Content ── -->
    <section class="py-10 bg-white">
      <div class="max-w-7xl mx-auto px-4">
        <div class="flex flex-col lg:flex-row gap-8">

          <!-- ── Sidebar ── -->
          <aside ref="sideRef" class="ag-side w-full lg:w-60 flex-shrink-0 space-y-5">

            <!-- Find Agent -->
            <div class="border border-gray-100 rounded-xl p-5 shadow-sm">
              <h4 class="font-bold text-gray-800 text-sm mb-4">Find Agent</h4>
              <div class="space-y-3 mb-4">
                <select v-model="filterType" class="w-full border border-gray-200 rounded-md px-3 py-2.5 text-sm text-gray-500 focus:outline-none focus:border-green-500 appearance-none">
                  <option v-for="t in agentTypes" :key="t" :value="t">{{ t }}</option>
                </select>
                <select v-model="filterProperty" class="w-full border border-gray-200 rounded-md px-3 py-2.5 text-sm text-gray-500 focus:outline-none focus:border-green-500 appearance-none">
                  <option v-for="p in propertyOptions" :key="p" :value="p">{{ p }}</option>
                </select>
              </div>
              <button class="w-full bg-green-500 hover:bg-green-600 text-white text-sm font-semibold py-2.5 rounded-md transition-colors">
                Search Agent
              </button>
            </div>

            <!-- Status of Property -->
            <div class="border border-gray-100 rounded-xl p-5 shadow-sm">
              <h4 class="font-bold text-gray-800 text-sm mb-4">Status Of Property</h4>
              <div class="space-y-2">
                <label v-for="s in ['For Sale', 'For Rent', 'Sold Out']" :key="s" class="flex items-center justify-between cursor-pointer group">
                  <span class="flex items-center gap-2 text-sm text-gray-600 group-hover:text-green-500 transition-colors">
                    <input type="radio" :value="s" name="status" class="accent-green-500"/>
                    {{ s }}
                  </span>
                  <span class="text-xs text-gray-400">({{ Math.floor(Math.random() * 20) + 5 }})</span>
                </label>
              </div>
            </div>

            <!-- Featured Property -->
            <div class="border border-gray-100 rounded-xl p-5 shadow-sm">
              <h4 class="font-bold text-gray-800 text-sm mb-4">Featured Properties</h4>
              <div class="relative rounded-xl overflow-hidden mb-3">
                <img
                  src="https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=300&q=80"
                  alt="Featured"
                  class="w-full h-32 object-cover"
                />
                <div class="absolute top-2 left-2">
                  <span class="bg-orange-400 text-white text-xs font-bold px-2 py-0.5 rounded">FEATURED</span>
                </div>
              </div>
              <h5 class="font-bold text-gray-800 text-sm mb-1">Luxury Villa With Pool</h5>
              <p class="text-green-500 font-bold text-sm mb-2">$63,000.00</p>
              <p class="text-gray-400 text-xs leading-relaxed mb-3">Lorem ipsum dolor sit amet consectetur adipisicing sed.</p>
              <RouterLink to="/property-grid" class="block text-center border border-gray-200 text-gray-600 text-xs font-medium py-2 rounded-lg hover:border-green-500 hover:text-green-500 transition-colors">
                See Details
              </RouterLink>
            </div>

          </aside>

          <!-- ── Right: Agent List ── -->
          <div class="flex-1 min-w-0">

            <!-- Header bar -->
            <div ref="headerRef" class="ag-header flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-6">
              <p class="text-sm text-gray-500">
                Search Results: Showing <span class="font-semibold text-gray-800">{{ paginatedAgents.length }}</span> of <span class="font-semibold text-gray-800">{{ allAgents.length }}</span> Listings
              </p>
              <div class="flex items-center gap-2">
                <label class="text-sm text-gray-500">Sort By:</label>
                <select v-model="sortBy" class="border border-gray-200 rounded-md px-3 py-2 text-sm focus:outline-none focus:border-green-500">
                  <option value="newest">Newest</option>
                  <option value="name">Name A-Z</option>
                </select>
                <button class="w-8 h-8 flex items-center justify-center bg-green-500 text-white rounded">
                  <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M3 3h7v7H3zm11 0h7v7h-7zM3 14h7v7H3zm11 0h7v7h-7z"/></svg>
                </button>
              </div>
            </div>

            <!-- Agent list -->
            <div ref="listRef" class="ag-list space-y-5 mb-8">
              <div
                v-for="agent in paginatedAgents"
                :key="agent.id"
                class="border border-gray-100 rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow duration-300 flex flex-col sm:flex-row"
              >
                <!-- Photo -->
                <div class="w-full sm:w-44 flex-shrink-0">
                  <img
                    :src="agent.image"
                    :alt="agent.name"
                    class="w-full h-48 sm:h-full object-cover object-top"
                  />
                </div>

                <!-- Info -->
                <div class="flex-1 p-5">
                  <div class="flex items-start justify-between mb-2">
                    <div>
                      <h3 class="font-bold text-gray-900 text-base">{{ agent.name }}</h3>
                      <p class="text-xs text-gray-400">{{ agent.role }}</p>
                    </div>
                    <!-- Social icons -->
                    <div class="flex items-center gap-2">
                      <a href="#" class="w-7 h-7 flex items-center justify-center rounded border border-gray-200 text-gray-400 hover:text-blue-600 hover:border-blue-400 transition-colors">
                        <svg class="w-3 h-3" fill="currentColor" viewBox="0 0 24 24"><path d="M22 12c0-5.522-4.477-10-10-10S2 6.478 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987H7.898V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z"/></svg>
                      </a>
                      <a href="#" class="w-7 h-7 flex items-center justify-center rounded border border-gray-200 text-gray-400 hover:text-sky-500 hover:border-sky-400 transition-colors">
                        <svg class="w-3 h-3" fill="currentColor" viewBox="0 0 24 24"><path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84"/></svg>
                      </a>
                      <a href="#" class="w-7 h-7 flex items-center justify-center rounded border border-gray-200 text-gray-400 hover:text-red-500 hover:border-red-400 transition-colors">
                        <svg class="w-3 h-3" fill="currentColor" viewBox="0 0 24 24"><path d="M12.545 10.239v3.821h5.445c-.712 2.315-2.647 3.972-5.445 3.972a6.033 6.033 0 110-12.064c1.498 0 2.866.549 3.921 1.453l2.814-2.814A9.969 9.969 0 0012.545 2C7.021 2 2.543 6.477 2.543 12s4.478 10 10.002 10c8.396 0 10.249-7.85 9.426-11.748l-9.426-.013z"/></svg>
                      </a>
                    </div>
                  </div>

                  <p class="text-gray-400 text-sm leading-relaxed mb-4">{{ agent.desc }}</p>

                  <!-- Contact info -->
                  <div class="space-y-1 mb-4">
                    <p class="flex items-center gap-2 text-sm text-gray-500">
                      <svg class="w-4 h-4 text-green-500 flex-shrink-0" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
                      </svg>
                      {{ agent.email }}
                    </p>
                    <p class="flex items-center gap-2 text-sm text-gray-500">
                      <svg class="w-4 h-4 text-green-500 flex-shrink-0" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 8V5z"/>
                      </svg>
                      {{ agent.phone }}
                    </p>
                  </div>

                  <button class="border border-gray-200 text-gray-600 text-xs font-medium px-5 py-2 rounded-lg hover:border-green-500 hover:text-green-500 transition-colors">
                    View Profile
                  </button>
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
.ag-side {
  opacity: 0;
  transform: translateX(-50px);
  transition: opacity 0.8s cubic-bezier(0.4,0,0.2,1),
              transform 0.8s cubic-bezier(0.4,0,0.2,1);
  will-change: opacity, transform;
}
.ag-side.ag-visible { opacity: 1; transform: translateX(0); }

/* Header bar slide down */
.ag-header {
  opacity: 0;
  transform: translateY(-20px);
  transition: opacity 0.6s ease 0.1s, transform 0.6s ease 0.1s;
}
.ag-header.ag-visible { opacity: 1; transform: translateY(0); }

/* Agent list stagger from right */
.ag-list > * {
  opacity: 0;
  transform: translateX(50px);
  transition: opacity 0.7s cubic-bezier(0.4,0,0.2,1),
              transform 0.7s cubic-bezier(0.4,0,0.2,1);
  will-change: opacity, transform;
}
.ag-list.ag-visible > *:nth-child(1) { transition-delay: 0.05s; opacity: 1; transform: translateX(0); }
.ag-list.ag-visible > *:nth-child(2) { transition-delay: 0.18s; opacity: 1; transform: translateX(0); }
.ag-list.ag-visible > *:nth-child(3) { transition-delay: 0.31s; opacity: 1; transform: translateX(0); }
.ag-list.ag-visible > *:nth-child(4) { transition-delay: 0.44s; opacity: 1; transform: translateX(0); }
</style>
