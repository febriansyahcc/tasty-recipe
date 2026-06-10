import './assets/main.css'
import 'bootstrap/dist/css/bootstrap.min.css'
import { createRouter, createWebHistory } from 'vue-router'
import { routes } from './routes.js'

const router = createRouter({
    history: createWebHistory(),
    routes,
    scrollBehavior(to, from, savedPosition) {
        return { top: 0 }
    }
})

import { createApp } from 'vue'
import App from './App.vue'

const app = createApp(App)

// 1. ATTACH ROUTER FIRST
app.use(router) 

// 2. MOUNT TO DOM LAST
app.mount('#app') 
import 'bootstrap/dist/js/bootstrap.bundle.min.js'
