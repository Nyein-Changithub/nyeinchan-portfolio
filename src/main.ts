import { createApp } from 'vue'
import App from './App.vue'
import { router } from './router'
import '@fontsource-variable/dm-sans'
import './style.css'
import './styles/soft-ui.css'

createApp(App).use(router).mount('#app')
