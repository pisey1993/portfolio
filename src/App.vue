<template>
  <div>
    <!-- Import Navbar component -->
    <Navbar />

    <!-- Your main content -->
    <router-view />
  </div>
</template>

<script setup>
// Import Navbar component
import Navbar from './components/Navbar.vue'
</script>

<style>
/* Global styles if needed */
</style>
