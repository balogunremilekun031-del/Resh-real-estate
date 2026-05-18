<script setup>
import { ref, onMounted } from "vue";
import { RouterLink } from "vue-router";
const openIndex = ref(0);
const newsletter = ref("");
const questionForm = ref({ name: "", email: "", message: "" });

const faqs = [
  {
    q: "Do I really need a Realtor when buying a home?",
    a: "Lorem ipsum dolor sit amet consectetur adipisicing do eiusmod tempor incididunt labore dolore magna aliqua enim minim veniam quis nostrud exercitation laboris nisi aliquip ex ea commodo consequat cillum dolore fuga.",
    bullets: ["consectetur elit sed do eiusm", "consectetur elit sed"],
  },
  {
    q: "Can a home depreciate in value?",
    a: "Lorem ipsum dolor sit amet consectetur adipisicing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua enim ad minim veniam.",
    bullets: [],
  },
  {
    q: "Is an older home as good a value as a new home?",
    a: "Lorem ipsum dolor sit amet consectetur adipisicing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    bullets: [],
  },
  {
    q: "Who pays the Realtor fees when buying a home?",
    a: "Lorem ipsum dolor sit amet consectetur adipisicing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua enim.",
    bullets: [],
  },
  {
    q: "How much should I offer the sellers?",
    a: "Lorem ipsum dolor sit amet consectetur adipisicing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    bullets: [],
  },
];

function toggle(i) {
  openIndex.value = openIndex.value === i ? null : i;
}

function sendQuestion() {
  console.log("Question:", questionForm.value);
}
function subscribe() {
  console.log("Newsletter:", newsletter.value);
}

// Animations
const heroRef = ref(null);
const leftRef = ref(null);
const rightRef = ref(null);
const newsRef = ref(null);

onMounted(() => {
  const io = new IntersectionObserver(
    (entries) =>
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("fq-visible");
          io.unobserve(e.target);
        }
      }),
    { threshold: 0.1 },
  );
  [heroRef, leftRef, rightRef, newsRef].forEach((r) => {
    if (r.value) io.observe(r.value);
  });
});
</script>

<template>
  <div>
    <!-- ── Hero Banner ── -->
    <div
      ref="heroRef"
      class="fq-hero relative h-40 md:h-56 bg-cover bg-center flex items-center justify-center"
      style="
        background-image: url(&quot;https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=1200&q=80&quot;);
      "
    >
      <div class="absolute inset-0 bg-black/55"></div>
      <div class="relative text-center text-white">
        <h1 class="text-3xl md:text-4xl font-bold mb-2">
          Frequently Asked Questions
        </h1>
        <p class="text-sm text-gray-300 flex items-center justify-center gap-1">
          <RouterLink to="/" class="hover:text-green-400 transition-colors"
            >Home</RouterLink
          >
          <span>&rsaquo;</span>
          <span>Faq</span>
        </p>
      </div>
    </div>

    <!-- ── FAQ + Form ── -->
    <section class="py-16 bg-white">
      <div class="max-w-7xl mx-auto px-4">
        <div class="flex flex-col lg:flex-row gap-10">
          <!-- ── Left: FAQ Accordion ── -->
          <div ref="leftRef" class="fq-left flex-1 min-w-0">
            <p
              class="text-green-500 text-xs font-bold tracking-widest uppercase mb-2"
            >
              FAQ'S
            </p>
            <h2 class="text-3xl font-bold text-gray-900 mb-3 leading-snug">
              Frequently Asked<br />Questions.
            </h2>
            <p class="text-gray-400 text-sm mb-8 leading-relaxed">
              Lorem ipsum dolor sit amet consectetur adipisicing do eiusmod
              tempor.
            </p>

            <!-- Accordion -->
            <div class="space-y-3">
              <div
                v-for="(faq, i) in faqs"
                :key="i"
                class="border border-gray-100 rounded-xl overflow-hidden"
              >
                <!-- Question row -->
                <button
                  @click="toggle(i)"
                  class="w-full flex items-center justify-between px-5 py-4 text-left transition-colors"
                  :class="
                    openIndex === i ? 'bg-white' : 'bg-white hover:bg-gray-50'
                  "
                >
                  <span
                    class="text-sm font-semibold transition-colors"
                    :class="
                      openIndex === i ? 'text-green-500' : 'text-gray-700'
                    "
                    >{{ faq.q }}</span
                  >
                  <span
                    class="ml-4 flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center transition-colors"
                    :class="
                      openIndex === i
                        ? 'bg-green-500 text-white'
                        : 'bg-gray-100 text-gray-400'
                    "
                  >
                    <svg
                      class="w-3 h-3 transition-transform duration-300"
                      :class="openIndex === i ? 'rotate-45' : ''"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2.5"
                      viewBox="0 0 24 24"
                    >
                      <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        d="M12 5v14M5 12h14"
                      />
                    </svg>
                  </span>
                </button>

                <!-- Answer panel -->
                <div
                  class="overflow-hidden transition-all duration-400 ease-in-out"
                  :style="
                    openIndex === i
                      ? 'max-height: 400px; opacity: 1;'
                      : 'max-height: 0; opacity: 0;'
                  "
                >
                  <div class="px-5 pb-5 pt-1">
                    <p class="text-gray-500 text-sm leading-relaxed mb-3">
                      {{ faq.a }}
                    </p>
                    <ul v-if="faq.bullets.length" class="space-y-1">
                      <li
                        v-for="b in faq.bullets"
                        :key="b"
                        class="flex items-center gap-2 text-sm text-gray-500"
                      >
                        <svg
                          class="w-3 h-3 text-green-500 flex-shrink-0"
                          fill="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path d="M9 5l7 7-7 7" />
                        </svg>
                        {{ b }}
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- ── Right: Ask a Question Form ── -->
          <div ref="rightRef" class="fq-right w-full lg:w-80 flex-shrink-0">
            <div class="border border-gray-100 rounded-xl p-7 shadow-sm">
              <p
                class="text-green-500 text-xs font-bold tracking-widest uppercase mb-2"
              >
                SUBMIT QUESTION
              </p>
              <h3 class="text-xl font-bold text-gray-900 mb-6 leading-snug">
                Ask Your Valuable Questions
              </h3>

              <form @submit.prevent="sendQuestion" class="space-y-4">
                <input
                  v-model="questionForm.name"
                  type="text"
                  placeholder="Your Name"
                  class="w-full border border-gray-200 rounded-md px-4 py-3 text-sm placeholder-gray-400 focus:outline-none focus:border-green-500 transition-colors"
                />
                <input
                  v-model="questionForm.email"
                  type="email"
                  placeholder="Your Email"
                  class="w-full border border-gray-200 rounded-md px-4 py-3 text-sm placeholder-gray-400 focus:outline-none focus:border-green-500 transition-colors"
                />
                <textarea
                  v-model="questionForm.message"
                  rows="5"
                  placeholder="Your message"
                  class="w-full border border-gray-200 rounded-md px-4 py-3 text-sm placeholder-gray-400 focus:outline-none focus:border-green-500 transition-colors resize-none"
                ></textarea>
                <button
                  type="submit"
                  class="w-full bg-green-500 hover:bg-green-600 text-white font-semibold py-3 rounded-md text-sm transition-colors"
                >
                  Send Now
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ── Newsletter ── -->
    <section
      ref="newsRef"
      class="fq-news relative bg-green-500 py-12 overflow-hidden"
    >
      <div class="absolute inset-0 opacity-10 pointer-events-none">
        <svg
          viewBox="0 0 1440 120"
          class="w-full h-full"
          fill="none"
          stroke="white"
          stroke-width="1"
          preserveAspectRatio="xMidYMax slice"
        >
          <rect x="0" y="60" width="40" height="60" />
          <rect x="48" y="40" width="50" height="80" />
          <rect x="106" y="30" width="38" height="90" />
          <rect x="613" y="20" width="65" height="100" />
          <rect x="1100" y="30" width="60" height="90" />
          <rect x="1287" y="45" width="70" height="75" />
        </svg>
      </div>
      <div
        class="relative max-w-6xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-6"
      >
        <div class="text-white max-w-md">
          <span
            class="inline-block bg-orange-400 text-white text-xs font-bold px-3 py-1 rounded mb-3 tracking-widest uppercase"
            >SUBSCRIBE</span
          >
          <h2 class="text-xl md:text-2xl font-bold leading-snug">
            Sign Up To Our Newsletter To Get The Latest News And Offers.
          </h2>
        </div>
        <form
          @submit.prevent="subscribe"
          class="flex w-full md:w-auto gap-0 max-w-md"
        >
          <input
            v-model="newsletter"
            type="email"
            placeholder="Enter your email"
            class="flex-1 px-5 py-3 text-sm text-gray-700 bg-white focus:outline-none rounded-l-md"
          />
          <button
            type="submit"
            class="bg-gray-900 hover:bg-gray-800 text-white font-semibold px-6 py-3 text-sm transition-colors rounded-r-md whitespace-nowrap"
          >
            Subscribe Now
          </button>
        </form>
      </div>
    </section>
  </div>
</template>

<style scoped>
/* Hero zoom in */
.fq-hero {
  animation: fqHeroIn 0.9s cubic-bezier(0.4, 0, 0.2, 1) both;
}
@keyframes fqHeroIn {
  from {
    opacity: 0;
    transform: scale(1.04);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
}

/* Left accordion: slide from left */
.fq-left {
  opacity: 0;
  transform: translateX(-60px);
  transition:
    opacity 0.8s cubic-bezier(0.4, 0, 0.2, 1),
    transform 0.8s cubic-bezier(0.4, 0, 0.2, 1);
  will-change: opacity, transform;
}
.fq-left.fq-visible {
  opacity: 1;
  transform: translateX(0);
}

/* Right form: slide from right */
.fq-right {
  opacity: 0;
  transform: translateX(60px);
  transition:
    opacity 0.8s cubic-bezier(0.4, 0, 0.2, 1) 0.15s,
    transform 0.8s cubic-bezier(0.4, 0, 0.2, 1) 0.15s;
  will-change: opacity, transform;
}
.fq-right.fq-visible {
  opacity: 1;
  transform: translateX(0);
}

/* Newsletter fade up */
.fq-news {
  opacity: 0;
  transform: translateY(30px);
  transition:
    opacity 0.7s ease,
    transform 0.7s ease;
}
.fq-news.fq-visible {
  opacity: 1;
  transform: translateY(0);
}

/* Accordion answer smooth expand */
.overflow-hidden {
  transition:
    max-height 0.4s cubic-bezier(0.4, 0, 0.2, 1),
    opacity 0.4s cubic-bezier(0.4, 0, 0.2, 1);
}
</style>
