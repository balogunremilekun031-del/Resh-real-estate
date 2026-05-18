<script setup>
const places = [
  {
    id: 1,
    city: 'Los Angeles',
    properties: 10,
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=600&q=80',
  },
  {
    id: 2,
    city: 'San Francisco',
    properties: 8,
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&q=80',
  },
  {
    id: 3,
    city: 'Las Vegas',
    properties: 29,
    image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&q=80',
  },
  {
    id: 4,
    city: 'New York City',
    properties: 5,
    image: 'https://images.unsplash.com/photo-1560448204-603b3fc33ddc?w=600&q=80',
  },
  {
    id: 5,
    city: 'Miami Beach',
    properties: 14,
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=600&q=80',
  },
]
</script>

<template>
  <section class="py-16 bg-white">
    <div class="max-w-7xl mx-auto px-4">

      <!-- Section Header -->
      <div class="text-center mb-12 reveal">
        <p class="text-green-500 text-sm font-bold tracking-widest uppercase mb-2">TOP PLACES</p>
        <h2 class="text-4xl font-bold text-gray-900 mb-4">Most Popular Places</h2>
        <p class="text-gray-400 max-w-xl mx-auto text-sm leading-relaxed">
          Lorem ipsum dolor sit amet consectetur adipisicing sed do eiusmod tempor incididunt
          labore dolore magna aliqua enim.
        </p>
      </div>

      <!-- Masonry Grid -->
      <div class="grid grid-cols-3 grid-rows-2 gap-4 h-[600px] stagger-children reveal">

        <!-- Col 1: tall single image spanning both rows -->
        <div class="row-span-2 relative rounded-2xl overflow-hidden group cursor-pointer">
          <img
            :src="places[0].image"
            :alt="places[0].city"
            class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div class="absolute bottom-4 left-4 right-4 bg-white rounded-xl px-4 py-3 shadow">
            <p class="font-bold text-gray-900 text-base">{{ places[0].city }}</p>
            <p class="text-gray-400 text-sm">{{ String(places[0].properties).padStart(2, '0') }} Properties</p>
          </div>
        </div>

        <!-- Col 2 top -->
        <div class="relative rounded-2xl overflow-hidden group cursor-pointer">
          <img
            :src="places[1].image"
            :alt="places[1].city"
            class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div class="absolute bottom-4 left-4 right-4 bg-white rounded-xl px-4 py-3 shadow">
            <p class="font-bold text-gray-900 text-base">{{ places[1].city }}</p>
            <p class="text-gray-400 text-sm">{{ String(places[1].properties).padStart(2, '0') }} Properties</p>
          </div>
        </div>

        <!-- Col 3 top -->
        <div class="relative rounded-2xl overflow-hidden group cursor-pointer">
          <img
            :src="places[2].image"
            :alt="places[2].city"
            class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div class="absolute bottom-4 left-4 right-4 bg-white rounded-xl px-4 py-3 shadow">
            <p class="font-bold text-gray-900 text-base">{{ places[2].city }}</p>
            <p class="text-gray-400 text-sm">{{ String(places[2].properties).padStart(2, '0') }} Properties</p>
          </div>
        </div>

        <!-- Col 2 bottom -->
        <div class="relative rounded-2xl overflow-hidden group cursor-pointer">
          <img
            :src="places[3].image"
            :alt="places[3].city"
            class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div class="absolute bottom-4 left-4 right-4 bg-white rounded-xl px-4 py-3 shadow">
            <p class="font-bold text-gray-900 text-base">{{ places[3].city }}</p>
            <p class="text-gray-400 text-sm">{{ String(places[3].properties).padStart(2, '0') }} Properties</p>
          </div>
        </div>

        <!-- Col 3 bottom -->
        <div class="relative rounded-2xl overflow-hidden group cursor-pointer">
          <img
            :src="places[4].image"
            :alt="places[4].city"
            class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div class="absolute bottom-4 left-4 right-4 bg-white rounded-xl px-4 py-3 shadow">
            <p class="font-bold text-gray-900 text-base">{{ places[4].city }}</p>
            <p class="text-gray-400 text-sm">{{ String(places[4].properties).padStart(2, '0') }} Properties</p>
          </div>
        </div>

      </div>
    </div>
  </section>
</template>
