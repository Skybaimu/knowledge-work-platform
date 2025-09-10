# 知识打工平台 - UniApp前端

这是知识打工平台的UniApp前端用户端，基于Vue3开发，支持编译为App和小程序。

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

1. **任务大厅**: 浏览和接取学习任务
2. **学习界面**: 完成各种类型的学习任务
3. **收益中心**: 查看收益明细和提现
4. **个人中心**: 用户信息和设置
5. **社交功能**: 战队、排行榜等社交互动

## 与后端交互

前端通过RESTful API与后端Spring Boot服务进行交互，API基础路径配置在`src/lib/config.ts`中。
