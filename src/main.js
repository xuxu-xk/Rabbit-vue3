import { createApp } from 'vue'
import { createPinia } from 'pinia'
import ElementPlus from 'element-plus'
import piniaPluginPersistedstate from 'pinia-plugin-persistedstate'
import 'element-plus/dist/index.css'
import App from './App.vue'

// 导入路由
import router from './router'

// 引入初始化样式文件
import '@/styles/common.scss'

// 引入懒加载指令组件并注册
import { lazyPluin } from '@/directives'

// 引入全局组件插件
import {componentPlugin} from '@/components/index'

//测试接口函数
// import { getCategory} from './apis/testAPI'
// getCategory().then(res=>{
//     console.log(res)
// })

const app = createApp(App)
const pinia = createPinia()
//注册持久化插件
pinia.use(piniaPluginPersistedstate)

app.use(pinia)
app.use(router)
app.use(ElementPlus)
app.use(lazyPluin)
app.use(componentPlugin)

app.mount('#app')
