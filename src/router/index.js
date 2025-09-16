import { createRouter, createWebHashHistory } from 'vue-router'// 引入 Vue Router 模块
import Home from '../components/Home.vue'// 引入 Home 组件

const routes = [
  {
    path: '/',
    name: 'Home',
    component: Home,
    meta: { 
      title: '首页',
      icon: 'el-icon-s-home'
    }
  },
  {
    path: '/demo1s',
    name: 'Demo1s',
    component: () => import('../components/Demo1s.vue'),
    meta: { 
      title: 'Demo1管理',
      icon: 'el-icon-document',
      requiresAuth: true
    },
    beforeEnter: (to, from, next) => {
      // 可以在这里添加特定的路由守卫逻辑
      next()
    }
  },
  // 添加系统设置路由
  {
    path: '/settings',
    name: 'Settings',
    component: () => import('../components/Settings.vue'),
    meta: {
      title: '系统设置',
      icon: 'el-icon-setting',
      requiresAuth: true
    }
  }
]

const router = createRouter({
  history: createWebHashHistory(),
  routes
})

export default router
