<script setup>
import { ref } from "vue";
import { RouterLink } from "vue-router";

const testimonials = [
  {
    id: 1,
    name: "Rebeka Dawson",
    role: "Instructor",
    avatar: "https://randomuser.me/api/portraits/men/32.jpg",
    quote:
      "Our goal each day is to ensure that our residents' needs are not only met but exceeded. To make that happen we are committed to providing an environment in which residents can enjoy.",
  },
  {
    id: 2,
    name: "Marc Kenneth",
    role: "Founder CEO",
    avatar: "https://randomuser.me/api/portraits/women/44.jpg",
    quote:
      "Our goal each day is to ensure that our residents' needs are not only met but exceeded. To make that happen we are committed to providing an environment in which residents can enjoy.",
  },
  {
    id: 3,
    name: "Sarah Johnson",
    role: "Real Estate Agent",
    avatar: "https://randomuser.me/api/portraits/women/68.jpg",
    quote:
      "Our goal each day is to ensure that our residents' needs are not only met but exceeded. To make that happen we are committed to providing an environment in which residents can enjoy.",
  },
];

const current = ref(0);
const direction = ref("next");
const animating = ref(false);

function go(dir) {
  if (animating.value) return;
  direction.value = dir;
  animating.value = true;
  setTimeout(() => {
    current.value =
      dir === "next"
        ? (current.value + 1) % testimonials.length
        : (current.value - 1 + testimonials.length) % testimonials.length;
    animating.value = false;
  }, 350);
}

const reasons = [
  {
    label: "Excellent Reputation",
    desc: "Lorem ipsum dolor sit consectetur sed eiusm tempor.",
    color: "text-orange-400",
    icon: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" stroke="currentColor" stroke-width="1.3" viewBox="0 0 64 64" class="w-12 h-12">
      <rect x="8" y="28" width="48" height="30" rx="2"/>
      <path stroke-linecap="round" stroke-linejoin="round" d="M8 28L32 8l24 20"/>
      <rect x="22" y="38" width="8" height="10" rx="1"/>
      <rect x="34" y="38" width="8" height="10" rx="1"/>
      <path d="M16 36h6M42 36h6"/>
    </svg>`,
  },
  {
    label: "Best Local Agents",
    desc: "Lorem ipsum dolor sit consectetur sed eiusm tempor.",
    color: "text-green-400",
    icon: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" stroke="currentColor" stroke-width="1.3" viewBox="0 0 64 64" class="w-12 h-12">
      <circle cx="32" cy="18" r="10"/>
      <path stroke-linecap="round" d="M12 56c0-11 9-20 20-20s20 9 20 20"/>
      <circle cx="50" cy="22" r="6"/>
      <path stroke-linecap="round" d="M56 42c0-6-2.7-10-6-10"/>
      <path stroke-linecap="round" d="M38 30l4 4-4 4M42 34h6"/>
    </svg>`,
  },
  {
    label: "Personalized Service",
    desc: "Lorem ipsum dolor sit consectetur sed eiusm tempor.",
    color: "text-red-400",
    icon: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" stroke="currentColor" stroke-width="1.3" viewBox="0 0 64 64" class="w-12 h-12">
      <path stroke-linecap="round" stroke-linejoin="round" d="M10 40l10-6 8 4 8-8 8 4 8-6"/>
      <rect x="8" y="20" width="20" height="20" rx="2"/>
      <path stroke-linecap="round" d="M14 30h8M14 34h5"/>
      <path stroke-linecap="round" stroke-linejoin="round" d="M36 44c0-4 3-7 7-7s7 3 7 7v8H36v-8z"/>
      <circle cx="43" cy="34" r="4"/>
    </svg>`,
  },
];
</script>

<template>
  <!-- ── Testimonials ── -->
  <section class="relative py-20 pb-28 bg-green-50 overflow-hidden">
    <!-- Subtle topo pattern overlay -->
    <div
      class="absolute inset-0 opacity-10 pointer-events-none"
      style="
        background-image: repeating-radial-gradient(
          circle at 50% 50%,
          transparent 0,
          transparent 40px,
          rgba(0, 0, 0, 0.03) 40px,
          rgba(0, 0, 0, 0.03) 41px
        );
      "
    ></div>

    <!-- Prev arrow -->
    <button
      @click="go('prev')"
      class="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white border border-gray-200 rounded flex items-center justify-center text-gray-400 hover:text-green-500 hover:border-green-400 transition-colors shadow-sm z-10"
    >
      <svg
        class="w-4 h-4"
        fill="none"
        stroke="currentColor"
        stroke-width="2.5"
        viewBox="0 0 24 24"
      >
        <path
          stroke-linecap="round"
          stroke-linejoin="round"
          d="M15 19l-7-7 7-7"
        />
      </svg>
    </button>

    <!-- Next arrow -->
    <button
      @click="go('next')"
      class="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white border border-gray-200 rounded flex items-center justify-center text-gray-400 hover:text-green-500 hover:border-green-400 transition-colors shadow-sm z-10"
    >
      <svg
        class="w-4 h-4"
        fill="none"
        stroke="currentColor"
        stroke-width="2.5"
        viewBox="0 0 24 24"
      >
        <path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7" />
      </svg>
    </button>

    <div class="max-w-2xl mx-auto px-12 text-center">
      <!-- Header -->
      <p
        class="text-green-500 text-sm font-bold tracking-widest uppercase mb-2 reveal"
      >
        TESTIMONIALS
      </p>
      <h2 class="text-3xl font-bold text-gray-900 mb-10 reveal delay-100">
        What They Say About Us
      </h2>

      <!-- Slide content -->
      <div
        class="transition-all duration-350"
        :style="{
          transform: animating
            ? direction === 'next'
              ? 'translateX(40px)'
              : 'translateX(-40px)'
            : 'translateX(0)',
          opacity: animating ? 0 : 1,
          transition: 'transform 0.35s ease, opacity 0.35s ease',
        }"
      >
        <!-- Avatar with quote badge -->
        <div class="relative inline-block mb-6">
          <div
            class="w-20 h-20 rounded-full overflow-hidden border-4 border-blue-100 mx-auto"
          >
            <img
              :src="testimonials[current].avatar"
              :alt="testimonials[current].name"
              class="w-full h-full object-cover"
            />
          </div>
          <!-- Orange quote badge -->
          <span
            class="absolute bottom-0 right-0 w-7 h-7 bg-orange-400 rounded-full flex items-center justify-center"
          >
            <svg
              class="w-3.5 h-3.5 text-white"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                d="M4.583 17.321C3.553 16.227 3 15 3 13.011c0-3.5 2.457-6.637 6.03-8.188l.893 1.378c-3.335 1.804-3.987 4.145-4.247 5.621.537-.278 1.24-.375 1.929-.311 1.804.167 3.226 1.648 3.226 3.489a3.5 3.5 0 01-3.5 3.5c-1.073 0-2.099-.49-2.748-1.179zm10 0C13.553 16.227 13 15 13 13.011c0-3.5 2.457-6.637 6.03-8.188l.893 1.378c-3.335 1.804-3.987 4.145-4.247 5.621.537-.278 1.24-.375 1.929-.311 1.804.167 3.226 1.648 3.226 3.489a3.5 3.5 0 01-3.5 3.5c-1.073 0-2.099-.49-2.748-1.179z"
              />
            </svg>
          </span>
        </div>

        <!-- Quote text -->
        <p class="text-gray-600 text-base leading-relaxed mb-6 italic">
          "{{ testimonials[current].quote }}"
        </p>

        <!-- Name & role -->
        <p class="text-green-500 font-bold text-base">
          {{ testimonials[current].name }}
        </p>
        <p class="text-gray-400 text-sm">{{ testimonials[current].role }}</p>
      </div>

      <!-- Dots -->
      <div class="flex justify-center gap-2 mt-8">
        <button
          v-for="(t, i) in testimonials"
          :key="t.id"
          @click="current = i"
          class="w-2.5 h-2.5 rounded-full transition-colors"
          :class="i === current ? 'bg-green-500' : 'bg-gray-300'"
        />
      </div>
    </div>
  </section>

  <!-- ── Why Choose Us ── -->
  <section class="relative z-10 pb-16">
    <div class="max-w-5xl mx-auto px-4 -mt-16">
      <div
        class="bg-gray-900 rounded-2xl px-5 py-8 md:px-10 md:py-12 shadow-2xl"
      >
        <!-- Header row -->
        <div
          class="flex flex-col md:flex-row md:items-center md:justify-between mb-10"
        >
          <div>
            <p
              class="text-green-500 text-sm font-bold tracking-widest uppercase mb-1"
            >
              WHY CHOOSE US?
            </p>
            <h2 class="text-3xl font-bold text-white">Reasons To Choose Us</h2>
          </div>
          <RouterLink to="/categories"
            ><button
              class="mt-4 md:mt-0 bg-green-500 hover:bg-green-600 text-white font-semibold px-8 py-3 rounded-md text-sm transition-colors"
            >
              All Categories
            </button>
          </RouterLink>
        </div>

        <!-- Divider -->
        <div class="border-t border-gray-700 mb-10"></div>

        <!-- Reason cards -->
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8 stagger-children">
          <div v-for="reason in reasons" :key="reason.label" class="relative">
            <!-- Icon with faded circle behind -->
            <div class="relative inline-block mb-5">
              <div
                class="absolute -top-2 -right-2 w-10 h-10 rounded-full bg-gray-700 opacity-60"
              ></div>
              <div :class="reason.color" v-html="reason.icon"></div>
            </div>

            <h3 class="text-white font-bold text-base mb-2">
              {{ reason.label }}
            </h3>
            <p class="text-gray-400 text-sm leading-relaxed">
              {{ reason.desc }}
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
