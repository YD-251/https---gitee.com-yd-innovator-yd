import { createApp } from 'vue'
import ElementPlus from 'element-plus' // 引入Element Plus
import 'element-plus/dist/index.css' // 引入Element Plus样式
import router from './router' // 引入刚才写的路由
import App from './App.vue'

const app = createApp(App)
app.use(ElementPlus) // 注册Element Plus
app.use(router) // 注册路由
app.mount('#app') // 挂载到#app节点