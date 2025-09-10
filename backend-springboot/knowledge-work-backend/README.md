# Knowledge Work Backend

知识打工平台后端服务，基于Spring Boot框架开发。

## 技术栈

- Spring Boot 2.5+
- Spring Security + JWT
- Spring Data JPA
- MySQL
- Maven

## 功能模块

- 用户认证与授权
- 任务管理
- 用户任务跟踪
- 钱包与收益系统
- RESTful API接口

## API文档

### 认证相关
- `POST /api/auth/register` - 用户注册
- `POST /api/auth/login` - 用户登录

### 用户相关
- `GET /api/users/profile` - 获取用户信息
- `PUT /api/users/profile` - 更新用户信息

### 任务相关
- `GET /api/tasks` - 获取任务列表
- `GET /api/tasks/{id}` - 获取任务详情
- `POST /api/user-tasks/start/{taskId}` - 开始任务
- `POST /api/user-tasks/complete/{taskId}` - 完成任务

### 钱包相关
- `GET /api/wallet` - 获取钱包信息
- `GET /api/rewards/transactions` - 获取收益记录

## 数据库设计

- users: 用户表
- tasks: 任务表
- user_tasks: 用户任务关联表
- wallets: 钱包表
- reward_transactions: 收益记录表

## 部署

1. 确保已安装Java 11+和Maven
2. 创建MySQL数据库并执行初始化脚本
3. 修改`src/main/resources/application.yml`中的数据库配置
4. 编译并运行:
   ```bash
   mvn clean package
   java -jar target/knowledge-work-backend-0.0.1-SNAPSHOT.jar
   ```
