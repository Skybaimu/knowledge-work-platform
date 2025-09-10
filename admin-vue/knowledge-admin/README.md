# 知识打工平台 - 管理后台

这是知识打工平台的Vue管理后台，用于管理平台内容、用户、任务和数据统计。

## 技术栈

- Vue 3 (Composition API)
- TypeScript
- Vite
- Tailwind CSS
- shadcn/ui components
- Lucide React icons

## 项目结构

```
src/
├── assets/          # 静态资源
├── components/      # 公共组件
├── lib/             # 工具库
├── pages/           # 页面组件
├── store/           # 状态管理
├── styles/          # 样式文件
├── types/           # TypeScript类型定义
├── utils/           # 工具函数
└── App.vue         # 根组件
```

## 开发指南

### 安装依赖

```bash
npm install
```

### 启动开发服务器

```bash
npm run dev
```

### 构建生产版本

```bash
npm run build
```

## 功能模块

1. **用户管理**: 用户信息查看、权限管理
2. **任务管理**: 任务创建、编辑、审核、分类
3. **内容管理**: 知识点管理、学习资料管理
4. **数据统计**: 用户活跃度、任务完成情况、收益统计
5. **系统设置**: 平台参数配置、支付配置

## 与后端交互

管理后台通过RESTful API与后端Spring Boot服务进行交互，API基础路径配置在`src/lib/config.ts`中。
