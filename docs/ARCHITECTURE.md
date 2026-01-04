# 无人机服务租赁平台 - 架构文档

## 系统架构概述

本项目采用前后端分离的架构设计，使用 Docker 容器化部署，支持水平扩展和微服务化演进。

## 架构图

```
┌─────────────────┐
│   用户浏览器      │
└────────┬────────┘
         │
         │ HTTP/HTTPS
         ▼
┌─────────────────┐
│  Nginx (前端)   │
│  React SPA      │
└────────┬────────┘
         │
         │ REST API
         ▼
┌─────────────────┐
│  NestJS Backend │
│  (API Server)   │
└────┬────────┬───┘
     │        │
     │        └────────────┐
     ▼                     ▼
┌──────────┐       ┌──────────┐
│PostgreSQL│       │  Redis   │
│ (主数据库)│       │  (缓存)  │
└──────────┘       └──────────┘
```

## 技术栈选择

### 后端：NestJS + PostgreSQL + Redis

**选择理由**：
- **NestJS**: 
  - 基于 TypeScript，提供强类型支持
  - 模块化架构，易于维护和扩展
  - 内置依赖注入、中间件、守卫等企业级特性
  - 优秀的文档和社区支持

- **PostgreSQL**: 
  - 功能强大的关系型数据库
  - 支持 JSONB 类型，灵活存储非结构化数据
  - 优秀的查询性能和事务支持
  - 适合 B2B 业务的复杂查询需求

- **Redis**: 
  - 高性能的内存数据库
  - 用于会话管理、缓存和实时数据
  - 支持分布式锁等高级功能

### 前端：React + TypeScript + Ant Design

**选择理由**：
- **React 18**: 
  - 成熟稳定的前端框架
  - 丰富的生态系统
  - 优秀的性能和开发体验

- **TypeScript**: 
  - 静态类型检查，减少运行时错误
  - 提升代码可维护性
  - 更好的 IDE 支持

- **Ant Design**: 
  - 企业级 UI 组件库
  - 开箱即用的组件
  - 适合 B2B 管理系统
  - 中文文档友好

- **Vite**: 
  - 快速的开发服务器
  - 优化的生产构建
  - 原生 ESM 支持

## 系统模块设计

### 后端模块

#### 1. 认证模块 (Auth Module)
- **职责**: 用户认证和授权
- **功能**:
  - 用户注册/登录
  - JWT Token 生成和验证
  - Passport 策略集成
- **主要文件**:
  - `auth.service.ts`: 认证业务逻辑
  - `jwt.strategy.ts`: JWT 验证策略
  - `auth.controller.ts`: 认证端点

#### 2. 用户模块 (Users Module)
- **职责**: 用户管理
- **功能**:
  - 用户 CRUD 操作
  - 角色管理（服务提供者、客户、管理员）
  - 用户信息查询
- **实体**:
  - `User`: 用户基本信息、角色、公司信息

#### 3. 服务模块 (Services Module)
- **职责**: 无人机服务管理
- **功能**:
  - 服务发布和管理
  - 服务搜索和筛选
  - 服务状态管理
- **实体**:
  - `Service`: 服务类型、价格、状态、规格参数

#### 4. 订单模块 (Orders Module)
- **职责**: 订单管理
- **功能**:
  - 订单创建和跟踪
  - 订单状态流转
  - 订单历史记录
- **实体**:
  - `Order`: 客户、服务、时间、价格、状态

#### 5. 支付模块 (Payments Module)
- **职责**: 支付处理
- **功能**:
  - 支付接口集成（预留）
  - 支付状态管理
  - 支付记录

#### 6. 公共模块 (Common Module)
- **职责**: 共享功能
- **组件**:
  - 异常过滤器
  - 拦截器
  - 守卫
  - 管道
  - 装饰器

### 前端模块

#### 1. 页面 (Pages)
- `Login.tsx`: 登录页面
- `Dashboard.tsx`: 仪表盘
- `Services.tsx`: 服务管理页面
- `Orders.tsx`: 订单管理页面
- `Profile.tsx`: 个人中心

#### 2. 组件 (Components)
- 可复用的 UI 组件
- 业务组件

#### 3. 服务层 (Services)
- `api.ts`: Axios 实例配置
- `auth.service.ts`: 认证 API
- 其他业务 API 服务

#### 4. 状态管理 (Context)
- `AuthContext`: 认证状态管理
- 可扩展其他全局状态

#### 5. 类型定义 (Types)
- TypeScript 接口和类型定义
- 与后端实体保持一致

## 数据模型

### 用户 (User)
```typescript
{
  id: string;
  email: string;
  password: string;
  fullName: string;
  phone?: string;
  role: 'service_provider' | 'customer' | 'admin';
  companyName?: string;
  businessLicense?: string;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}
```

### 服务 (Service)
```typescript
{
  id: string;
  name: string;
  type: 'lifting' | 'mapping' | 'crop_protection' | 'photography';
  description: string;
  pricePerHour: number;
  status: 'available' | 'unavailable' | 'in_service';
  images?: string[];
  specifications?: Record<string, any>;
  providerId: string;
  createdAt: Date;
  updatedAt: Date;
}
```

### 订单 (Order)
```typescript
{
  id: string;
  customerId: string;
  serviceId: string;
  startTime: Date;
  endTime: Date;
  totalPrice: number;
  status: 'pending' | 'confirmed' | 'in_progress' | 'completed' | 'cancelled';
  notes?: string;
  location?: string;
  createdAt: Date;
  updatedAt: Date;
}
```

## 安全设计

### 认证和授权
- **JWT Token**: 基于 Token 的无状态认证
- **密码加密**: 使用 bcrypt 加密存储
- **角色权限**: 基于角色的访问控制 (RBAC)

### API 安全
- **CORS**: 配置跨域资源共享
- **数据验证**: 使用 class-validator 验证输入
- **错误处理**: 统一的异常过滤器

### 数据安全
- **SQL 注入防护**: TypeORM 参数化查询
- **XSS 防护**: 前端输入过滤和转义
- **敏感数据**: 密码等敏感信息不返回给客户端

## 性能优化

### 后端优化
- **数据库索引**: 为常用查询字段创建索引
- **Redis 缓存**: 缓存热点数据
- **连接池**: 数据库连接池管理
- **分页查询**: 避免一次性加载大量数据

### 前端优化
- **代码分割**: React.lazy 和动态导入
- **路由懒加载**: 按需加载页面组件
- **资源压缩**: Vite 生产构建优化
- **CDN 加速**: 静态资源 CDN 分发

## 部署架构

### Docker 容器化
```yaml
services:
  - frontend (Nginx + React SPA)
  - backend (NestJS API Server)
  - postgres (PostgreSQL Database)
  - redis (Redis Cache)
```

### 环境配置
- **开发环境**: Docker Compose 本地开发
- **生产环境**: 
  - 容器编排 (Kubernetes/Docker Swarm)
  - 负载均衡
  - 数据库主从复制
  - Redis 集群

## 扩展性设计

### 水平扩展
- **无状态 API**: 支持多实例部署
- **会话管理**: Redis 集中存储
- **负载均衡**: Nginx/云负载均衡器

### 功能扩展
- **微服务化**: 模块可独立拆分为微服务
- **消息队列**: 引入 RabbitMQ/Kafka 处理异步任务
- **文件存储**: 集成 OSS 对象存储服务
- **支付集成**: 集成第三方支付平台

## 监控和日志

### 日志系统
- **应用日志**: NestJS Logger
- **访问日志**: Nginx access log
- **错误追踪**: Sentry 等错误监控平台

### 监控指标
- **API 性能**: 响应时间、吞吐量
- **数据库性能**: 查询时间、连接数
- **系统资源**: CPU、内存、磁盘使用率

## 测试策略

### 后端测试
- **单元测试**: Jest 测试框架
- **集成测试**: Supertest API 测试
- **E2E 测试**: 端到端测试

### 前端测试
- **单元测试**: Vitest
- **组件测试**: React Testing Library
- **E2E 测试**: Playwright/Cypress

## 未来规划

### 短期 (1-3 个月)
- [ ] 完善用户认证和授权
- [ ] 实现完整的订单流程
- [ ] 集成支付系统
- [ ] 实现文件上传功能

### 中期 (3-6 个月)
- [ ] 实时通知系统 (WebSocket)
- [ ] 服务评价和评分系统
- [ ] 移动端适配
- [ ] 数据统计和报表

### 长期 (6-12 个月)
- [ ] 微服务架构重构
- [ ] 国际化支持
- [ ] AI 智能推荐
- [ ] 区块链溯源

## 技术债务

当前已知的技术债务：
1. 支付模块仅为占位实现，需要集成真实支付接口
2. 缺少完整的单元测试和集成测试
3. 缺少日志和监控系统
4. 缺少 API 文档（建议添加 Swagger）

## 参考资料

- [NestJS 官方文档](https://docs.nestjs.com/)
- [React 官方文档](https://react.dev/)
- [TypeORM 文档](https://typeorm.io/)
- [Ant Design 文档](https://ant.design/)
- [Docker 文档](https://docs.docker.com/)
