import './assets/main.css'
import 'bootstrap/dist/css/bootstrap.min.css'
import { createRouter, createWebHistory } from 'vue-router'
import { routes, checkAuth } from './routes.js'
import { store } from './components/store/index.js'

const router = createRouter({
    history: createWebHistory(),
    routes,
    scrollBehavior(to, from, savedPosition) {
        return { top: 0 }
    }
})

router.beforeEach(async (to, from) => {
    await checkAuth()
})

import { createApp } from 'vue'
import App from './App.vue'

const app = createApp(App)

// 1. ATTACH ROUTER AND STORE FIRST
app.use(router)
app.use(store)

// 2. MOUNT TO DOM LAST
app.mount('#app')

import 'bootstrap/dist/js/bootstrap.bundle.min.js'

