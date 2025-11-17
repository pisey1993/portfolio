<template>
  <div class="w-full font-sans text-gray-800">
    <!-- Hero Section -->
    <section class="bg-gradient-to-r from-blue-500 to-indigo-600 text-white h-screen flex items-center">
      <div class="w-full px-4 text-center">
        <h1 class="text-5xl md:text-6xl font-bold mb-4">Welcome to My Portfolio</h1>
        <p class="text-lg md:text-xl mb-6">
          I'm a Full-Stack Developer creating modern web applications with Vue.js and Tailwind CSS.
        </p>
        <a href="#projects" class="bg-white text-blue-600 px-6 py-3 rounded-md font-semibold hover:bg-gray-100 transition">
          See My Work
        </a>
      </div>
    </section>

    <!-- About Section -->
    <section id="about" class="w-full py-20 bg-gray-100">
      <div class="w-full px-4 text-center">
        <h2 class="text-4xl font-bold mb-6">About Me</h2>
        <p class="text-lg text-gray-700 leading-relaxed">
          I'm a passionate developer who loves building user-friendly and responsive websites. I specialize in Vue.js, Tailwind CSS, and modern web technologies.
        </p>
      </div>
    </section>

    <!-- Projects Section -->
    <section id="projects" class="w-full py-20 bg-white">
      <div class="w-full px-4">
        <h2 class="text-4xl font-bold text-center mb-12">Projects</h2>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          <div class="bg-gray-100 shadow-md rounded-lg overflow-hidden hover:shadow-xl transition transform hover:-translate-y-1">
            <img src="/default.png" alt="Project 1" class="w-full h-48 object-cover"/>
            <div class="p-4">
              <h3 class="text-2xl font-semibold mb-2">Project One</h3>
              <p class="text-gray-600">A Vue.js project showcasing interactive UI and Tailwind styling.</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Contact Section -->
    <section id="contact" class="w-full py-20 bg-gray-100">
      <div class="w-full px-4 text-center">
        <h2 class="text-4xl font-bold mb-6">Contact Me</h2>
        <p class="text-lg text-gray-700 mb-6">
          Interested in working together? Reach out via email or follow me on social media.
        </p>
        <a href="mailto:pisey@example.com" class="bg-blue-600 text-white px-6 py-3 rounded-md font-semibold hover:bg-blue-700 transition">
          Email Me
        </a>
      </div>
    </section>

    <!-- Footer -->
    <footer class="w-full bg-gray-800 text-white py-6 text-center">
      &copy; 2025 Pisey Portfolio. All rights reserved.
    </footer>
  </div>
</template>

<script>
export default {
  name: "Home"
}
</script>

<style>
/* Ensure body has no margin/padding */
body {
  margin: 0;
  padding: 0;
}
html {
  scroll-behavior: smooth;
}
</style>
