import './assets/main.css'
import 'bootstrap/dist/css/bootstrap.min.css'
import { createRouter, createWebHistory } from 'vue-router'
import { routes } from './routes.js'

const router = createRouter({
    history: createWebHistory(),
    routes
})

import { createApp } from 'vue'
import App from './App.vue'

createApp(App).use(router)
createApp(App).mount('#app') 
import 'bootstrap/dist/js/bootstrap.bundle.min.js'
