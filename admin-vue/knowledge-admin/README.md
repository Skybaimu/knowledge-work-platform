# Knowledge Work Admin Panel

知识打工平台管理后台，基于React和Vite开发。

## 技术栈

- React 18+
- Vite
- TypeScript
- React Router v6
- Tailwind CSS (假设使用)

## 功能模块

- 仪表板（数据概览、图表展示）
- 知识内容管理
- 用户管理
- 学习任务管理
- 数据分析（用户增长、任务完成情况等）
- 系统设置

## 项目结构

```
src/
├── components/          # 公共组件
├── layouts/             # 布局组件
├── pages/               # 页面组件
├── routes/              # 路由配置
├── utils/               # 工具函数
└── App.tsx             # 根组件
```

## 开发环境

1. 确保已安装Node.js 16+
2. 安装依赖:
   ```bash
   npm install
   ```
3. 启动开发服务器:
   ```bash
   npm run dev
   ```

## 生产构建

```bash
npm run build
```

## 页面说明

### 主要功能页面
- `/dashboard` - 仪表板页面
- `/content` - 知识内容管理
- `/users` - 用户管理
- `/tasks` - 任务管理
- `/analytics` - 数据分析
- `/settings` - 系统设置

## API接口

管理后台通过以下环境变量配置后端API地址:
- 开发环境: `VITE_API_BASE_URL`
- 生产环境: `VITE_API_BASE_URL`

## 路由配置

路由使用React Router v6配置，具体配置在`src/App.tsx`中。

## 注意事项

1. 所有API请求使用Axios库
2. UI组件使用现代化设计
3. 页面采用响应式布局
4. 管理员需要登录后才能访问后台功能
