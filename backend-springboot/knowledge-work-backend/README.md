# 知识打工平台 - 后端服务

这是知识打工平台的后端服务，基于Spring Boot开发，提供RESTful API供前端和管理后台调用。

## 技术栈

- Java 17
- Spring Boot 3.3.3
- Spring Data JPA
- Spring Security
- MySQL 8.0
- Maven

## 项目结构

```
src/
├── main/
│   ├── java/com/knowledge/work/
│   │   ├── config/         # 配置类
│   │   ├── controller/     # 控制器
│   │   ├── entity/         # 实体类
│   │   ├── repository/     # 数据访问层
│   │   ├── service/        # 业务逻辑层
│   │   ├── security/       # 安全配置
│   │   ├── dto/            # 数据传输对象
│   │   └── exception/      # 自定义异常
│   └── resources/
│       ├── application.yml # 配置文件
│       └── static/         # 静态资源
└── test/                   # 测试代码
```

## 开发指南

### 安装依赖

```bash
mvn clean install
```

### 启动开发服务器

```bash
mvn spring-boot:run
```

### 构建生产版本

```bash
mvn clean package
```

## 功能模块

1. **用户管理**: 用户注册、登录、权限管理
2. **任务管理**: 任务发布、分配、审核
3. **学习验证**: 学习过程验证、防作弊
4. **薪酬计算**: 收益计算、提现处理
5. **社交系统**: 战队、排行榜等社交功能
6. **内容管理**: 知识点、学习资料管理

## API文档

API文档使用Swagger生成，启动服务后访问: http://localhost:8080/swagger-ui.html

## 数据库设计

数据库使用MySQL，主要表结构包括：

- 用户表 (users)
- 任务表 (tasks)
- 学习记录表 (learning_records)
- 收益流水表 (earnings)
- 战队表 (teams)
- 内容库表 (content_library)
