<script setup>
</script>

<template>
  <section class="bg-green-500 py-16 overflow-hidden">
    <div class="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-16">

      <!-- Phone mockups -->
      <div class="relative flex items-end justify-center md:justify-start gap-8 flex-shrink-0">
        <!-- Back phone -->
        <div class="phone-float-2 relative w-32 h-56 md:w-48 md:h-80 bg-white rounded-3xl shadow-2xl overflow-hidden border-4 border-white -mr-10 mb-6 z-0">
          <img
            src="https://images.unsplash.com/photo-1560448204-603b3fc33ddc?w=400&q=80"
            alt="App screen"
            class="w-full h-full object-cover"
          />
          <div class="absolute inset-0 bg-white/10"></div>
          <div class="absolute top-4 left-3 right-3 bg-white rounded-lg p-2 shadow">
            <div class="h-2 bg-green-400 rounded w-3/4 mb-1.5"></div>
            <div class="h-2 bg-gray-200 rounded w-1/2"></div>
          </div>
        </div>
        <!-- Front phone -->
        <div class="phone-float-1 relative w-40 h-64 md:w-56 md:h-96 bg-white rounded-3xl shadow-2xl overflow-hidden border-4 border-white z-10">
          <img
            src="https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=400&q=80"
            alt="App screen"
            class="w-full h-full object-cover"
          />
          <div class="absolute inset-0 bg-white/10"></div>
          <div class="absolute top-4 left-3 right-3 bg-white rounded-lg p-2.5 shadow">
            <div class="h-2.5 bg-green-400 rounded w-3/4 mb-2"></div>
            <div class="h-2.5 bg-gray-200 rounded w-1/2"></div>
          </div>
          <div class="absolute bottom-5 left-3 right-3 bg-white/90 rounded-lg p-2.5 shadow">
            <div class="h-2.5 bg-gray-300 rounded w-full mb-1.5"></div>
            <div class="h-2.5 bg-gray-200 rounded w-2/3"></div>
          </div>
        </div>
      </div>

      <!-- Text + buttons -->
      <div class="text-white max-w-lg reveal-right">
        <span class="inline-block bg-orange-400 text-white text-xs font-bold px-3 py-1 rounded mb-5 tracking-widest uppercase">
          DOWNLOAD
        </span>
        <h2 class="text-4xl md:text-5xl font-bold leading-tight mb-4">
          Download Our Android and IOS App for Experience
        </h2>
        <p class="text-green-100 text-base mb-10 leading-relaxed">
          Lorem ipsum dolor sit amet consectetur adipisicing sed do eiusmod tempor incididunt labore dolore magna aliqua enim.
        </p>

        <div class="flex items-center gap-5 flex-wrap">
          <!-- App Store -->
          <a
            href="#"
            class="flex items-center gap-3 bg-black text-white px-6 py-4 rounded-xl hover:bg-gray-900 transition-colors"
          >
            <svg class="w-7 h-7" fill="currentColor" viewBox="0 0 24 24">
              <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
            </svg>
            <div class="leading-tight">
              <p class="text-xs text-gray-400">Download on</p>
              <p class="text-base font-semibold">App Store</p>
            </div>
          </a>

          <!-- Google Play -->
          <a
            href="#"
            class="flex items-center gap-3 bg-black text-white px-6 py-4 rounded-xl hover:bg-gray-900 transition-colors"
          >
            <svg class="w-7 h-7" fill="currentColor" viewBox="0 0 24 24">
              <path d="M3.18 23.76c.3.17.64.24.99.2l12.6-7.27-2.72-2.72-10.87 9.79zM.5 1.4C.19 1.74 0 2.28 0 2.98v18.04c0 .7.19 1.24.51 1.58l.08.08 10.1-10.1v-.24L.58 1.32.5 1.4zM20.49 10.5l-2.72-1.57-3.04 3.04 3.04 3.04 2.74-1.58c.78-.45.78-1.48-.02-1.93zM4.17.24L16.77 7.5l-2.72 2.72L3.18.47c.3-.17.65-.24.99-.23z"/>
            </svg>
            <div class="leading-tight">
              <p class="text-xs text-gray-400">Get it On</p>
              <p class="text-base font-semibold">Google Play</p>
            </div>
          </a>
        </div>
      </div>

    </div>
  </section>
</template>
