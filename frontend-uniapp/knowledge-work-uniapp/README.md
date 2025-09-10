# Knowledge Work UniApp Frontend

知识打工平台UniApp前端用户端，支持编译为移动应用和小程序。

## 技术栈

- UniApp
- Vue 3 + TypeScript
- Composition API

## 功能模块

- 用户认证（登录、注册、密码重置）
- 首页展示
- 任务浏览与搜索
- 任务详情查看
- 任务执行界面
- 个人中心（个人信息、收益、成就）

## 项目结构

```
src/
├── components/          # 公共组件
├── pages/              # 页面组件
│   ├── auth/           # 认证相关页面
│   ├── tasks/          # 任务相关页面
│   └── profile/        # 个人中心页面
├── utils/              # 工具函数
└── App.vue             # 根组件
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

## 编译发布

- 编译为H5: `npm run build:h5`
- 编译为小程序: `npm run build:mp-weixin`
- 编译为App: `npm run build:app`

## API接口

前端通过以下环境变量配置后端API地址:
- 开发环境: `VITE_API_BASE_URL`
- 生产环境: `VITE_API_BASE_URL`

## 页面说明

### 认证页面
- `/pages/auth/login.vue` - 登录页面
- `/pages/auth/signup.vue` - 注册页面
- `/pages/auth/reset.vue` - 密码重置页面

### 主要功能页面
- `/pages/index.vue` - 首页
- `/pages/tasks/list.vue` - 任务列表
- `/pages/tasks/detail.vue` - 任务详情
- `/pages/tasks/execute.vue` - 任务执行
- `/pages/profile/index.vue` - 个人中心

## 注意事项

1. 所有API请求使用Axios库
2. 路由配置在`pages.json`中
3. UI组件使用UniApp内置组件和自定义组件
