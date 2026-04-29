import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import './style.css'
import { useLanguage } from './store/language'

const { initLang } = useLanguage()
initLang()

const app = createApp(App)
app.use(router)
app.mount('#app')