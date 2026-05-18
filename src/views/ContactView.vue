<script setup>
import { ref, onMounted } from "vue";
import { RouterLink } from "vue-router";
import ContactgetInTouch from "../components/sections/ContactgetInTouch.vue";

const form = ref({ name: "", email: "", phone: "", subject: "", message: "" });
const newsletter = ref("");

function sendMessage() {
  console.log("Form submitted:", form.value);
}
function subscribe() {
  console.log("Newsletter:", newsletter.value);
}

// ── Animations ──
const heroRef = ref(null);
const touchRef = ref(null);
const card1Ref = ref(null);
const card2Ref = ref(null);
const card3Ref = ref(null);
const formRef = ref(null);
const mapRef = ref(null);
const newsletterRef = ref(null);

onMounted(() => {
  const io = new IntersectionObserver(
    (entries) =>
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("cv-visible");
          io.unobserve(e.target);
        }
      }),
    { threshold: 0.12, rootMargin: "0px 0px -30px 0px" },
  );

  [
    heroRef,
    touchRef,
    card1Ref,
    card2Ref,
    card3Ref,
    formRef,
    mapRef,
    newsletterRef,
  ].forEach((r) => {
    if (r.value) io.observe(r.value);
  });
});
</script>

<template>
  <div>
    <!-- ── Hero Banner ── -->
    <div
      ref="heroRef"
      class="cv-hero relative h-48 md:h-64 bg-cover bg-center flex items-center justify-center"
      style="
        background-image: url(&quot;https://azim.commonsupport.com/Realshed/assets/images/background/page-title.jpg&quot;);
      "
    >
      <div class="absolute inset-0 bg-black/55"></div>
      <div class="relative text-center text-white">
        <h1 class="text-3xl md:text-4xl font-bold mb-2">Contact Us</h1>
        <p class="text-sm text-gray-300 flex items-center justify-center gap-1">
          <RouterLink to="/" class="hover:text-green-400 transition-colors"
            >Home</RouterLink
          >
          <span>&rsaquo;</span>
          <span>Contact Us</span>
        </p>
      </div>
    </div>

    <!-- ── Get In Touch section ── -->
    <ContactgetInTouch />

    <!-- ── Contact Form + Map ── -->

    <section class="py-14 bg-green-50">
      <div class="max-w-6xl mx-auto px-4">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
          <!-- Form -->
          <div ref="formRef" class="cv-slide-left">
            <p
              class="text-green-500 text-xs font-bold tracking-widest uppercase mb-1"
            >
              CONTACT
            </p>
            <h2 class="text-3xl font-bold text-gray-900 mb-8">Contact Us</h2>

            <form @submit.prevent="sendMessage" class="space-y-5">
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <input
                  v-model="form.name"
                  type="text"
                  placeholder="Your Name"
                  class="w-full border-b border-gray-300 bg-transparent py-2 text-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:border-green-500 transition-colors"
                />
                <input
                  v-model="form.email"
                  type="email"
                  placeholder="Email address"
                  class="w-full border-b border-gray-300 bg-transparent py-2 text-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:border-green-500 transition-colors"
                />
              </div>
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <input
                  v-model="form.phone"
                  type="tel"
                  placeholder="Phone"
                  class="w-full border-b border-gray-300 bg-transparent py-2 text-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:border-green-500 transition-colors"
                />
                <input
                  v-model="form.subject"
                  type="text"
                  placeholder="Subject"
                  class="w-full border-b border-gray-300 bg-transparent py-2 text-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:border-green-500 transition-colors"
                />
              </div>
              <textarea
                v-model="form.message"
                rows="4"
                placeholder="Message"
                class="w-full border-b border-gray-300 bg-transparent py-2 text-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:border-green-500 transition-colors resize-none"
              ></textarea>
              <button
                type="submit"
                class="bg-green-500 hover:bg-green-600 text-white font-semibold px-8 py-3 rounded-md text-sm transition-colors"
              >
                Send Message
              </button>
            </form>
          </div>

          <!-- Map -->
          <div
            ref="mapRef"
            class="cv-slide-right rounded-xl overflow-hidden shadow-lg min-h-[320px] md:min-h-[460px]"
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d193595.15830869428!2d-74.11976397304603!3d40.69766374874431!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c24fa5d33f083b%3A0xc80b8f06e177fe62!2sNew%20York%2C%20NY%2C%20USA!5e0!3m2!1sen!2s!4v1620000000000!5m2!1sen!2s"
              width="100%"
              height="100%"
              style="border: 0; min-height: 320px"
              allowfullscreen=""
              loading="lazy"
              referrerpolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>
      </div>
    </section>

    <!-- ── Newsletter ── -->
    <section
      ref="newsletterRef"
      class="cv-newsletter relative bg-green-500 py-12 overflow-hidden"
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
          <rect x="150" y="50" width="45" height="70" />
          <rect x="550" y="35" width="55" height="85" />
          <rect x="613" y="20" width="65" height="100" />
          <rect x="1100" y="30" width="60" height="90" />
          <rect x="1168" y="50" width="48" height="70" />
          <rect x="1224" y="25" width="55" height="95" />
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
/* ── Hero: zoom + fade in on load ── */
.cv-hero {
  animation: cvHeroIn 1s cubic-bezier(0.4, 0, 0.2, 1) both;
}
@keyframes cvHeroIn {
  from {
    opacity: 0;
    transform: scale(1.04);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
}

/* ── Section header: fade up ── */
.cv-fade-up {
  opacity: 0;
  transform: translateY(30px);
  transition:
    opacity 0.7s ease,
    transform 0.7s ease;
}
.cv-fade-up.cv-visible {
  opacity: 1;
  transform: translateY(0);
}

/* ── Info cards: slide from sides + up ── */
.cv-card-left {
  opacity: 0;
  transform: translateX(-40px);
  transition:
    opacity 0.65s ease 0.05s,
    transform 0.65s ease 0.05s;
}
.cv-card-left.cv-visible {
  opacity: 1;
  transform: translateX(0);
}

.cv-card-up {
  opacity: 0;
  transform: translateY(40px);
  transition:
    opacity 0.65s ease 0.2s,
    transform 0.65s ease 0.2s;
}
.cv-card-up.cv-visible {
  opacity: 1;
  transform: translateY(0);
}

.cv-card-right {
  opacity: 0;
  transform: translateX(40px);
  transition:
    opacity 0.65s ease 0.35s,
    transform 0.65s ease 0.35s;
}
.cv-card-right.cv-visible {
  opacity: 1;
  transform: translateX(0);
}

/* ── Form: slide from left ── */
.cv-slide-left {
  opacity: 0;
  transform: translateX(-50px);
  transition:
    opacity 0.75s cubic-bezier(0.4, 0, 0.2, 1),
    transform 0.75s cubic-bezier(0.4, 0, 0.2, 1);
}
.cv-slide-left.cv-visible {
  opacity: 1;
  transform: translateX(0);
}

/* ── Map: slide from right ── */
.cv-slide-right {
  opacity: 0;
  transform: translateX(50px);
  transition:
    opacity 0.75s cubic-bezier(0.4, 0, 0.2, 1) 0.15s,
    transform 0.75s cubic-bezier(0.4, 0, 0.2, 1) 0.15s;
}
.cv-slide-right.cv-visible {
  opacity: 1;
  transform: translateX(0);
}

/* ── Newsletter: fade up with scale ── */
.cv-newsletter {
  opacity: 0;
  transform: translateY(30px) scale(0.98);
  transition:
    opacity 0.7s ease,
    transform 0.7s ease;
}
.cv-newsletter.cv-visible {
  opacity: 1;
  transform: translateY(0) scale(1);
}
</style>
