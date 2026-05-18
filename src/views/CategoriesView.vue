<script setup>
import { ref, onMounted } from 'vue'
import { RouterLink } from 'vue-router'

const newsletter = ref('')

const categories = [
  { label: 'Residential', count: 52, color: 'text-orange-400', bg: 'bg-orange-50', icon: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" stroke="currentColor" stroke-width="1.2" viewBox="0 0 64 64" class="w-12 h-12"><path stroke-linecap="round" stroke-linejoin="round" d="M8 28L32 8l24 20v28H8V28z"/><rect x="22" y="36" width="8" height="10" rx="1"/><rect x="34" y="36" width="8" height="10" rx="1"/></svg>` },
  { label: 'Commercial', count: 20, color: 'text-green-500', bg: 'bg-green-50', icon: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" stroke="currentColor" stroke-width="1.2" viewBox="0 0 64 64" class="w-12 h-12"><rect x="10" y="10" width="20" height="46" rx="1"/><rect x="34" y="22" width="20" height="34" rx="1"/><line x1="16" y1="18" x2="24" y2="18"/><line x1="16" y1="26" x2="24" y2="26"/><line x1="40" y1="30" x2="48" y2="30"/></svg>` },
  { label: 'Apartment', count: 35, color: 'text-blue-400', bg: 'bg-blue-50', icon: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" stroke="currentColor" stroke-width="1.2" viewBox="0 0 64 64" class="w-12 h-12"><rect x="14" y="6" width="36" height="52" rx="1"/><line x1="22" y1="14" x2="30" y2="14"/><line x1="34" y1="14" x2="42" y2="14"/><line x1="22" y1="22" x2="30" y2="22"/><line x1="34" y1="22" x2="42" y2="22"/><rect x="26" y="46" width="12" height="12" rx="1"/></svg>` },
  { label: 'Industrial', count: 10, color: 'text-red-400', bg: 'bg-red-50', icon: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" stroke="currentColor" stroke-width="1.2" viewBox="0 0 64 64" class="w-12 h-12"><rect x="6" y="28" width="52" height="28" rx="1"/><path stroke-linecap="round" d="M6 28L20 14v14M20 28L34 14v14M34 28L48 14v14"/></svg>` },
  { label: 'Building Code', count: 27, color: 'text-purple-400', bg: 'bg-purple-50', icon: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" stroke="currentColor" stroke-width="1.2" viewBox="0 0 64 64" class="w-12 h-12"><rect x="10" y="20" width="44" height="38" rx="1"/><path stroke-linecap="round" d="M6 24L32 6l26 18"/><rect x="20" y="36" width="10" height="10" rx="1"/><rect x="34" y="36" width="10" height="10" rx="1"/></svg>` },
  { label: 'Land', count: 14, color: 'text-yellow-500', bg: 'bg-yellow-50', icon: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" stroke="currentColor" stroke-width="1.2" viewBox="0 0 64 64" class="w-12 h-12"><path stroke-linecap="round" d="M8 48L24 20l10 16 8-10 14 22H8z"/><circle cx="44" cy="16" r="6"/></svg>` },
  { label: 'Floor Area', count: 18, color: 'text-teal-500', bg: 'bg-teal-50', icon: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" stroke="currentColor" stroke-width="1.2" viewBox="0 0 64 64" class="w-12 h-12"><rect x="8" y="8" width="48" height="48" rx="2"/><line x1="8" y1="24" x2="56" y2="24"/><line x1="8" y1="40" x2="56" y2="40"/><line x1="24" y1="8" x2="24" y2="56"/><line x1="40" y1="8" x2="40" y2="56"/></svg>` },
  { label: 'Condominium', count: 22, color: 'text-pink-400', bg: 'bg-pink-50', icon: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" stroke="currentColor" stroke-width="1.2" viewBox="0 0 64 64" class="w-12 h-12"><rect x="8" y="16" width="48" height="40" rx="2"/><path stroke-linecap="round" d="M8 28h48M8 40h48M20 16V8h24v8"/><rect x="28" y="44" width="8" height="12" rx="1"/></svg>` },
  { label: 'Offices', count: 9, color: 'text-indigo-400', bg: 'bg-indigo-50', icon: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" stroke="currentColor" stroke-width="1.2" viewBox="0 0 64 64" class="w-12 h-12"><rect x="8" y="8" width="48" height="48" rx="2"/><line x1="8" y1="24" x2="56" y2="24"/><rect x="16" y="32" width="10" height="8" rx="1"/><rect x="32" y="32" width="10" height="8" rx="1"/><rect x="24" y="44" width="16" height="12" rx="1"/></svg>` },
  { label: 'Factory', count: 6, color: 'text-gray-500', bg: 'bg-gray-50', icon: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" stroke="currentColor" stroke-width="1.2" viewBox="0 0 64 64" class="w-12 h-12"><rect x="4" y="28" width="56" height="28" rx="1"/><path stroke-linecap="round" d="M4 28L18 14v14M18 28L32 14v14M32 28L46 14v14"/><rect x="10" y="36" width="8" height="8" rx="1"/><rect x="26" y="36" width="8" height="8" rx="1"/><rect x="42" y="36" width="8" height="8" rx="1"/></svg>` },
]

const recentProperties = [
  { id: 1, image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=600&q=80', badge: 'FEATURED', status: 'FOR BUY', statusColor: 'bg-indigo-600', agent: { name: 'Michael Bean', avatar: 'https://randomuser.me/api/portraits/women/44.jpg' }, title: 'Villa on Grand Avenue', price: '$30,000.00', desc: 'Lorem ipsum dolor sit amet consectetur adipisicing sed.', beds: 3, baths: 2, sqft: 600 },
  { id: 2, image: 'https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?w=600&q=80', badge: 'FEATURED', status: 'FOR RENT', statusColor: 'bg-green-500', agent: { name: 'Robert Niro', avatar: 'https://randomuser.me/api/portraits/men/32.jpg' }, title: 'Contemporary Apartment', price: '$45,000.00', desc: 'Lorem ipsum dolor sit amet consectetur adipisicing sed.', beds: 3, baths: 2, sqft: 600 },
  { id: 3, image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=600&q=80', badge: 'FEATURED', status: 'SOLD OUT', statusColor: 'bg-red-500', agent: { name: 'Keira Mel', avatar: 'https://randomuser.me/api/portraits/women/68.jpg' }, title: 'Luxury Villa With Pool', price: '$63,000.00', desc: 'Lorem ipsum dolor sit amet consectetur adipisicing sed.', beds: 4, baths: 3, sqft: 900 },
]

function subscribe() {
  console.log('Newsletter:', newsletter.value)
}

// Animations
const catRef    = ref(null)
const bannerRef = ref(null)
const propRef   = ref(null)
const newsRef   = ref(null)

onMounted(() => {
  const io = new IntersectionObserver(
    (entries) => entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('cv-visible'); io.unobserve(e.target) }
    }),
    { threshold: 0.08 }
  )
  ;[catRef, bannerRef, propRef, newsRef].forEach(r => { if (r.value) io.observe(r.value) })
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
        <h1 class="text-3xl md:text-4xl font-bold text-gray-900 mb-2">Categories</h1>
        <p class="text-sm text-gray-400 flex items-center justify-center gap-1">
          <RouterLink to="/" class="hover:text-green-500 transition-colors">Home</RouterLink>
          <span>&rsaquo;</span>
          <RouterLink to="/categories" class="text-green-500">Categories</RouterLink>
        </p>
      </div>
    </div>

    <!-- ── Categories Grid ── -->
    <section class="py-16 bg-white">
      <div class="max-w-7xl mx-auto px-4">
        <div ref="catRef" class="cv-grid grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-5">
          <RouterLink
            v-for="cat in categories"
            :key="cat.label"
            :to="`/property-grid?type=${cat.label.toLowerCase()}`"
            class="group border border-gray-100 rounded-xl shadow-sm hover:shadow-lg hover:-translate-y-1.5 transition-all duration-300 flex flex-col items-center justify-center py-8 px-4 text-center no-underline"
          >
            <div :class="['w-16 h-16 rounded-full flex items-center justify-center mb-4', cat.bg]">
              <div :class="cat.color" v-html="cat.icon"></div>
            </div>
            <p class="text-sm font-semibold text-gray-800 mb-2 group-hover:text-green-500 transition-colors">{{ cat.label }}</p>
            <span class="inline-flex items-center justify-center w-8 h-8 rounded-full bg-gray-100 text-gray-500 text-xs font-semibold group-hover:bg-green-50 group-hover:text-green-600 transition-colors">
              {{ cat.count }}
            </span>
          </RouterLink>
        </div>
      </div>
    </section>

    <!-- ── CTA Banner ── -->
    <section
      ref="bannerRef"
      class="cv-banner relative py-16 bg-cover bg-center"
      style="background-image: url('https://images.unsplash.com/photo-1560520653-9e0e4c89eb11?w=1200&q=80');"
    >
      <div class="absolute inset-0 bg-black/60"></div>
      <div class="relative max-w-3xl mx-auto px-4 text-center text-white">
        <h2 class="text-2xl md:text-3xl font-bold mb-8 leading-snug">
          Looking to Buy a New Property or<br class="hidden md:block"/> Sell an Existing One?
        </h2>
        <div class="flex items-center justify-center gap-4 flex-wrap">
          <button class="border-2 border-white text-white font-semibold px-8 py-3 rounded-md text-sm hover:bg-white hover:text-gray-900 transition-colors">
            Rent Properties
          </button>
          <button class="bg-green-500 hover:bg-green-600 text-white font-semibold px-8 py-3 rounded-md text-sm transition-colors">
            Buy Properties
          </button>
        </div>
      </div>
    </section>

    <!-- ── Recent Properties ── -->
    <section class="py-16 bg-white">
      <div class="max-w-7xl mx-auto px-4">
        <div class="text-center mb-12">
          <p class="text-green-500 text-xs font-bold tracking-widest uppercase mb-2">LATEST PROPERTY</p>
          <h2 class="text-3xl font-bold text-gray-900 mb-4">Recent Properties</h2>
          <p class="text-gray-400 text-sm max-w-xl mx-auto leading-relaxed">
            Lorem ipsum dolor sit amet consectetur adipisicing sed do eiusmod tempor incididunt labore dolore magna aliqua enim.
          </p>
        </div>

        <div ref="propRef" class="cv-props grid grid-cols-1 md:grid-cols-3 gap-6">
          <div
            v-for="prop in recentProperties"
            :key="prop.id"
            class="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300 border border-gray-100"
          >
            <!-- Image -->
            <div class="relative">
              <img :src="prop.image" :alt="prop.title" class="w-full h-52 object-cover"/>
              <div class="absolute top-3 left-3 flex items-center gap-1 bg-orange-400 text-white text-xs font-bold px-3 py-1 rounded">
                <svg class="w-3 h-3" fill="currentColor" viewBox="0 0 24 24"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>
                {{ prop.badge }}
              </div>
              <div class="absolute -bottom-5 left-4 right-4 bg-white rounded-lg shadow-md px-4 py-2 flex items-center justify-between">
                <div class="flex items-center gap-2">
                  <img :src="prop.agent.avatar" :alt="prop.agent.name" class="w-8 h-8 rounded-full object-cover"/>
                  <span class="text-xs font-semibold text-gray-700">{{ prop.agent.name }}</span>
                </div>
                <span class="text-xs font-bold text-white px-2 py-0.5 rounded" :class="prop.statusColor">{{ prop.status }}</span>
              </div>
            </div>

            <!-- Body -->
            <div class="pt-10 px-5 pb-5">
              <h3 class="font-bold text-gray-900 text-base mb-1">{{ prop.title }}</h3>
              <div class="flex items-center justify-between mb-2">
                <div>
                  <p class="text-xs text-gray-400">Start From</p>
                  <p class="text-green-500 font-bold text-sm">{{ prop.price }}</p>
                </div>
                <div class="flex gap-2">
                  <button class="text-gray-400 hover:text-green-500 transition-colors">
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z"/></svg>
                  </button>
                  <button class="text-gray-400 hover:text-red-400 transition-colors">
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/></svg>
                  </button>
                </div>
              </div>
              <p class="text-gray-400 text-xs leading-relaxed mb-3">{{ prop.desc }}</p>
              <div class="border-t border-gray-100 pt-3 flex items-center gap-3 text-xs text-gray-500 mb-3">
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
              <RouterLink to="/property-grid" class="block text-center border border-gray-200 text-gray-600 text-xs font-medium py-2 rounded-lg hover:border-green-500 hover:text-green-500 transition-colors">
                See Details
              </RouterLink>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ── Newsletter ── -->
    <section ref="newsRef" class="cv-news relative bg-green-500 py-12 overflow-hidden">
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
/* Category cards stagger from left */
.cv-grid > * {
  opacity: 0;
  transform: translateX(-50px);
  transition: opacity 0.65s cubic-bezier(0.4,0,0.2,1),
              transform 0.65s cubic-bezier(0.4,0,0.2,1);
  will-change: opacity, transform;
}
.cv-grid.cv-visible > *:nth-child(1)  { transition-delay: 0.03s; opacity: 1; transform: translateX(0); }
.cv-grid.cv-visible > *:nth-child(2)  { transition-delay: 0.09s; opacity: 1; transform: translateX(0); }
.cv-grid.cv-visible > *:nth-child(3)  { transition-delay: 0.15s; opacity: 1; transform: translateX(0); }
.cv-grid.cv-visible > *:nth-child(4)  { transition-delay: 0.21s; opacity: 1; transform: translateX(0); }
.cv-grid.cv-visible > *:nth-child(5)  { transition-delay: 0.27s; opacity: 1; transform: translateX(0); }
.cv-grid.cv-visible > *:nth-child(6)  { transition-delay: 0.33s; opacity: 1; transform: translateX(0); }
.cv-grid.cv-visible > *:nth-child(7)  { transition-delay: 0.39s; opacity: 1; transform: translateX(0); }
.cv-grid.cv-visible > *:nth-child(8)  { transition-delay: 0.45s; opacity: 1; transform: translateX(0); }
.cv-grid.cv-visible > *:nth-child(9)  { transition-delay: 0.51s; opacity: 1; transform: translateX(0); }
.cv-grid.cv-visible > *:nth-child(10) { transition-delay: 0.57s; opacity: 1; transform: translateX(0); }

/* CTA banner fade in */
.cv-banner {
  opacity: 0;
  transition: opacity 0.9s ease;
}
.cv-banner.cv-visible { opacity: 1; }

/* Property cards stagger up */
.cv-props > * {
  opacity: 0;
  transform: translateY(50px);
  transition: opacity 0.7s cubic-bezier(0.4,0,0.2,1),
              transform 0.7s cubic-bezier(0.4,0,0.2,1);
  will-change: opacity, transform;
}
.cv-props.cv-visible > *:nth-child(1) { transition-delay: 0.05s; opacity: 1; transform: translateY(0); }
.cv-props.cv-visible > *:nth-child(2) { transition-delay: 0.2s;  opacity: 1; transform: translateY(0); }
.cv-props.cv-visible > *:nth-child(3) { transition-delay: 0.35s; opacity: 1; transform: translateY(0); }

/* Newsletter fade up */
.cv-news {
  opacity: 0;
  transform: translateY(30px);
  transition: opacity 0.7s ease, transform 0.7s ease;
}
.cv-news.cv-visible { opacity: 1; transform: translateY(0); }
</style>
