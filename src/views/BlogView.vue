<script setup>
import { ref, onMounted } from "vue";
import { RouterLink } from "vue-router";

const searchQuery = ref("");
const commentForm = ref({ name: "", email: "", subject: "", message: "" });
const newsletter = ref("");

const tags = [
  "Real Estate",
  "Investment",
  "Luxury",
  "Rental",
  "Tips",
  "Market",
];

const categories = [
  { label: "Apartment", count: 12 },
  { label: "Architecture", count: 8 },
  { label: "Interior", count: 15 },
  { label: "Real Estate", count: 21 },
];

const recentPosts = [
  {
    id: 1,
    title: "Best interior design idea for your home",
    date: "April 10, 2020",
    image:
      "https://images.unsplash.com/photo-1560448204-603b3fc33ddc?w=100&q=80",
  },
  {
    id: 2,
    title: "A digital prescription for the industry",
    date: "April 08, 2020",
    image:
      "https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?w=100&q=80",
  },
  {
    id: 3,
    title: "Strategic & commercial approach with ideas",
    date: "April 06, 2020",
    image:
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=100&q=80",
  },
];

const archives = [
  { label: "November 2022", count: 5 },
  { label: "November 2021", count: 8 },
  { label: "November 2020", count: 12 },
  { label: "November 2019", count: 7 },
];

const comments = [
  {
    id: 1,
    name: "Rebeka Dawson",
    date: "April 10, 2020",
    avatar: "https://randomuser.me/api/portraits/women/44.jpg",
    text: "Lorem ipsum dolor sit amet consectetur adipisicing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua enim.",
  },
  {
    id: 2,
    name: "Elizabeth Morrison",
    date: "April 12, 2020",
    avatar: "https://randomuser.me/api/portraits/women/68.jpg",
    text: "Lorem ipsum dolor sit amet consectetur adipisicing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua enim.",
  },
  {
    id: 3,
    name: "Benedict Pemberton",
    date: "April 14, 2020",
    avatar: "https://randomuser.me/api/portraits/men/32.jpg",
    text: "Lorem ipsum dolor sit amet consectetur adipisicing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua enim.",
  },
];

function submitComment() {
  console.log("Comment:", commentForm.value);
}
function subscribe() {
  console.log("Newsletter:", newsletter.value);
}

// Animations
const mainRef = ref(null);
const sideRef = ref(null);

onMounted(() => {
  const io = new IntersectionObserver(
    (entries) =>
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("bv-visible");
          io.unobserve(e.target);
        }
      }),
    { threshold: 0.08 },
  );
  [mainRef, sideRef].forEach((r) => {
    if (r.value) io.observe(r.value);
  });
});
</script>

<template>
  <div>
    <!-- ── Hero Banner ── -->
    <div
      class="relative h-40 md:h-56 bg-cover bg-center flex items-center justify-center"
      style="
        background-image: url(&quot;https://azim.commonsupport.com/Realshed/assets/images/background/page-title-5.jpg&quot;);
      "
    >
      <div class="absolute inset-0 bg-black/55"></div>
      <div class="relative text-center text-white">
        <h1 class="text-3xl md:text-4xl font-bold mb-2">Blog Details</h1>
        <p class="text-sm text-gray-300 flex items-center justify-center gap-1">
          <RouterLink to="/" class="hover:text-green-400 transition-colors"
            >Home</RouterLink
          >
          <span>&rsaquo;</span>
          <span>Blog</span>
        </p>
      </div>
    </div>

    <!-- ── Main Content ── -->
    <section class="py-12 bg-white">
      <div class="max-w-7xl mx-auto px-4">
        <div class="flex flex-col lg:flex-row gap-10">
          <!-- ── Left: Article ── -->
          <div ref="mainRef" class="bv-left flex-1 min-w-0">
            <!-- Featured image -->
            <div class="rounded-xl overflow-hidden mb-6">
              <img
                src="https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&q=80"
                alt="Blog post"
                class="w-full h-64 md:h-80 object-cover"
              />
            </div>

            <!-- Meta -->
            <div class="flex items-center gap-3 mb-3">
              <span
                class="bg-orange-400 text-white text-xs font-bold px-3 py-1 rounded"
                >FEATURED</span
              >
              <span class="text-xs text-gray-400">Lisa Brown</span>
              <span class="text-xs text-gray-300">·</span>
              <span class="text-xs text-gray-400">April 10, 2020</span>
            </div>

            <!-- Title -->
            <h2
              class="text-2xl md:text-3xl font-bold text-gray-900 mb-4 leading-snug"
            >
              Including Animation In Your Design System.
            </h2>

            <!-- Body text -->
            <p class="text-gray-500 text-sm leading-relaxed mb-4">
              Lorem ipsum dolor sit amet consectetur adipisicing elit sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua enim ad
              minim veniam quis nostrud exercitation ullamco laboris nisi ut
              aliquip ex ea commodo consequat duis aute irure dolor in
              reprehenderit.
            </p>
            <p class="text-gray-500 text-sm leading-relaxed mb-6">
              Excepteur sint occaecat cupidatat non proident sunt in culpa qui
              officia deserunt mollit anim id est laborum sed ut perspiciatis
              unde omnis iste natus error sit voluptatem accusantium doloremque
              laudantium.
            </p>

            <!-- Blockquote -->
            <blockquote
              class="border-1-4 border-green-500 bg-green-50 px-6 py-4 rounded-r-xl mb-6"
            >
              <p class="text-gray-600 text-sm italic leading-relaxed">
                "There will be the universe, auto resolved more definite
                reference appears and is challenged as we contemplate consequat
                nisl."
              </p>
            </blockquote>

            <p class="text-gray-500 text-sm leading-relaxed mb-8">
              Lorem ipsum dolor sit amet consectetur adipisicing elit sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua enim ad
              minim veniam quis nostrud exercitation ullamco laboris.
            </p>

            <!-- Tags -->
            <div
              class="flex flex-wrap items-center gap-2 mb-10 pb-6 border-b border-gray-100"
            >
              <span class="text-sm font-semibold text-gray-700 mr-1"
                >Tags:</span
              >
              <span
                v-for="tag in tags"
                :key="tag"
                class="text-xs border border-gray-200 text-gray-500 px-3 py-1 rounded hover:border-green-500 hover:text-green-500 cursor-pointer transition-colors"
                >{{ tag }}</span
              >
            </div>

            <!-- Comments -->
            <div class="mb-10">
              <h3 class="text-lg font-bold text-gray-900 mb-6">
                {{ comments.length }} Comments
              </h3>

              <div class="space-y-6">
                <div
                  v-for="comment in comments"
                  :key="comment.id"
                  class="flex gap-4"
                >
                  <img
                    :src="comment.avatar"
                    :alt="comment.name"
                    class="w-12 h-12 rounded-full object-cover flex-shrink-0"
                  />
                  <div class="flex-1">
                    <div class="flex items-center justify-between mb-1">
                      <p class="font-bold text-gray-800 text-sm">
                        {{ comment.name }}
                      </p>
                      <span class="text-xs text-gray-400">{{
                        comment.date
                      }}</span>
                    </div>
                    <p class="text-gray-500 text-sm leading-relaxed mb-2">
                      {{ comment.text }}
                    </p>
                    <button
                      class="text-xs text-green-500 hover:text-green-600 font-semibold transition-colors"
                    >
                      Reply
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <!-- Leave a Comment -->
            <div>
              <h3 class="text-lg font-bold text-gray-900 mb-6">
                Leave a Comment
              </h3>
              <form @submit.prevent="submitComment" class="space-y-4">
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    v-model="commentForm.name"
                    type="text"
                    placeholder="Your name"
                    class="w-full border border-gray-200 rounded-md px-4 py-3 text-sm placeholder-gray-400 focus:outline-none focus:border-green-500 transition-colors"
                  />
                  <input
                    v-model="commentForm.email"
                    type="email"
                    placeholder="Your email"
                    class="w-full border border-gray-200 rounded-md px-4 py-3 text-sm placeholder-gray-400 focus:outline-none focus:border-green-500 transition-colors"
                  />
                </div>
                <input
                  v-model="commentForm.subject"
                  type="text"
                  placeholder="Subject"
                  class="w-full border border-gray-200 rounded-md px-4 py-3 text-sm placeholder-gray-400 focus:outline-none focus:border-green-500 transition-colors"
                />
                <textarea
                  v-model="commentForm.message"
                  rows="5"
                  placeholder="Your message"
                  class="w-full border border-gray-200 rounded-md px-4 py-3 text-sm placeholder-gray-400 focus:outline-none focus:border-green-500 transition-colors resize-none"
                ></textarea>
                <button
                  type="submit"
                  class="bg-green-500 hover:bg-green-600 text-white font-semibold px-8 py-3 rounded-md text-sm transition-colors"
                >
                  Submit Now
                </button>
              </form>
            </div>
          </div>

          <!-- ── Right: Sidebar ── -->
          <div
            ref="sideRef"
            class="bv-right w-full lg:w-72 flex-shrink-0 space-y-8"
          >
            <!-- Search -->
            <div>
              <h4 class="font-bold text-gray-800 text-sm mb-3">Search</h4>
              <div class="flex">
                <input
                  v-model="searchQuery"
                  type="text"
                  placeholder="Search..."
                  class="flex-1 border border-gray-200 rounded-l-md px-4 py-2.5 text-sm placeholder-gray-400 focus:outline-none focus:border-green-500 transition-colors"
                />
                <button
                  class="bg-green-500 hover:bg-green-600 text-white px-4 rounded-r-md transition-colors"
                >
                  <svg
                    class="w-4 h-4"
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
                </button>
              </div>
            </div>

            <!-- Follow Us -->
            <div>
              <h4 class="font-bold text-gray-800 text-sm mb-3">
                Follow Us On:
              </h4>
              <div class="flex items-center gap-2">
                <a
                  href="#"
                  class="w-9 h-9 rounded-full bg-blue-600 flex items-center justify-center text-white hover:opacity-80 transition-opacity"
                >
                  <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path
                      d="M22 12c0-5.522-4.477-10-10-10S2 6.478 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987H7.898V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z"
                    />
                  </svg>
                </a>
                <a
                  href="#"
                  class="w-9 h-9 rounded-full bg-sky-500 flex items-center justify-center text-white hover:opacity-80 transition-opacity"
                >
                  <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path
                      d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84"
                    />
                  </svg>
                </a>
                <a
                  href="#"
                  class="w-9 h-9 rounded-full bg-red-500 flex items-center justify-center text-white hover:opacity-80 transition-opacity"
                >
                  <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path
                      d="M12.545 10.239v3.821h5.445c-.712 2.315-2.647 3.972-5.445 3.972a6.033 6.033 0 110-12.064c1.498 0 2.866.549 3.921 1.453l2.814-2.814A9.969 9.969 0 0012.545 2C7.021 2 2.543 6.477 2.543 12s4.478 10 10.002 10c8.396 0 10.249-7.85 9.426-11.748l-9.426-.013z"
                    />
                  </svg>
                </a>
                <a
                  href="#"
                  class="w-9 h-9 rounded-full bg-blue-800 flex items-center justify-center text-white hover:opacity-80 transition-opacity"
                >
                  <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path
                      d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z"
                    />
                    <circle cx="4" cy="4" r="2" />
                  </svg>
                </a>
              </div>
            </div>

            <!-- Category -->
            <div>
              <h4 class="font-bold text-gray-800 text-sm mb-3">Category</h4>
              <ul class="space-y-2">
                <li
                  v-for="cat in categories"
                  :key="cat.label"
                  class="flex items-center justify-between py-2 border-b border-gray-100 cursor-pointer hover:text-green-500 transition-colors group"
                >
                  <span
                    class="flex items-center gap-2 text-sm text-gray-600 group-hover:text-green-500"
                  >
                    <svg
                      class="w-3 h-3 text-green-500"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M9 5l7 7-7 7" />
                    </svg>
                    {{ cat.label }}
                  </span>
                  <span class="text-xs text-gray-400">({{ cat.count }})</span>
                </li>
              </ul>
            </div>

            <!-- Recent Posts -->
            <div>
              <h4 class="font-bold text-gray-800 text-sm mb-3">Recent Posts</h4>
              <div class="space-y-4">
                <div
                  v-for="post in recentPosts"
                  :key="post.id"
                  class="flex gap-3 cursor-pointer group"
                >
                  <img
                    :src="post.image"
                    :alt="post.title"
                    class="w-16 h-16 rounded-lg object-cover flex-shrink-0"
                  />
                  <div>
                    <p
                      class="text-sm text-gray-700 font-medium leading-snug group-hover:text-green-500 transition-colors"
                    >
                      {{ post.title }}
                    </p>
                    <p class="text-xs text-gray-400 mt-1">{{ post.date }}</p>
                  </div>
                </div>
              </div>
            </div>

            <!-- Archives -->
            <div>
              <h4 class="font-bold text-gray-800 text-sm mb-3">Archives</h4>
              <ul class="space-y-2">
                <li
                  v-for="arch in archives"
                  :key="arch.label"
                  class="flex items-center justify-between py-2 border-b border-gray-100 cursor-pointer hover:text-green-500 transition-colors group"
                >
                  <span
                    class="flex items-center gap-2 text-sm text-gray-600 group-hover:text-green-500"
                  >
                    <svg
                      class="w-3 h-3 text-green-500"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2.5"
                      viewBox="0 0 24 24"
                    >
                      <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        d="M9 5l7 7-7 7"
                      />
                    </svg>
                    {{ arch.label }}
                  </span>
                  <span class="text-xs text-gray-400">({{ arch.count }})</span>
                </li>
              </ul>
            </div>

            <!-- Popular Tags -->
            <div>
              <h4 class="font-bold text-gray-800 text-sm mb-3">Popular Tags</h4>
              <div class="flex flex-wrap gap-2">
                <span
                  v-for="tag in tags"
                  :key="tag"
                  class="text-xs border border-gray-200 text-gray-500 px-3 py-1.5 rounded cursor-pointer hover:bg-green-500 hover:text-white hover:border-green-500 transition-colors"
                  >{{ tag }}</span
                >
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ── Newsletter ── -->
    <section class="relative bg-green-500 py-12 overflow-hidden">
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
.bv-left {
  opacity: 0;
  transform: translateX(-40px);
  transition:
    opacity 0.75s cubic-bezier(0.4, 0, 0.2, 1),
    transform 0.75s cubic-bezier(0.4, 0, 0.2, 1);
}
.bv-left.bv-visible {
  opacity: 1;
  transform: translateX(0);
}

.bv-right {
  opacity: 0;
  transform: translateX(40px);
  transition:
    opacity 0.75s cubic-bezier(0.4, 0, 0.2, 1) 0.15s,
    transform 0.75s cubic-bezier(0.4, 0, 0.2, 1) 0.15s;
}
.bv-right.bv-visible {
  opacity: 1;
  transform: translateX(0);
}
</style>
