# 无人机服务租赁平台 - 后端

基于 NestJS 的后端 API 服务。

## 技术栈

- **框架**: NestJS 11
- **语言**: TypeScript
- **数据库**: PostgreSQL
- **缓存**: Redis
- **ORM**: TypeORM
- **认证**: JWT + Passport
- **验证**: class-validator

## 项目结构

```
src/
├── auth/                   # 认证模块
│   ├── dto/               # 数据传输对象
│   ├── strategies/        # Passport 策略
│   ├── auth.controller.ts
│   ├── auth.service.ts
│   └── auth.module.ts
├── users/                  # 用户模块
│   ├── entities/
│   ├── users.controller.ts
│   ├── users.service.ts
│   └── users.module.ts
├── services/               # 服务模块
├── orders/                 # 订单模块
├── payments/               # 支付模块
├── common/                 # 公共组件
│   ├── filters/           # 异常过滤器
│   ├── interceptors/      # 拦截器
│   ├── guards/            # 守卫
│   ├── decorators/        # 装饰器
│   └── pipes/             # 管道
├── config/                 # 配置
├── app.module.ts           # 根模块
└── main.ts                 # 入口文件
```

## 快速开始

### 安装依赖

```bash
npm install
```

### 配置环境变量

复制 `.env.example` 到 `.env.development`:

```bash
cp .env.example .env.development
```

修改环境变量以匹配您的配置。

### 运行开发服务器

```bash
npm run start:dev
```

API 将在 `http://localhost:3000` 启动。

### 构建生产版本

```bash
npm run build
```

### 运行生产服务器

```bash
npm run start:prod
```

## 可用命令

```bash
# 开发
npm run start          # 启动应用
npm run start:dev      # 启动开发模式（热重载）
npm run start:debug    # 启动调试模式

# 构建
npm run build          # 构建生产版本

# 测试
npm run test           # 运行单元测试
npm run test:watch     # 运行测试（监听模式）
npm run test:cov       # 测试覆盖率
npm run test:e2e       # 运行 E2E 测试

# 代码质量
npm run lint           # 运行 ESLint
npm run format         # 格式化代码
```

## API 端点

### 认证

- `POST /auth/register` - 用户注册
- `POST /auth/login` - 用户登录

### 用户

- `GET /users` - 获取所有用户
- `GET /users/:id` - 获取单个用户

### 服务

- `GET /services` - 获取所有服务
- `GET /services/:id` - 获取单个服务

### 订单

- `GET /orders` - 获取所有订单
- `GET /orders/:id` - 获取单个订单

### 支付

- `POST /payments/process` - 处理支付

## 数据库

项目使用 PostgreSQL 和 TypeORM。

### 自动同步

在开发环境下，数据库会自动同步（`synchronize: true`）。

**警告**: 生产环境应使用迁移而不是自动同步。

### 实体

- `User` - 用户信息
- `Service` - 无人机服务
- `Order` - 订单

## 环境变量

查看 `.env.example` 了解所有可用的环境变量。

关键变量：
- `NODE_ENV` - 运行环境
- `PORT` - 服务端口
- `DB_*` - 数据库配置
- `REDIS_*` - Redis 配置
- `JWT_SECRET` - JWT 密钥
- `JWT_EXPIRATION` - Token 过期时间

## Docker

### 构建镜像

```bash
docker build -t drone-rental-backend .
```

### 运行容器

```bash
docker run -p 3000:3000 drone-rental-backend
```

## 许可证

MIT
