<script setup>
import { ref, onMounted } from 'vue'

const articles = [
  {
    id: 1,
    image: 'https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?w=600&q=80',
    title: 'Including Animation In Your Design System',
    author: { name: 'Eva Brown', avatar: 'https://randomuser.me/api/portraits/women/44.jpg' },
    date: 'April 10, 2020',
    desc: 'Lorem ipsum dolor sit amet consectetur adipisicing sed.',
  },
  {
    id: 2,
    image: 'https://images.unsplash.com/photo-1560520653-9e0e4c89eb11?w=600&q=80',
    title: 'Taking The Pattern Library To The Next Level',
    author: { name: 'George Clooney', avatar: 'https://randomuser.me/api/portraits/men/32.jpg' },
    date: 'April 09, 2020',
    desc: 'Lorem ipsum dolor sit amet consectetur adipisicing sed.',
  },
  {
    id: 3,
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&q=80',
    title: 'How New Font Technologies Will Improve The Web',
    author: { name: 'Simon Baker', avatar: 'https://randomuser.me/api/portraits/men/68.jpg' },
    date: 'April 26, 2020',
    desc: 'Lorem ipsum dolor sit amet consectetur adipisicing sed.',
  },
]

const headerRef = ref(null)
const cardRefs = ref([])

onMounted(() => {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible')
          observer.unobserve(entry.target)
        }
      })
    },
    { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
  )

  if (headerRef.value) observer.observe(headerRef.value)
  cardRefs.value.forEach((el) => { if (el) observer.observe(el) })
})
</script>

<template>
  <section class="py-16 bg-white overflow-hidden">
    <div class="max-w-7xl mx-auto px-4">

      <!-- Header -->
      <div ref="headerRef" class="text-center mb-12 article-header">
        <p class="text-green-500 text-sm font-bold tracking-widest uppercase mb-2">NEWS & ARTICLE</p>
        <h2 class="text-4xl font-bold text-gray-900 mb-4">Stay Update With Re$h</h2>
        <p class="text-gray-400 max-w-xl mx-auto text-sm leading-relaxed">
          Lorem ipsum dolor sit amet consectetur adipisicing sed do eiusmod tempor incididunt
          labore dolore magna aliqua enim.
        </p>
      </div>

      <!-- Cards -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div
          v-for="(article, index) in articles"
          :key="article.id"
          :ref="el => cardRefs[index] = el"
          class="article-card bg-white border border-gray-100 rounded-xl overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300"
          :style="{ '--delay': `${index * 0.15}s` }"
        >
          <!-- Image -->
          <div class="relative overflow-hidden">
            <img
              :src="article.image"
              :alt="article.title"
              class="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <span class="absolute top-3 left-3 bg-orange-400 text-white text-xs font-bold px-3 py-1 rounded">
              FEATURED
            </span>
          </div>

          <!-- Body -->
          <div class="p-5">
            <h3 class="font-bold text-gray-900 text-base mb-3 leading-snug">{{ article.title }}</h3>

            <!-- Author + date -->
            <div class="flex items-center gap-2 mb-3">
              <img
                :src="article.author.avatar"
                :alt="article.author.name"
                class="w-7 h-7 rounded-full object-cover"
              />
              <span class="text-xs text-gray-500 font-medium">{{ article.author.name }}</span>
              <span class="text-gray-300 text-xs">·</span>
              <span class="text-xs text-gray-400">{{ article.date }}</span>
            </div>

            <p class="text-gray-400 text-sm leading-relaxed mb-4">{{ article.desc }}</p>

            <button class="text-sm text-gray-600 border border-gray-200 px-4 py-2 rounded hover:border-green-500 hover:text-green-500 transition-colors">
              See Details
            </button>
          </div>
        </div>
      </div>

    </div>
  </section>
</template>

<style scoped>
/* ── Header: fade + slide up ── */
.article-header {
  opacity: 0;
  transform: translateY(30px);
  transition: opacity 0.7s ease, transform 0.7s ease;
}
.article-header.visible {
  opacity: 1;
  transform: translateY(0);
}

/* ── Cards: start hidden, slide up + fade in ── */
.article-card {
  opacity: 0;
  transform: translateY(50px);
  transition:
    opacity 0.65s cubic-bezier(0.4, 0, 0.2, 1) var(--delay, 0s),
    transform 0.65s cubic-bezier(0.4, 0, 0.2, 1) var(--delay, 0s),
    box-shadow 0.3s ease,
    translate 0.3s ease;
}
.article-card.visible {
  opacity: 1;
  transform: translateY(0);
}
</style>
