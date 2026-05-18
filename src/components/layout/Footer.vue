<script setup>
const topNews = [
  {
    id: 1,
    image: 'https://images.unsplash.com/photo-1560448204-603b3fc33ddc?w=100&q=80',
    title: 'The Added Value Social Worker',
    date: 'Mar 25, 2020',
  },
  {
    id: 2,
    image: 'https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?w=100&q=80',
    title: 'Ways to Increase Trust',
    date: 'Mar 24, 2020',
  },
]
</script>

<template>
  <footer class="bg-gray-950 text-gray-400 pt-14 pb-6">
    <div class="max-w-7xl mx-auto px-4">

      <!-- Top grid -->
      <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10 mb-12">

        <!-- About -->
        <div>
          <h4 class="text-white font-bold text-base mb-4">About</h4>
          <p class="text-sm leading-relaxed mb-5">
            Lorem ipsum dolor sit amet consectetur ullamcorper sed autem tempor in
            uldicunt ut placerat aliqua enim ad minim veniam.
          </p>
          <p class="text-sm leading-relaxed">
            Duis nostrud exercita laboris nisi ut aliquip commodo.
          </p>
        </div>

        <!-- Services -->
        <div>
          <h4 class="text-white font-bold text-base mb-4">Services</h4>
          <ul class="space-y-2 text-sm">
            <li><a href="#" class="hover:text-green-400 transition-colors">About Us</a></li>
            <li><a href="#" class="hover:text-green-400 transition-colors">Listing</a></li>
            <li><a href="#" class="hover:text-green-400 transition-colors">How it Works</a></li>
            <li><a href="#" class="hover:text-green-400 transition-colors">Our Services</a></li>
            <li><a href="#" class="hover:text-green-400 transition-colors">Our Blog</a></li>
            <li><a href="#" class="hover:text-green-400 transition-colors">Contact Us</a></li>
          </ul>
        </div>

        <!-- Top News -->
        <div>
          <h4 class="text-white font-bold text-base mb-4">Top News</h4>
          <div class="space-y-4">
            <div
              v-for="news in topNews"
              :key="news.id"
              class="flex items-start gap-3"
            >
              <img
                :src="news.image"
                :alt="news.title"
                class="w-14 h-14 rounded-lg object-cover flex-shrink-0"
              />
              <div>
                <p class="text-sm text-gray-300 leading-snug mb-1 hover:text-green-400 cursor-pointer transition-colors">
                  {{ news.title }}
                </p>
                <p class="text-xs text-gray-500">{{ news.date }}</p>
              </div>
            </div>
          </div>
        </div>

        <!-- Contacts -->
        <div>
          <h4 class="text-white font-bold text-base mb-4">Contacts</h4>
          <ul class="space-y-3 text-sm">
            <li class="flex items-start gap-2">
              <svg class="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" d="M17.657 16.657L13.414 20.9a2 2 0 01-2.828 0L6.343 16.657a8 8 0 1111.314 0z"/>
                <path stroke-linecap="round" stroke-linejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/>
              </svg>
              <span>Flat 20, Reynolds Neck, New Mateoville, NY 10012</span>
            </li>
            <li class="flex items-center gap-2">
              <svg class="w-4 h-4 text-green-500 flex-shrink-0" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 8V5z"/>
              </svg>
              <a href="tel:+13205673407" class="hover:text-green-400 transition-colors">+(320) 567-3407</a>
            </li>
            <li class="flex items-center gap-2">
              <svg class="w-4 h-4 text-green-500 flex-shrink-0" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
              </svg>
              <a href="mailto:info@example.com" class="hover:text-green-400 transition-colors">info@example.com</a>
            </li>
          </ul>
        </div>

      </div>

      <!-- Divider -->
      <div class="border-t border-gray-800 pt-6 flex flex-col md:flex-row items-center justify-between gap-4">

        <!-- Copyright -->
        <p class="text-xs text-gray-500">Re$h © 2021 All Right Reserved</p>

        <!-- Logo center -->
        <div class="flex flex-col items-center gap-1">
          <div class="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center">
            <svg class="w-5 h-5 text-white" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M3 9.75L12 3l9 6.75V21H3V9.75z"/>
              <path stroke-linecap="round" stroke-linejoin="round" d="M9 21V12h6v9"/>
            </svg>
          </div>
          <span class="text-white font-bold text-sm">Re$h</span>
        </div>

        <!-- Links -->
        <div class="flex items-center gap-4 text-xs text-gray-500">
          <a href="#" class="hover:text-green-400 transition-colors">Terms of Service</a>
          <span>|</span>
          <a href="#" class="hover:text-green-400 transition-colors">Privacy Policy</a>
        </div>

      </div>
    </div>
  </footer>
</template>
