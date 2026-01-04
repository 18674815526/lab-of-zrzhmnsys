# 无人机服务租赁平台（B2B）

一个面向企业的无人机服务租赁平台，连接服务提供者（无人机所有者）和客户（测绘工程师/企业）。

## 项目概述

### 用户角色
- **服务提供者**：无人机所有者，提供各类无人机服务
- **客户**：测绘工程师、企业等，租赁无人机服务
- **平台管理员**：管理平台运营

### 核心服务类型
- 🚁 **吊运服务** - 物资运输、设备搬运
- 🗺️ **测绘服务** - 地形测绘、建筑测量
- 🌾 **植保服务** - 农业植保、作物喷洒
- 📷 **航拍服务** - 航空摄影、视频拍摄

## 技术栈

### 后端
- **框架**: NestJS (Node.js)
- **数据库**: PostgreSQL
- **缓存**: Redis
- **认证**: JWT + Passport
- **ORM**: TypeORM
- **验证**: class-validator

### 前端
- **框架**: React 18 + TypeScript
- **构建工具**: Vite
- **UI 组件库**: Ant Design
- **路由**: React Router v6
- **HTTP 客户端**: Axios
- **状态管理**: Context API

### 部署
- **容器化**: Docker + Docker Compose
- **Web 服务器**: Nginx (前端)

## 快速开始

### 前置要求
- Node.js 20+
- Docker & Docker Compose
- npm 或 yarn

### 使用 Docker Compose（推荐）

1. 克隆项目
```bash
git clone <repository-url>
cd <project-directory>
```

2. 启动所有服务
```bash
docker-compose up -d
```

3. 访问应用
- 前端: http://localhost
- 后端 API: http://localhost:3000
- PostgreSQL: localhost:5432
- Redis: localhost:6379

4. 停止服务
```bash
docker-compose down
```

### 本地开发

#### 后端开发

```bash
cd backend

# 安装依赖
npm install

# 复制环境变量文件
cp .env.example .env.development

# 启动 PostgreSQL 和 Redis（可使用 Docker）
docker-compose up -d postgres redis

# 启动开发服务器
npm run start:dev
```

后端服务将在 http://localhost:3000 启动

#### 前端开发

```bash
cd frontend

# 安装依赖
npm install

# 复制环境变量文件
cp .env.example .env

# 启动开发服务器
npm run dev
```

前端应用将在 http://localhost:5173 启动

## 项目结构

```
.
├── backend/                 # 后端项目
│   ├── src/
│   │   ├── auth/           # 认证模块
│   │   ├── users/          # 用户模块
│   │   ├── services/       # 服务模块
│   │   ├── orders/         # 订单模块
│   │   ├── payments/       # 支付模块
│   │   ├── common/         # 公共组件
│   │   ├── config/         # 配置文件
│   │   ├── app.module.ts   # 主模块
│   │   └── main.ts         # 入口文件
│   ├── Dockerfile
│   └── package.json
├── frontend/               # 前端项目
│   ├── src/
│   │   ├── pages/         # 页面组件
│   │   ├── components/    # 可复用组件
│   │   ├── services/      # API 服务
│   │   ├── context/       # Context 状态管理
│   │   ├── types/         # TypeScript 类型
│   │   └── App.tsx        # 主组件
│   ├── Dockerfile
│   ├── nginx.conf
│   └── package.json
├── docs/                   # 文档
│   └── ARCHITECTURE.md
├── docker-compose.yml      # Docker Compose 配置
└── README.md              # 项目说明
```

## API 端点

### 认证
- `POST /auth/register` - 用户注册
- `POST /auth/login` - 用户登录

### 用户
- `GET /users` - 获取用户列表
- `GET /users/:id` - 获取用户详情

### 服务
- `GET /services` - 获取服务列表
- `GET /services/:id` - 获取服务详情
- `POST /services` - 创建服务（需要认证）
- `PATCH /services/:id` - 更新服务（需要认证）
- `DELETE /services/:id` - 删除服务（需要认证）

### 订单
- `GET /orders` - 获取订单列表
- `GET /orders/:id` - 获取订单详情
- `POST /orders` - 创建订单（需要认证）
- `PATCH /orders/:id` - 更新订单（需要认证）

### 支付
- `POST /payments/process` - 处理支付

## 开发命令

### 后端
```bash
npm run start          # 启动生产模式
npm run start:dev      # 启动开发模式（热重载）
npm run start:debug    # 启动调试模式
npm run build          # 构建生产版本
npm run test           # 运行单元测试
npm run test:e2e       # 运行端到端测试
npm run lint           # 代码检查
```

### 前端
```bash
npm run dev            # 启动开发服务器
npm run build          # 构建生产版本
npm run preview        # 预览生产构建
npm run lint           # 代码检查
```

## 环境变量

### 后端环境变量
参考 `backend/.env.example`:
- `NODE_ENV` - 运行环境
- `PORT` - 服务端口
- `DB_HOST` - 数据库主机
- `DB_PORT` - 数据库端口
- `DB_USERNAME` - 数据库用户名
- `DB_PASSWORD` - 数据库密码
- `DB_DATABASE` - 数据库名称
- `REDIS_HOST` - Redis 主机
- `REDIS_PORT` - Redis 端口
- `JWT_SECRET` - JWT 密钥
- `JWT_EXPIRATION` - JWT 过期时间

### 前端环境变量
参考 `frontend/.env.example`:
- `VITE_API_BASE_URL` - 后端 API 地址

## 数据库

项目使用 PostgreSQL 作为主数据库，TypeORM 作为 ORM 工具。

### 主要数据表
- `users` - 用户信息
- `services` - 无人机服务
- `orders` - 订单信息

数据库在开发环境下会自动同步（synchronize: true），生产环境建议使用迁移。

## 贡献指南

1. Fork 本项目
2. 创建特性分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 开启 Pull Request

## 许可证

[MIT License](LICENSE)

## 联系方式

项目维护者: [Your Name]
邮箱: [your.email@example.com]
