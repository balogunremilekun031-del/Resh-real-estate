<script setup>
import { ref, onMounted } from 'vue'
import { RouterLink } from 'vue-router'
import OurAgents from '../components/home/OurAgents.vue'
import Andriod from '../components/home/Andriod.vue'

const newsletter = ref('')

const services = [
  {
    label: 'Our Listed Agents',
    color: 'text-orange-400',
    bg: 'bg-orange-50',
    icon: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" stroke="currentColor" stroke-width="1.3" viewBox="0 0 48 48" class="w-10 h-10"><circle cx="24" cy="14" r="8"/><path stroke-linecap="round" d="M8 42c0-8.837 7.163-16 16-16s16 7.163 16 16"/></svg>`,
    desc: 'Lorem ipsum dolor sit amet consectetur adipisicing sed.',
  },
  {
    label: 'Personalized Service',
    color: 'text-green-500',
    bg: 'bg-green-50',
    icon: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" stroke="currentColor" stroke-width="1.3" viewBox="0 0 48 48" class="w-10 h-10"><rect x="6" y="18" width="36" height="26" rx="2"/><path stroke-linecap="round" d="M6 18L24 6l18 12"/><rect x="18" y="28" width="12" height="16" rx="1"/></svg>`,
    desc: 'Lorem ipsum dolor sit amet consectetur adipisicing sed.',
  },
  {
    label: 'Location Expertise',
    color: 'text-red-400',
    bg: 'bg-red-50',
    icon: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" stroke="currentColor" stroke-width="1.3" viewBox="0 0 48 48" class="w-10 h-10"><path stroke-linecap="round" stroke-linejoin="round" d="M24 4C16.268 4 10 10.268 10 18c0 10.5 14 26 14 26s14-15.5 14-26c0-7.732-6.268-14-14-14z"/><circle cx="24" cy="18" r="4"/></svg>`,
    desc: 'Lorem ipsum dolor sit amet consectetur adipisicing sed.',
  },
]

const stats = [
  { value: '5270', label: 'Properties' },
  { value: '2360', label: 'Happy Clients' },
  { value: '3640', label: 'Transactions' },
  { value: '1270', label: 'Awards Won' },
]

const testimonials = [
  {
    id: 1,
    text: 'The goal each day is to ensure that our residents needs are not only met but exceeded. We are committed to providing an environment in which residents can enjoy.',
    name: 'Rebeka Dawson',
    role: 'Instructor',
    avatar: 'https://randomuser.me/api/portraits/women/44.jpg',
    rating: 5,
  },
  {
    id: 2,
    text: 'The goal each day is to ensure that our residents needs are not only met but exceeded. We are committed to providing an environment in which residents can enjoy.',
    name: 'Marc Kenneth',
    role: 'Founder CEO',
    avatar: 'https://randomuser.me/api/portraits/men/32.jpg',
    rating: 5,
  },
  {
    id: 3,
    text: 'The goal each day is to ensure that our residents needs are not only met but exceeded. We are committed to providing an environment in which residents can enjoy.',
    name: 'Sarah Johnson',
    role: 'Real Estate Agent',
    avatar: 'https://randomuser.me/api/portraits/women/68.jpg',
    rating: 5,
  },
]

const partners = [
  { name: 'Forbes', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/0c/GoldenGateBridge-001.jpg/100px-GoldenGateBridge-001.jpg' },
]

// Refs for animation
const heroRef    = ref(null)
const aboutRef   = ref(null)
const servRef    = ref(null)
const bannerRef  = ref(null)
const statsRef   = ref(null)
const testiRef   = ref(null)
const partnerRef = ref(null)

onMounted(() => {
  const io = new IntersectionObserver(
    (entries) => entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('au-visible'); io.unobserve(e.target) }
    }),
    { threshold: 0.1 }
  )
  ;[heroRef, aboutRef, servRef, bannerRef, statsRef, testiRef, partnerRef]
    .forEach(r => { if (r.value) io.observe(r.value) })
})
</script>

<template>
  <div>

    <!-- ── Hero Banner ── -->
    <div
      ref="heroRef"
      class="au-hero relative h-40 md:h-56 bg-cover bg-center flex items-center justify-center"
      style="background-image: url('https://images.unsplash.com/photo-1560250097-0b93528c311a?w=1200&q=80');"
    >
      <div class="absolute inset-0 bg-black/55"></div>
      <div class="relative text-center text-white">
        <h1 class="text-3xl md:text-4xl font-bold mb-2">About Us</h1>
        <p class="text-sm text-gray-300 flex items-center justify-center gap-1">
          <RouterLink to="/" class="hover:text-green-400 transition-colors">Home</RouterLink>
          <span>&rsaquo;</span>
          <span>About Us</span>
        </p>
      </div>
    </div>

    <!-- ── About / Intro ── -->
    <section class="py-16 bg-white">
      <div class="max-w-7xl mx-auto px-4">
        <div ref="aboutRef" class="au-fade-up flex flex-col md:flex-row items-center gap-10">

          <!-- Left: image + badge -->
          <div class="relative flex-shrink-0 w-full md:w-80">
            <img
              src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=500&q=80"
              alt="Jessica Blake"
              class="w-full h-72 md:h-96 object-cover rounded-2xl shadow-lg"
            />
            <!-- Years badge -->
            <div class="absolute -bottom-5 -left-5 w-20 h-20 bg-green-500 rounded-full flex flex-col items-center justify-center text-white shadow-lg">
              <span class="text-2xl font-bold leading-none">20</span>
              <span class="text-xs text-center leading-tight">Years of Experience</span>
            </div>
          </div>

          <!-- Right: text -->
          <div class="flex-1 pt-6 md:pt-0">
            <p class="text-green-500 text-xs font-bold tracking-widest uppercase mb-2">ABOUT</p>
            <h2 class="text-3xl md:text-4xl font-bold text-gray-900 mb-2">Hi, I'm Jessica Blake</h2>
            <p class="text-gray-500 text-sm leading-relaxed mb-4">
              Lorem ipsum dolor sit amet consectetur adipisicing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua enim ad minim veniam quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
            </p>
            <p class="text-gray-500 text-sm leading-relaxed mb-6">
              Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur excepteur sint occaecat cupidatat non proident sunt in culpa qui officia deserunt mollit anim id est laborum.
            </p>
            <RouterLink
              to="/contact"
              class="inline-block bg-green-500 hover:bg-green-600 text-white font-semibold px-8 py-3 rounded-md text-sm transition-colors"
            >
              Contact Me
            </RouterLink>
          </div>
        </div>
      </div>
    </section>

    <!-- ── Property Services ── -->
    <section class="py-16 bg-gray-50">
      <div class="max-w-7xl mx-auto px-4">
        <div class="text-center mb-12">
          <p class="text-green-500 text-xs font-bold tracking-widest uppercase mb-2">OUR SERVICES</p>
          <h2 class="text-3xl font-bold text-gray-900">Property Services</h2>
        </div>

        <div ref="servRef" class="au-stagger grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div
            v-for="svc in services"
            :key="svc.label"
            class="bg-white rounded-xl p-8 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 text-center"
          >
            <div :class="['w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4', svc.bg]">
              <div :class="svc.color" v-html="svc.icon"></div>
            </div>
            <h3 class="font-bold text-gray-800 text-base mb-2">{{ svc.label }}</h3>
            <p class="text-gray-400 text-sm leading-relaxed">{{ svc.desc }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- ── CTA Banner ── -->
    <section
      ref="bannerRef"
      class="au-banner relative py-16 bg-cover bg-center"
      style="background-image: url('https://images.unsplash.com/photo-1560520653-9e0e4c89eb11?w=1200&q=80');"
    >
      <div class="absolute inset-0 bg-black/60"></div>
      <div class="relative max-w-4xl mx-auto px-4 text-center text-white">
        <h2 class="text-2xl md:text-3xl font-bold mb-8 leading-snug">
          Looking to Buy a New Property or<br class="hidden md:block"/> Sell an Existing One?
        </h2>
        <div class="flex items-center justify-center gap-4 flex-wrap">
          <button class="border-2 border-white text-white font-semibold px-8 py-3 rounded-md text-sm hover:bg-white hover:text-gray-900 transition-colors">
            Rent Now
          </button>
          <button class="bg-green-500 hover:bg-green-600 text-white font-semibold px-8 py-3 rounded-md text-sm transition-colors">
            Buy Properties
          </button>
        </div>
      </div>
    </section>

    <!-- ── Stats ── -->
    <section class="py-14 bg-white">
      <div ref="statsRef" class="au-stats max-w-5xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
        <div
          v-for="stat in stats"
          :key="stat.label"
          class="p-6"
        >
          <p class="text-4xl font-bold text-gray-900 mb-1">{{ stat.value }}</p>
          <p class="text-sm text-gray-400">{{ stat.label }}</p>
        </div>
      </div>
    </section>

    <!-- ── Testimonials ── -->
    <section class="py-16 bg-gray-50">
      <div class="max-w-7xl mx-auto px-4">
        <div class="text-center mb-12">
          <p class="text-green-500 text-xs font-bold tracking-widest uppercase mb-2">TESTIMONIALS</p>
          <h2 class="text-3xl font-bold text-gray-900">What They Say About Us</h2>
        </div>

        <div ref="testiRef" class="au-stagger grid grid-cols-1 md:grid-cols-3 gap-6">
          <div
            v-for="t in testimonials"
            :key="t.id"
            class="bg-white rounded-xl p-10 shadow-sm hover:shadow-md transition-shadow"
          >
            <!-- Stars -->
            <div class="flex gap-1 mb-4">
              <svg v-for="i in t.rating" :key="i" class="w-4 h-4 text-orange-400" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
              </svg>
            </div>
            <p class="text-gray-500 text-sm leading-relaxed mb-5 italic">"{{ t.text }}"</p>
            <div class="flex items-center gap-3">
              <img :src="t.avatar" :alt="t.name" class="w-10 h-10 rounded-full object-cover"/>
              <div>
                <p class="font-bold text-gray-800 text-sm">{{ t.name }}</p>
                <p class="text-xs text-gray-400">{{ t.role }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ── Partners ── -->
    <section class="py-12 bg-white border-t border-gray-100">
      <div class="max-w-7xl mx-auto px-4">
        <div ref="partnerRef" class="au-fade-up">
          <p class="text-green-500 text-xs font-bold tracking-widest uppercase mb-2">OUR PARTNERS</p>
          <h2 class="text-2xl font-bold text-gray-900 mb-8">We're going to become Partners for the Long Run.</h2>
          <div class="flex flex-wrap items-center gap-8 md:gap-16">
            <!-- Partner logos as text placeholders -->
            <span class="text-2xl font-bold text-gray-300 hover:text-gray-500 transition-colors cursor-pointer">Forbes</span>
            <span class="text-2xl font-bold text-gray-300 hover:text-gray-500 transition-colors cursor-pointer">Techcrunch</span>
            <span class="text-2xl font-bold text-gray-300 hover:text-gray-500 transition-colors cursor-pointer">Bloomberg</span>
            <span class="text-2xl font-bold text-gray-300 hover:text-gray-500 transition-colors cursor-pointer">monat</span>
            <span class="text-2xl font-bold text-gray-300 hover:text-gray-500 transition-colors cursor-pointer">Financier</span>
          </div>
        </div>
      </div>
    </section>

    <!-- ── Our Agents ── -->
    <OurAgents />

    <!-- ── Android App ── -->
    <Andriod />

  </div>
</template>

<style scoped>
/* Hero zoom in */
.au-hero {
  animation: auHeroIn 0.9s cubic-bezier(0.4,0,0.2,1) both;
}
@keyframes auHeroIn {
  from { opacity: 0; transform: scale(1.04); }
  to   { opacity: 1; transform: scale(1); }
}

/* Fade up */
.au-fade-up {
  opacity: 0;
  transform: translateY(40px);
  transition: opacity 0.75s ease, transform 0.75s ease;
}
.au-fade-up.au-visible { opacity: 1; transform: translateY(0); }

/* Stagger children from LEFT — smooth */
.au-stagger > * {
  opacity: 0;
  transform: translateX(-70px);
  transition: opacity 0.8s cubic-bezier(0.4, 0, 0.2, 1),
              transform 0.8s cubic-bezier(0.4, 0, 0.2, 1);
  will-change: opacity, transform;
}
.au-stagger.au-visible > *:nth-child(1) { transition-delay: 0.05s;  opacity: 1; transform: translateX(0); }
.au-stagger.au-visible > *:nth-child(2) { transition-delay: 0.22s;  opacity: 1; transform: translateX(0); }
.au-stagger.au-visible > *:nth-child(3) { transition-delay: 0.39s;  opacity: 1; transform: translateX(0); }

/* CTA banner fade */
.au-banner {
  opacity: 0;
  transition: opacity 0.8s ease;
}
.au-banner.au-visible { opacity: 1; }

/* Stats count up feel */
.au-stats {
  opacity: 0;
  transform: translateY(30px);
  transition: opacity 0.7s ease, transform 0.7s ease;
}
.au-stats.au-visible { opacity: 1; transform: translateY(0); }
</style>
