import { createApp } from 'vue';// 引入 createApp 模块
import App from './App.vue';// 引入 App 组件
import router from './router';// 引入 router模块
// 添加 Element Plus 引入
import ElementPlus from 'element-plus';// 引入 Element Plus 模块
import 'element-plus/dist/index.css';// 引入 Element Plus 样式

const app = createApp(App);// 创建 App 实例

// 添加 Element Plus 注册
app.use(ElementPlus);// 注册 Element Plus 插件
app.use(router);// 注册路由模块
app.mount('#app');// 挂载 App 实例到 DOM
