# 无人机服务租赁平台 - 前端

基于 React + TypeScript + Ant Design 的前端应用。

## 技术栈

- **框架**: React 18
- **语言**: TypeScript
- **构建工具**: Vite
- **UI 组件**: Ant Design
- **路由**: React Router v6
- **HTTP 客户端**: Axios
- **状态管理**: Context API

## 项目结构

```
src/
├── pages/               # 页面组件
│   ├── Login.tsx       # 登录页
│   ├── Dashboard.tsx   # 仪表盘
│   ├── Services.tsx    # 服务管理
│   ├── Orders.tsx      # 订单管理
│   └── Profile.tsx     # 个人中心
├── components/          # 可复用组件
├── services/            # API 服务
│   ├── api.ts          # Axios 实例
│   └── auth.service.ts # 认证服务
├── context/             # Context 状态管理
│   └── AuthContext.tsx # 认证上下文
├── hooks/               # 自定义 Hooks
├── types/               # TypeScript 类型定义
├── styles/              # 全局样式
├── utils/               # 工具函数
├── App.tsx              # 主应用组件
└── main.tsx             # 入口文件
```

## 快速开始

### 安装依赖

```bash
npm install
```

### 配置环境变量

复制 `.env.example` 到 `.env`:

```bash
cp .env.example .env
```

修改 `VITE_API_BASE_URL` 以匹配后端 API 地址。

### 运行开发服务器

```bash
npm run dev
```

应用将在 `http://localhost:5173` 启动。

### 构建生产版本

```bash
npm run build
```

构建输出将在 `dist/` 目录中。

### 预览生产构建

```bash
npm run preview
```

## 可用命令

```bash
npm run dev        # 启动开发服务器
npm run build      # 构建生产版本
npm run preview    # 预览生产构建
npm run lint       # 运行 ESLint
```

## 功能特性

### 页面

1. **登录页** (`/login`)
   - 用户登录表单
   - 表单验证
   - 认证集成

2. **仪表盘** (`/dashboard`)
   - 统计数据展示
   - 快速导航

3. **服务管理** (`/services`)
   - 服务列表
   - 服务类型筛选
   - 服务状态管理

4. **订单管理** (`/orders`)
   - 订单列表
   - 订单状态跟踪

5. **个人中心** (`/profile`)
   - 用户信息展示

### 认证

使用 JWT Token 进行认证：
- Token 存储在 localStorage
- API 请求自动添加 Authorization 头
- Token 过期自动跳转登录页

### API 调用

所有 API 调用通过 `services/api.ts` 的 axios 实例：
- 自动添加认证头
- 统一错误处理
- 请求/响应拦截器

## 环境变量

- `VITE_API_BASE_URL`: 后端 API 地址（默认: `http://localhost:3000`）

## Docker

### 构建镜像

```bash
docker build -t drone-rental-frontend .
```

### 运行容器

```bash
docker run -p 80:80 drone-rental-frontend
```

## Nginx 配置

项目使用 Nginx 作为生产环境的 Web 服务器。

配置文件：`nginx.conf`
- SPA 路由支持（HTML5 History API）
- API 代理转发到后端

## 浏览器支持

- Chrome (最新版)
- Firefox (最新版)
- Safari (最新版)
- Edge (最新版)

## 开发指南

### 添加新页面

1. 在 `src/pages/` 创建新组件
2. 在 `App.tsx` 添加路由
3. 在导航菜单添加入口

### 添加新 API 服务

1. 在 `src/services/` 创建服务文件
2. 使用 `api.ts` 的 axios 实例
3. 导出服务方法

### 类型定义

在 `src/types/index.ts` 中维护 TypeScript 类型定义，保持与后端实体一致。

## 许可证

MIT
