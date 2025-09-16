<template>
  <div id="app">
    <MainLayout>          <!-- 主布局容器 -->
      <router-view />     <!-- 动态路由内容 -->
    </MainLayout>
  </div>
</template>

<script>
import MainLayout from './layouts/MainLayout.vue';

export default {
  name: 'App',
  components: {//注册MainLayout组件
    MainLayout
  }
}
</script>

<style>
#app {
  font-family: Avenir, Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-align: center;
  color: #2c3e50;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

/* 导航栏样式 */
.navbar {
  background-color: #2c3e50;
  color: white;
  padding: 1rem 2rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.nav-brand {
  font-size: 1.5rem;
  font-weight: bold;
}

.nav-menu {
  display: flex;
  list-style: none;
}

.nav-link {
  color: white;
  text-decoration: none;
  margin-left: 1.5rem;
  transition: opacity 0.3s;
}

.nav-link:hover {
  opacity: 0.8;
}

/* 主容器 */
.main-container {
  display: flex;
  flex: 1;
}

/* 侧边栏样式 */
.sidebar {
  width: 250px;
  background-color: #34495e;
  color: white;
  padding: 1rem 0;
}

.sidebar-menu {
  list-style: none;
  padding: 0;
  margin: 0;
}

.sidebar-link {
  display: block;
  color: white;
  text-decoration: none;
  padding: 1rem 2rem;
  transition: background-color 0.3s;
}

.sidebar-link:hover {
  background-color: #2c3e50;
}

/* 主内容区域 */
.main-content {
  flex: 1;
  padding: 2rem;
  background-color: #ecf0f1;
}

/* 页脚样式 */
.footer {
  background-color: #34495e;
  color: white;
  text-align: center;
  padding: 1rem;
}
</style>
