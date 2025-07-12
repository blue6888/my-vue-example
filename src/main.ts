import './assets/main.css'

import { createApp } from 'vue'
import { createPinia } from 'pinia'
import { install } from './modules/i18n'

import App from './App.vue'
import router from './router'

const app = createApp(App)

app.use(createPinia())
install(app)
app.use(router)

app.mount('#app')
