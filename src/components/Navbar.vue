<template>
  <nav class="bg-white shadow-md fixed top-0 left-0 w-full z-50 pt-5 pb-2">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex justify-between h-16">
        <!-- Logo -->
        <div class="flex-shrink-0 flex items-center">
          <router-link to="/">
            <img src="/logo.png" alt="Logo" class="h-20 w-auto" />
          </router-link>
        </div>

        <!-- Menu Links -->
        <div class="hidden md:flex md:space-x-8 md:items-center">
          <router-link to="/" class="text-gray-700 hover:text-blue-500 px-3 py-2 rounded-md font-medium">Home</router-link>
          <router-link to="/about" class="text-gray-700 hover:text-blue-500 px-3 py-2 rounded-md font-medium">About</router-link>
          <router-link to="/services" class="text-gray-700 hover:text-blue-500 px-3 py-2 rounded-md font-medium">Services</router-link>
          <router-link to="/contact" class="text-gray-700 hover:text-blue-500 px-3 py-2 rounded-md font-medium">Contact</router-link>
        </div>

        <!-- Mobile Menu Button -->
        <div class="flex items-center md:hidden">
          <button @click="isOpen = !isOpen" class="text-gray-700 hover:text-blue-500 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-blue-500">
            <svg v-if="!isOpen" class="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"/>
            </svg>
            <svg v-else class="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
            </svg>
          </button>
        </div>
      </div>
    </div>

    <!-- Mobile Menu -->
    <div v-if="isOpen" class="md:hidden bg-white shadow-md">
      <div class="px-2 pt-2 pb-3 space-y-1 sm:px-3">
        <router-link to="/" class="block text-gray-700 hover:text-blue-500 px-3 py-2 rounded-md font-medium">Home</router-link>
        <router-link to="/about" class="block text-gray-700 hover:text-blue-500 px-3 py-2 rounded-md font-medium">About</router-link>
        <router-link to="/services" class="block text-gray-700 hover:text-blue-500 px-3 py-2 rounded-md font-medium">Services</router-link>
        <router-link to="/contact" class="block text-gray-700 hover:text-blue-500 px-3 py-2 rounded-md font-medium">Contact</router-link>
      </div>
    </div>
  </nav>
</template>

<script setup>
import { ref } from 'vue'

const isOpen = ref(false)
</script>

<style scoped>
/* Ensure content below the navbar is not hidden under it */
body {
  padding-top: 4rem; /* same height as navbar (h-16 = 4rem) */
}
</style>
