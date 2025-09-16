<template>
  <div id="app">
    <!-- 导航栏 -->
    <nav class="navbar">
      <div class="nav-brand">My Application</div>
      <ul class="nav-menu">
        <li><a href="#" class="nav-link">首页</a></li>
        <li><a href="#" class="nav-link">关于</a></li>
        <li><a href="#" class="nav-link">联系</a></li>
      </ul>
    </nav>
    
    <div class="main-container">
      <!-- 侧边栏 -->
      <aside class="sidebar">
        <ul class="sidebar-menu">
          <li><router-link to="/demo1s" class="sidebar-link">Infos</router-link></li>
          <li><router-link to="/settings" class="sidebar-link">Settings</router-link></li>
        </ul>
      </aside>
      
      <!-- 主页面内容 -->
      <main class="main-content">
        <slot /> <!-- 子组件内容 子组件内容会显示在主页面内容区域-->
      </main>
    </div>
    
    <!-- 页脚 -->
    <footer class="footer">
      <p>&copy; 2023 My Application. All rights reserved.</p>
    </footer>
  </div>
</template>

<script>
export default {
  name: 'MainLayout'
}
</script>

<style scoped>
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
  background-image: url('../assets/dialogBackground.png');

}

/* 侧边栏样式 */
.sidebar {
  position: sticky; /* 修改：从默认静态定位改为黏性定位 */
  top: -1px; /* 新增：滚动到顶部时固定 */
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