module.exports = {
  // 配置静态资源目录
  assetsDir: 'assets',

  // 确保 public 文件夹中的资源被正确复制
  publicPath: process.env.NODE_ENV === 'production' ? '/Frontend_DemoVue/' : '/',

  // 其他配置...
};