import './assets/main.css'

import { createApp } from 'vue'
import { createPinia } from 'pinia'

import App from './App.vue'
import router from './router'
import { hasPermission } from './directives/permission'

const pinia = createPinia()
const app = createApp(App)

app.use(pinia)
app.use(router)
app.directive('permission', hasPermission)  //注册权限指令  全局指令
app.mount('#app')







