<script setup>
import { ref } from "vue";
import { RouterLink } from "vue-router";

const navLinks = [
  {
    label: "Home",
    href: "/",
  },

  // {
  //   label: 'Listing',
  //   href: '#',
  //   children: [
  //     { label: 'Grid Listing', href: '#' },
  //     { label: 'List Listing', href: '#' },
  //   ],
  // },
  {
    label: "Property",
    href: "#",
    children: [
      { label: "Property Detail", href: "/property-grid" },
      { label: "Property List", href: "/property-list" },
      { label: "Add Property", href: "#" },
    ],
  },
  {
    label: "Pages",
    href: "#",
    children: [
      { label: "About Us", href: "/about" },
      { label: "FAQ", href: "/faq" },
      { label: "Pricing", href: "/pricing" },
      { label: "Categories", href: "/categories" },
      { label: "Our Services", href: "/services" },
    ],
  },
  {
    label: "Agency",
    href: "/agents",
  },
  {
    label: "Blog",
    href: "/blog",
  },
  {
    label: "Contact",
    href: "/contact",
  },
];

const openDropdown = ref(null);
const mobileMenuOpen = ref(false);

function toggleDropdown(label) {
  openDropdown.value = openDropdown.value === label ? null : label;
}

function closeDropdown() {
  openDropdown.value = null;
}
</script>

<template>
  <!-- Top Bar -->
  <div class="bg-gray-900 text-gray-300 text-sm py-2 px-4 hidden md:block">
    <div class="max-w-7xl mx-auto flex items-center justify-between">
      <!-- Left info -->
      <div class="flex items-center gap-6">
        <span class="flex items-center gap-1">
          <svg
            class="w-4 h-4 text-green-500"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            viewBox="0 0 24 24"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M17.657 16.657L13.414 20.9a2 2 0 01-2.828 0L6.343 16.657a8 8 0 1111.314 0z"
            />
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
            />
          </svg>
          Discover St, New York, NY 10012, USA
        </span>
        <span class="flex items-center gap-1">
          <svg
            class="w-4 h-4 text-green-500"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            viewBox="0 0 24 24"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
          Mon - Sat 9.00 - 18.00
        </span>
        <span class="flex items-center gap-1">
          <svg
            class="w-4 h-4 text-green-500"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            viewBox="0 0 24 24"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 8V5z"
            />
          </svg>
          +251-235-3256
        </span>
      </div>

      <!-- Right: social + sign in -->
      <div class="flex items-center gap-4">
        <a href="#" class="hover:text-white transition-colors">
          <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
            <path
              d="M22 12c0-5.522-4.477-10-10-10S2 6.478 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987H7.898V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z"
            />
          </svg>
        </a>
        <a href="#" class="hover:text-white transition-colors">
          <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
            <path
              d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84"
            />
          </svg>
        </a>
        <a href="#" class="hover:text-white transition-colors">
          <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
            <path
              d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2zm-1 14.5v-5H9V9.5h2V8c0-2 1.5-3 3-3 .854 0 1.612.064 2 .1V7h-1.5c-.5 0-1 .5-1 1v1.5H15l-.5 2h-2V16.5h-1.5z"
            />
          </svg>
        </a>
        <a href="#" class="hover:text-white transition-colors">
          <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
            <path
              d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.69a8.18 8.18 0 004.78 1.52V6.76a4.85 4.85 0 01-1.01-.07z"
            />
          </svg>
        </a>

        <span class="border-l border-gray-600 h-4 mx-1"></span>

        <a
          href="/signin"
          class="flex items-center gap-1 hover:text-white transition-colors"
        >
          <svg
            class="w-4 h-4 text-green-500"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            viewBox="0 0 24 24"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
            />
          </svg>
          Sign In
        </a>
      </div>
    </div>
  </div>

  <!-- Main Navbar -->
  <header class="bg-white shadow-sm sticky top-0 z-50">
    <div class="max-w-7xl mx-auto px-4 flex items-center justify-between h-16">
      <!-- Logo -->
      <a href="#" class="flex items-center gap-2">
        <div
          class="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center"
        >
          <svg
            class="w-6 h-6 text-white"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            viewBox="0 0 24 24"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M3 9.75L12 3l9 6.75V21H3V9.75z"
            />
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M9 21V12h6v9"
            />
          </svg>
        </div>
        <div class="leading-tight">
          <span class="block font-bold text-gray-900 text-lg">Re$h</span>
          <span class="block text-xs text-gray-400">Real Estate Center.</span>
        </div>
      </a>

      <!-- Desktop Nav Links -->
      <nav class="hidden md:flex items-center gap-1">
        <div
          v-for="link in navLinks"
          :key="link.label"
          class="relative"
          @mouseenter="link.children ? (openDropdown = link.label) : null"
          @mouseleave="closeDropdown"
        >
          <RouterLink
            :to="link.href"
            class="flex items-center gap-1 px-3 py-2 text-sm font-medium transition-colors"
            :class="
              link.active
                ? 'text-green-500 border-b-2 border-green-500'
                : 'text-gray-700 hover:text-green-500'
            "
          >
            {{ link.label }}
            <svg
              v-if="link.children"
              class="w-3.5 h-3.5 mt-0.5"
              fill="none"
              stroke="currentColor"
              stroke-width="2.5"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="M19 9l-7 7-7-7"
              />
            </svg>
          </RouterLink>

          <!-- Dropdown -->
          <div
            v-if="link.children && openDropdown === link.label"
            class="absolute top-full left-0 mt-1 w-44 bg-white border border-gray-100 rounded-lg shadow-lg py-1 z-50"
          >
            <RouterLink
              v-for="child in link.children"
              :key="child.label"
              :to="child.href"
              class="block px-4 py-2 text-sm text-gray-700 hover:bg-green-50 hover:text-green-600 transition-colors"
              @click="closeDropdown"
            >
              {{ child.label }}
            </RouterLink>
          </div>
        </div>
      </nav>

      <!-- Mobile menu button -->
      <button
        class="md:hidden p-2 rounded-md text-gray-600 hover:text-green-500 hover:bg-gray-100 transition-colors"
        @click="mobileMenuOpen = !mobileMenuOpen"
        aria-label="Toggle menu"
      >
        <svg
          v-if="!mobileMenuOpen"
          class="w-6 h-6"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          viewBox="0 0 24 24"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            d="M4 6h16M4 12h16M4 18h16"
          />
        </svg>
        <svg
          v-else
          class="w-6 h-6"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          viewBox="0 0 24 24"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            d="M6 18L18 6M6 6l12 12"
          />
        </svg>
      </button>
    </div>

    <!-- Mobile Menu -->
    <div
      v-if="mobileMenuOpen"
      class="md:hidden border-t border-gray-100 bg-white px-4 pb-4"
    >
      <div v-for="link in navLinks" :key="link.label" class="py-1">
        <button
          class="w-full flex items-center justify-between py-2 text-sm font-medium text-gray-700 hover:text-green-500 transition-colors"
          :class="link.active ? 'text-green-500' : ''"
          @click="link.children ? toggleDropdown(link.label) : null"
        >
          {{ link.label }}
          <svg
            v-if="link.children"
            class="w-4 h-4 transition-transform"
            :class="openDropdown === link.label ? 'rotate-180' : ''"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            viewBox="0 0 24 24"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M19 9l-7 7-7-7"
            />
          </svg>
        </button>
        <div
          v-if="link.children && openDropdown === link.label"
          class="pl-4 border-l-2 border-green-100 mt-1 space-y-1"
        >
          <RouterLink
            v-for="child in link.children"
            :key="child.label"
            :to="child.href"
            class="block py-1.5 text-sm text-gray-600 hover:text-green-500 transition-colors"
            @click="mobileMenuOpen = false"
          >
            {{ child.label }}
          </RouterLink>
        </div>
      </div>

      <div class="mt-3 pt-3 border-t border-gray-100">
        <RouterLink
          to="/signin"
          class="flex items-center gap-2 text-sm text-gray-700 hover:text-green-500 transition-colors"
          @click="mobileMenuOpen = false"
        >
          <svg
            class="w-4 h-4 text-green-500"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            viewBox="0 0 24 24"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
            />
          </svg>
          Sign In
        </RouterLink>
      </div>
    </div>
  </header>
</template>
