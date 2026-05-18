<script setup>
import { ref, onMounted } from "vue";
import { RouterLink, useRouter } from "vue-router";

const router = useRouter();

const activeTab = ref("agent");
const agentName = ref("");
const agentEmail = ref("");
const agentPassword = ref("");
const userEmail = ref("");
const userPassword = ref("");
const newsletter = ref("");

const showSuccess = ref(false);

function signIn() {
  showSuccess.value = true;
  setTimeout(() => {
    router.push('/');
  }, 1800);
}

function subscribe() {
  console.log("Newsletter:", newsletter.value);
}

const heroRef = ref(null);
const formRef = ref(null);
const newsRef = ref(null);

onMounted(() => {
  const io = new IntersectionObserver(
    (entries) =>
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("si-visible");
          io.unobserve(e.target);
        }
      }),
    { threshold: 0.1 },
  );
  [heroRef, formRef, newsRef].forEach((r) => {
    if (r.value) io.observe(r.value);
  });
});
</script>

<template>
  <div>
    <!-- ── Success Toast ── -->
    <Transition name="toast">
      <div
        v-if="showSuccess"
        class="fixed top-6 left-1/2 -translate-x-1/2 z-50 bg-green-500 text-white px-8 py-4 rounded-2xl shadow-2xl flex items-center gap-3 max-w-sm w-full mx-4"
      >
        <svg
          class="w-6 h-6 flex-shrink-0"
          fill="none"
          stroke="currentColor"
          stroke-width="2.5"
          viewBox="0 0 24 24"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
        <div>
          <p class="font-bold text-sm">Welcome to Re$h Real Estate Center.</p>
          <p class="text-xs text-green-100 mt-0.5">
            Your account has been successfully logged in!
          </p>
        </div>
      </div>
    </Transition>

    <!-- ── Hero Banner ── -->
    <div
      ref="heroRef"
      class="si-hero relative bg-green-50 py-10 md:py-14 flex items-center justify-center overflow-hidden"
    >
      <div
        class="absolute inset-0 opacity-20 pointer-events-none"
        style="
          background-image: repeating-radial-gradient(
            circle at 50% 50%,
            transparent 0,
            transparent 40px,
            rgba(0, 0, 0, 0.04) 40px,
            rgba(0, 0, 0, 0.04) 41px
          );
        "
      ></div>
      <div class="relative text-center">
        <h1 class="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
          Sign In
        </h1>
        <p class="text-sm text-gray-400 flex items-center justify-center gap-1">
          <RouterLink to="/" class="hover:text-green-500 transition-colors"
            >Home</RouterLink
          >
          <span>&rsaquo;</span>
          <span>Sign In</span>
        </p>
      </div>
    </div>

    <!-- ── Sign In Form ── -->
    <section class="py-14 bg-white">
      <div class="max-w-lg mx-auto px-4">
        <div class="text-center mb-8">
          <p
            class="text-green-500 text-xs font-bold tracking-widest uppercase mb-2"
          >
            SIGN IN
          </p>
          <h2 class="text-3xl font-bold text-gray-900 mb-6">
            Sign In With Re$h
          </h2>

          <!-- Agent / User tabs -->
          <div
            class="inline-flex rounded-md overflow-hidden border border-gray-200"
          >
            <button
              @click="activeTab = 'agent'"
              class="px-8 py-2 text-sm font-semibold transition-colors"
              :class="
                activeTab === 'agent'
                  ? 'bg-green-500 text-white'
                  : 'bg-white text-gray-600 hover:bg-gray-50'
              "
            >
              Agent
            </button>
            <button
              @click="activeTab = 'user'"
              class="px-8 py-2 text-sm font-semibold transition-colors"
              :class="
                activeTab === 'user'
                  ? 'bg-green-500 text-white'
                  : 'bg-white text-gray-600 hover:bg-gray-50'
              "
            >
              User
            </button>
          </div>
        </div>

        <!-- Form card -->
        <div
          ref="formRef"
          class="si-card border border-gray-100 rounded-xl shadow-sm p-8"
        >
          <h3 class="text-base font-bold text-gray-800 mb-6">Sign In</h3>

          <!-- AGENT FORM -->
          <form
            v-if="activeTab === 'agent'"
            @submit.prevent="signIn"
            class="space-y-6"
          >
            <div>
              <label class="block text-sm text-gray-600 mb-2">Agent name</label>
              <input
                v-model="agentName"
                type="text"
                placeholder="Enter your agent name"
                class="w-full border border-gray-200 rounded-md px-4 py-3 text-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:border-green-500 transition-colors"
              />
            </div>
            <div>
              <label class="block text-sm text-gray-600 mb-2"
                >Email address</label
              >
              <input
                v-model="agentEmail"
                type="email"
                placeholder="Enter your email"
                class="w-full border border-gray-200 rounded-md px-4 py-3 text-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:border-green-500 transition-colors"
              />
            </div>
            <div>
              <label class="block text-sm text-gray-600 mb-2">Password</label>
              <input
                v-model="agentPassword"
                type="password"
                placeholder="Enter your password"
                class="w-full border border-gray-200 rounded-md px-4 py-3 text-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:border-green-500 transition-colors"
              />
            </div>
            <router-link to="/"
              ><button
                type="submit"
                class="w-full bg-green-500 hover:bg-green-600 text-white font-semibold py-3 rounded-md text-sm transition-colors"
              >
                Sign In
              </button></router-link
            >
            <p class="text-center text-sm text-gray-400">
              Have not any account?
              <RouterLink
                to="/register"
                class="text-green-500 hover:text-green-600 font-semibold transition-colors"
              >
                Register Now
              </RouterLink>
            </p>
          </form>

          <!-- USER FORM -->
          <form v-else @submit.prevent="signIn" class="space-y-6">
            <div>
              <label class="block text-sm text-gray-600 mb-2"
                >Email address</label
              >
              <input
                v-model="userEmail"
                type="email"
                placeholder="Enter your email"
                class="w-full border border-gray-200 rounded-md px-4 py-3 text-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:border-green-500 transition-colors"
              />
            </div>
            <div>
              <label class="block text-sm text-gray-600 mb-2">Password</label>
              <input
                v-model="userPassword"
                type="password"
                placeholder="Enter your password"
                class="w-full border border-gray-200 rounded-md px-4 py-3 text-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:border-green-500 transition-colors"
              />
            </div>
            <button
              type="submit"
              class="w-full bg-green-500 hover:bg-green-600 text-white font-semibold py-3 rounded-md text-sm transition-colors"
            >
              Sign In
            </button>
            <p class="text-center text-sm text-gray-400">
              Have not any account?
              <RouterLink
                to="/register"
                class="text-green-500 hover:text-green-600 font-semibold transition-colors"
              >
                Register Now
              </RouterLink>
            </p>
          </form>
        </div>
      </div>
    </section>

    <!-- ── Newsletter ── -->
    <section
      ref="newsRef"
      class="si-newsletter relative bg-green-500 py-12 overflow-hidden"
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
.si-hero {
  opacity: 0;
  transform: translateY(-20px);
  transition:
    opacity 0.7s ease,
    transform 0.7s ease;
}
.si-hero.si-visible {
  opacity: 1;
  transform: translateY(0);
}

.si-card {
  opacity: 0;
  transform: translateY(40px) scale(0.97);
  transition:
    opacity 0.7s cubic-bezier(0.4, 0, 0.2, 1) 0.1s,
    transform 0.7s cubic-bezier(0.4, 0, 0.2, 1) 0.1s;
}
.si-card.si-visible {
  opacity: 1;
  transform: translateY(0) scale(1);
}

.si-newsletter {
  opacity: 0;
  transform: translateY(30px);
  transition:
    opacity 0.7s ease,
    transform 0.7s ease;
}
.si-newsletter.si-visible {
  opacity: 1;
  transform: translateY(0);
}

/* Toast */
.toast-enter-active {
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
}
.toast-leave-active {
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}
.toast-enter-from {
  opacity: 0;
  transform: translate(-50%, -20px) scale(0.95);
}
.toast-leave-to {
  opacity: 0;
  transform: translate(-50%, -20px) scale(0.95);
}
</style>
