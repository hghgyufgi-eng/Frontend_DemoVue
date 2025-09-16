Demo1s Vue 组件

## 简介
Demo1s 是一个基于 Vue.js 和 Element Plus 的增删改查（CRUD）功能组件。它提供了表格数据展示、分页、新增、编辑和删除功能，适用于管理后台或数据操作场景。

## 功能特性

### 数据展示与分页
- 使用 **Element Plus 表格组件** 展示数据。
- 支持分页功能，用户可以调整每页显示条数或切换页码。

### 增删改查操作
- **新增**：通过弹窗表单提交新数据。
- **编辑**：点击表格中的编辑按钮，弹出表单并填充当前行数据进行修改。
- **删除**：支持单行删除和批量删除操作。

### 用户交互优化
- 提供加载状态提示，避免用户在数据加载时误操作。
- 删除操作需二次确认，确保用户操作安全性。

### 样式美化
- 使用自定义样式提升按钮和表格的视觉效果。
- 按钮添加动态阴影和悬停效果，提升用户体验。

## 快速开始

### 1. 环境依赖
确保已安装以下依赖：

```
npm install vue@next element-plus axios
```

### 2. 引入组件
在主文件（如 main.js 或 main.ts）中引入 Element Plus 和样式：

```
import { createApp } from 'vue';
import App from './App.vue';
import ElementPlus from 'element-plus';
import 'element-plus/dist/index.css';

const app = createApp(App);
app.use(ElementPlus);
app.mount('#app');
```

### 3. 配置 API
在 src/api/EFcoreDemo1.js 中配置后端接口路径。例如：

```
import axios from 'axios';

const request = axios.create({
  baseURL: 'http://your-api-domain.com/api',
  timeout: 5000,
});

export function getDemos() {
  return request.get('/Demo1/GetDemos');
}

export function addDemo(data) {
  return request.post('/Demo1/AddDemo', data);
}

export function editDemo(id, data) {
  return request.put(`/Demo1/EditDemo/${id}`, data);
}

export function deleteDemo(id) {
  return request.delete(`/Demo1/DeleteDemo/${id}`);
}
```

### 4. 使用组件
在需要使用的页面中引入 Demo1s 组件：

```
<template>
  <Demo1s />
</template>

<script>
import Demo1s from '@/components/Demo1s.vue';

export default {
  components: { Demo1s },
};
</script>
```

## 功能实现说明

### 数据加载
- 方法：loadData
- 调用后端接口获取数据，并将其存储在 tableData 中。
- 分页逻辑通过计算属性 pagedData 实现。

### 新增功能
- 方法：handleAdd
- 打开新增弹窗，清空表单数据。
- 提交时调用 addDemo 接口将数据发送到后端。

### 编辑功能
- 方法：handleEdit
- 根据当前行数据填充表单。
- 提交时调用 editDemo 接口更新数据。

### 删除功能
- 方法：handleDelete
- 用户点击删除按钮后，弹出确认框。
- 确认后调用 deleteDemo 接口删除指定 ID 的数据。

## 目录结构

```
src/
├── api/
│   └── EFcoreDemo1.js          # 后端接口封装
├── components/
│   └── Demo1s.vue              # 主组件文件
├── App.vue                     # 主应用入口
└── main.js                     # 应用初始化
```

## 注意事项

### 后端接口匹配

确保后端接口路径和方法与前端代码一致。
如果接口路径或参数格式有差异，请修改 src/api/EFcoreDemo1.js 中的相关方法。

### 错误处理

前端已对常见错误进行了捕获和提示，但建议后端返回详细的错误信息以便调试。

### 样式调整

自定义样式位于 Demo1s.vue 的 <style scoped> 部分，可根据需求进一步调整。

## 贡献指南

欢迎提交 Issue 或 PR！如果您发现任何问题或希望改进功能，请按照以下步骤操作：

1. Fork 本仓库。
2. 创建您的分支 (git checkout -b feature/YourFeatureName)。
3. 提交更改 (git commit -m 'Add some feature')。
4. 推送分支 (git push origin feature/YourFeatureName)。
5. 提交 Pull Request。

## 许可证

本项目采用 MIT 许可证。详情请参阅 LICENSE 文件。
