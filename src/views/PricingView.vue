<script setup>
import { ref, computed, onMounted } from 'vue'
import { RouterLink } from 'vue-router'

const isYearly = ref(false)
const newsletter = ref('')

const plans = computed(() => [
  {
    name: 'Basic Pack',
    price: isYearly.value ? '$390' : '$39',
    period: isYearly.value ? '/yr' : '/mo',
    dark: true,
    features: [
      '1 Bedroom Cleaning',
      'Up to 2 Bathrooms Cleaning',
      'Livingroom Cleaning',
      'Kitchen Cleaning',
    ],
  },
  {
    name: 'Premium Pack',
    price: isYearly.value ? '$490' : '$49',
    period: isYearly.value ? '/yr' : '/mo',
    dark: true,
    popular: true,
    features: [
      '3 Bedrooms Cleaning',
      'Up to 3 Bathrooms Cleaning',
      'Livingroom Cleaning',
      'Kitchen Cleaning',
    ],
  },
  {
    name: 'Platinum Pack',
    price: isYearly.value ? '$590' : '$59',
    period: isYearly.value ? '/yr' : '/mo',
    dark: false,
    features: [
      '5 Bedrooms Cleaning',
      'Up to 5 Bathrooms Cleaning',
      'Livingroom Cleaning',
      'Kitchen Cleaning',
      'Window Cleaning',
    ],
  },
])

const testimonials = [
  {
    id: 1,
    text: '"Our goal each day is to ensure that our residents needs are not only met but exceeded."',
    name: 'Dave Landor',
    role: 'Principal',
    avatar: 'https://randomuser.me/api/portraits/men/45.jpg',
  },
  {
    id: 2,
    text: '"Our goal each day is to ensure that our residents needs are not only met but exceeded."',
    name: 'Rebeka Dawson',
    role: 'Instructor',
    avatar: 'https://randomuser.me/api/portraits/women/44.jpg',
  },
  {
    id: 3,
    text: '"Our goal each day is to ensure that our residents needs are not only met but exceeded."',
    name: 'Marc Kennedy',
    role: 'Founder CEO',
    avatar: 'https://randomuser.me/api/portraits/men/32.jpg',
  },
]

function subscribe() {
  console.log('Newsletter:', newsletter.value)
}

// Animations
const heroRef     = ref(null)
const plansRef    = ref(null)
const partnerRef  = ref(null)
const testiRef    = ref(null)
const newsRef     = ref(null)

onMounted(() => {
  const io = new IntersectionObserver(
    (entries) => entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('pv-visible'); io.unobserve(e.target) }
    }),
    { threshold: 0.1 }
  )
  ;[heroRef, plansRef, partnerRef, testiRef, newsRef]
    .forEach(r => { if (r.value) io.observe(r.value) })
})
</script>

<template>
  <div>

    <!-- ── Hero Banner ── -->
    <div
      ref="heroRef"
      class="pv-hero relative h-40 md:h-56 bg-cover bg-center flex items-center justify-center"
      style="background-image: url('https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=1200&q=80');"
    >
      <div class="absolute inset-0 bg-black/55"></div>
      <div class="relative text-center text-white">
        <h1 class="text-3xl md:text-4xl font-bold mb-2">Choose Your Plan</h1>
        <p class="text-sm text-gray-300 flex items-center justify-center gap-1">
          <RouterLink to="/" class="hover:text-green-400 transition-colors">Home</RouterLink>
          <span>&rsaquo;</span>
          <span>Pricing Table</span>
        </p>
      </div>
    </div>

    <!-- ── Pricing Plans ── -->
    <section class="py-16 bg-white">
      <div class="max-w-5xl mx-auto px-4">

        <!-- Monthly / Yearly toggle -->
        <div class="flex items-center justify-center gap-3 mb-12">
          <span class="text-sm font-semibold" :class="!isYearly ? 'text-gray-900' : 'text-gray-400'">Monthly</span>
          <button
            @click="isYearly = !isYearly"
            class="relative w-12 h-6 rounded-full transition-colors duration-300 focus:outline-none"
            :class="isYearly ? 'bg-green-500' : 'bg-gray-300'"
          >
            <span
              class="absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform duration-300"
              :class="isYearly ? 'translate-x-6' : 'translate-x-0'"
            ></span>
          </button>
          <span class="text-sm font-semibold" :class="isYearly ? 'text-gray-900' : 'text-gray-400'">Yearly</span>
        </div>

        <!-- Cards -->
        <div ref="plansRef" class="pv-plans grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div
            v-for="plan in plans"
            :key="plan.name"
            class="relative rounded-2xl overflow-hidden shadow-md hover:shadow-xl hover:-translate-y-2 transition-all duration-300"
            :class="plan.dark ? 'bg-gray-900 text-white' : 'bg-white text-gray-900 border border-gray-100'"
          >
            <!-- Popular badge -->
            <div v-if="plan.popular" class="absolute top-4 right-4">
              <span class="bg-green-500 text-white text-xs font-bold px-3 py-1 rounded-full">Popular</span>
            </div>

            <div class="p-8">
              <!-- Plan name -->
              <p class="text-sm font-semibold mb-4" :class="plan.dark ? 'text-gray-400' : 'text-gray-500'">
                {{ plan.name }}
              </p>

              <!-- Price -->
              <div class="flex items-end gap-1 mb-6">
                <span class="text-4xl font-bold text-green-500">{{ plan.price }}</span>
                <span class="text-sm mb-1" :class="plan.dark ? 'text-gray-400' : 'text-gray-400'">{{ plan.period }}</span>
              </div>

              <!-- Divider -->
              <div class="border-t mb-6" :class="plan.dark ? 'border-gray-700' : 'border-gray-100'"></div>

              <!-- Features -->
              <ul class="space-y-3 mb-8">
                <li
                  v-for="feat in plan.features"
                  :key="feat"
                  class="flex items-center gap-2 text-sm"
                  :class="plan.dark ? 'text-gray-300' : 'text-gray-600'"
                >
                  <svg class="w-4 h-4 text-green-500 flex-shrink-0" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7"/>
                  </svg>
                  {{ feat }}
                </li>
              </ul>

              <!-- CTA -->
              <button
                class="w-full py-3 rounded-lg text-sm font-semibold transition-colors"
                :class="plan.dark
                  ? 'border border-gray-600 text-white hover:bg-green-500 hover:border-green-500'
                  : 'bg-green-500 hover:bg-green-600 text-white'"
              >
                Buy Now
              </button>
            </div>
          </div>
        </div>

      </div>
    </section>

    <!-- ── Partners ── -->
    <section class="py-14 bg-green-50">
      <div class="max-w-7xl mx-auto px-4">
        <div ref="partnerRef" class="pv-partner flex flex-col md:flex-row items-center gap-10 md:gap-16">
          <!-- Left text -->
          <div class="flex-shrink-0 max-w-xs">
            <p class="text-green-500 text-xs font-bold tracking-widest uppercase mb-2">OUR PARTNERS</p>
            <h2 class="text-2xl font-bold text-gray-900 leading-snug">
              We're going to Became Partners for the Long Run.
            </h2>
          </div>
          <!-- Logos -->
          <div class="flex flex-wrap items-center gap-8 md:gap-12">
            <span class="text-xl font-bold text-gray-400 hover:text-gray-600 transition-colors cursor-pointer">business<span class="text-green-500">○</span> LLIED</span>
            <span class="text-xl font-bold text-gray-400 hover:text-gray-600 transition-colors cursor-pointer flex items-center gap-1"><span class="text-red-400">Biz</span>Espresso</span>
            <span class="text-xl font-bold text-gray-400 hover:text-gray-600 transition-colors cursor-pointer">Bloomberg<br/><span class="font-normal text-sm">Business</span></span>
            <span class="text-xl font-bold text-gray-400 hover:text-gray-600 transition-colors cursor-pointer italic">monat</span>
            <span class="text-xl font-bold text-gray-400 hover:text-gray-600 transition-colors cursor-pointer">Pix<span class="text-green-500">codes</span></span>
          </div>
        </div>
      </div>
    </section>

    <!-- ── Testimonials ── -->
    <section class="py-16 bg-white">
      <div class="max-w-7xl mx-auto px-4">
        <div class="text-center mb-12">
          <p class="text-green-500 text-xs font-bold tracking-widest uppercase mb-2">TESTIMONIALS</p>
          <h2 class="text-3xl font-bold text-gray-900 mb-3">What They Say About Us</h2>
          <p class="text-gray-400 text-sm max-w-xl mx-auto leading-relaxed">
            Lorem ipsum dolor sit amet consectetur adipisicing sed do eiusmod tempor incididunt labore dolore magna aliqua enim.
          </p>
        </div>

        <div ref="testiRef" class="pv-testi grid grid-cols-1 md:grid-cols-3 gap-6">
          <div
            v-for="t in testimonials"
            :key="t.id"
            class="bg-white border border-gray-100 rounded-xl p-8 shadow-sm hover:shadow-md transition-shadow text-center"
          >
            <!-- Avatar with orange ring -->
            <div class="w-16 h-16 rounded-full overflow-hidden border-4 border-orange-400 mx-auto mb-4">
              <img :src="t.avatar" :alt="t.name" class="w-full h-full object-cover"/>
            </div>
            <p class="text-gray-500 text-sm leading-relaxed mb-5 italic">{{ t.text }}</p>
            <p class="font-bold text-gray-800 text-sm">{{ t.name }}</p>
            <p class="text-xs text-gray-400">{{ t.role }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- ── Newsletter ── -->
    <section ref="newsRef" class="pv-news relative bg-green-500 py-12 overflow-hidden">
      <div class="absolute inset-0 opacity-10 pointer-events-none">
        <svg viewBox="0 0 1440 120" class="w-full h-full" fill="none" stroke="white" stroke-width="1" preserveAspectRatio="xMidYMax slice">
          <rect x="0" y="60" width="40" height="60"/><rect x="48" y="40" width="50" height="80"/>
          <rect x="106" y="30" width="38" height="90"/><rect x="613" y="20" width="65" height="100"/>
          <rect x="1100" y="30" width="60" height="90"/><rect x="1287" y="45" width="70" height="75"/>
        </svg>
      </div>
      <div class="relative max-w-6xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-6">
        <div class="text-white max-w-md">
          <span class="inline-block bg-orange-400 text-white text-xs font-bold px-3 py-1 rounded mb-3 tracking-widest uppercase">SUBSCRIBE</span>
          <h2 class="text-xl md:text-2xl font-bold leading-snug">
            Sign Up To Our Newsletter To Get The Latest News And Offers.
          </h2>
        </div>
        <form @submit.prevent="subscribe" class="flex w-full md:w-auto gap-0 max-w-md">
          <input v-model="newsletter" type="email" placeholder="Enter your email"
            class="flex-1 px-5 py-3 text-sm text-gray-700 bg-white focus:outline-none rounded-l-md"/>
          <button type="submit"
            class="bg-gray-900 hover:bg-gray-800 text-white font-semibold px-6 py-3 text-sm transition-colors rounded-r-md whitespace-nowrap">
            Subscribe Now
          </button>
        </form>
      </div>
    </section>

  </div>
</template>

<style scoped>
/* Hero zoom in */
.pv-hero {
  animation: pvHeroIn 0.9s cubic-bezier(0.4,0,0.2,1) both;
}
@keyframes pvHeroIn {
  from { opacity: 0; transform: scale(1.04); }
  to   { opacity: 1; transform: scale(1); }
}

/* Pricing cards stagger up */
.pv-plans > * {
  opacity: 0;
  transform: translateY(50px);
  transition: opacity 0.7s cubic-bezier(0.4,0,0.2,1),
              transform 0.7s cubic-bezier(0.4,0,0.2,1);
  will-change: opacity, transform;
}
.pv-plans.pv-visible > *:nth-child(1) { transition-delay: 0.05s; opacity: 1; transform: translateY(0); }
.pv-plans.pv-visible > *:nth-child(2) { transition-delay: 0.2s;  opacity: 1; transform: translateY(0); }
.pv-plans.pv-visible > *:nth-child(3) { transition-delay: 0.35s; opacity: 1; transform: translateY(0); }

/* Partners slide from left */
.pv-partner {
  opacity: 0;
  transform: translateX(-60px);
  transition: opacity 0.8s cubic-bezier(0.4,0,0.2,1),
              transform 0.8s cubic-bezier(0.4,0,0.2,1);
  will-change: opacity, transform;
}
.pv-partner.pv-visible { opacity: 1; transform: translateX(0); }

/* Testimonials stagger from left */
.pv-testi > * {
  opacity: 0;
  transform: translateX(-60px);
  transition: opacity 0.75s cubic-bezier(0.4,0,0.2,1),
              transform 0.75s cubic-bezier(0.4,0,0.2,1);
  will-change: opacity, transform;
}
.pv-testi.pv-visible > *:nth-child(1) { transition-delay: 0.05s; opacity: 1; transform: translateX(0); }
.pv-testi.pv-visible > *:nth-child(2) { transition-delay: 0.2s;  opacity: 1; transform: translateX(0); }
.pv-testi.pv-visible > *:nth-child(3) { transition-delay: 0.35s; opacity: 1; transform: translateX(0); }

/* Newsletter fade up */
.pv-news {
  opacity: 0;
  transform: translateY(30px);
  transition: opacity 0.7s ease, transform 0.7s ease;
}
.pv-news.pv-visible { opacity: 1; transform: translateY(0); }
</style>
