import { createApp } from 'vue'
import './style.css'
import App from './App.vue'
import router from './router'
import './assets/tailwind.css'
// Import Bootstrap CSS
// import 'bootstrap/dist/css/bootstrap.min.css'

// Import Bootstrap JS (optional, needed for dropdowns, modals, etc.)
// import 'bootstrap/dist/js/bootstrap.bundle.min.js'

createApp(App).use(router).mount('#app')
