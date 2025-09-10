# 知识打工平台

一个基于UniApp、Vue和Spring Boot的知识学习平台，用户可以通过完成学习任务获得实际收益。

## 项目结构

```
knowledge-work-platform/
├── frontend-uniapp/          # UniApp前端用户端
│   └── knowledge-work-uniapp/
├── admin-vue/                # Vue管理后台
│   └── knowledge-admin/
├── backend-springboot/       # Spring Boot后端服务
│   └── knowledge-work-backend/
├── database/                 # 数据库初始化脚本
└── .github/workflows/        # CI/CD配置
```

## 技术栈

- 前端用户端: UniApp (Vue 3 + TypeScript)
- 管理后台: React + Vite
- 后端服务: Spring Boot + MySQL
- 安全认证: JWT
- 构建工具: Maven, npm

## 功能特性

- 知识分类与匹配
- 学习任务系统
- 游戏化元素（成就、进度）
- 收益奖励机制
- 用户钱包系统
- 管理后台（仪表板、内容管理、用户管理、数据分析等）

## 快速开始

### 后端服务

1. 确保已安装Java 11+和Maven
2. 创建MySQL数据库并执行`database/init.sql`脚本
3. 修改`backend-springboot/knowledge-work-backend/src/main/resources/application.yml`中的数据库配置
4. 运行后端服务:
   ```bash
   cd backend-springboot/knowledge-work-backend
   mvn spring-boot:run
   ```

### 前端用户端

1. 确保已安装Node.js 16+
2. 安装依赖:
   ```bash
   cd frontend-uniapp/knowledge-work-uniapp
   npm install
   ```
3. 启动开发服务器:
   ```bash
   npm run dev
   ```

### 管理后台

1. 确保已安装Node.js 16+
2. 安装依赖:
   ```bash
   cd admin-vue/knowledge-admin
   npm install
   ```
3. 启动开发服务器:
   ```bash
   npm run dev
   ```

## 部署

本项目使用GitHub Actions进行CI/CD。推送代码到main分支将自动触发构建和部署流程。

## 数据库初始化

执行`database/init.sql`脚本以创建数据库表结构和示例数据。

## 许可证

[MIT License](LICENSE)
