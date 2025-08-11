# GraphQL 流式聊天应用

这是一个基于 GraphQL 的实时聊天应用，支持与 DeepSeek AI 模型的流式对话。

## 技术栈

### 后端

- **NestJS** - Node.js 框架
- **GraphQL** - 查询语言和运行时
- **Apollo Server** - GraphQL 服务器
- **WebSocket** - 实时通信
- **Axios** - HTTP 客户端

### 前端

- **React** - UI 框架
- **TypeScript** - 类型安全
- **Apollo Client** - GraphQL 客户端
- **GraphQL-WS** - WebSocket 订阅

## 项目结构

```
graphql-chat-app/
├── backend/                 # NestJS后端
│   ├── src/
│   │   ├── chat/           # 聊天相关模块
│   │   │   ├── chat.service.ts
│   │   │   └── chat.resolver.ts
│   │   └── app.module.ts
│   └── env.example         # 环境变量示例
├── frontend/               # React前端
│   ├── src/
│   │   ├── components/
│   │   │   └── Chat.tsx   # 聊天组件
│   │   ├── graphql/
│   │   │   └── queries.ts # GraphQL查询
│   │   ├── apollo-client.ts
│   │   └── App.tsx
│   └── package.json

└── README.md
```

## 快速开始

### 1. 安装依赖

```bash
# 后端依赖
cd backend
yarn install

# 前端依赖
cd ../frontend
yarn install
```

### 2. 配置环境变量

在 `backend` 目录下创建 `.env` 文件：

```bash
cp env.example .env
```

编辑 `.env` 文件，添加你的 DeepSeek API 密钥：

```env
DEEPSEEK_API_KEY=your_deepseek_api_key_here
PORT=3001
```

### 3. 启动服务

```bash
# 启动后端服务
cd backend
yarn start:dev

# 启动前端服务（新终端）
cd frontend
yarn start
```

### 4. 访问应用

- 前端应用: http://localhost:3000
- GraphQL Playground: http://localhost:3001/graphql

## 功能特性

- ✅ 实时流式聊天
- ✅ GraphQL 查询和订阅
- ✅ WebSocket 连接
- ✅ 响应式 UI 设计
- ✅ TypeScript 类型安全
- ✅ 错误处理

## API 说明

### GraphQL 端点

- **查询**: `hello` - 测试连接
- **变更**: `sendMessage(message: String!)` - 发送消息
- **订阅**: `messageReceived` - 接收流式响应

### 使用示例

```graphql
# 发送消息
mutation {
  sendMessage(message: "你好，请介绍一下自己")
}

# 订阅响应
subscription {
  messageReceived
}
```

## 开发说明

### 后端开发

1. 修改 `src/chat/chat.service.ts` 中的 DeepSeek API 配置
2. 在 `src/chat/chat.resolver.ts` 中添加新的 GraphQL 操作
3. 使用 `yarn start:dev` 启动开发服务器

### 前端开发

1. 修改 `src/apollo-client.ts` 中的服务器地址
2. 在 `src/graphql/queries.ts` 中添加新的查询
3. 使用 `yarn start` 启动开发服务器

## 注意事项

1. 确保 DeepSeek API 密钥有效
2. 后端默认运行在 3001 端口
3. 前端默认运行在 3000 端口
4. 如果没有 API 密钥，系统会使用模拟响应

## 故障排除

### 常见问题

1. **WebSocket 连接失败**

   - 检查后端服务是否正常运行
   - 确认端口 3001 未被占用

2. **GraphQL 查询失败**

   - 检查 GraphQL Playground 是否可访问
   - 查看浏览器控制台错误信息

3. **流式响应不工作**
   - 确认订阅配置正确
   - 检查 WebSocket 连接状态

## 许可证

MIT License

## 包介绍

🔧 核心框架包
@nestjs/core - NestJS 核心框架
提供依赖注入容器
管理模块、控制器、服务
处理请求生命周期
@nestjs/common - NestJS 通用功能
提供装饰器（@Controller, @Service, @Injectable 等）
提供 HTTP 状态码、异常过滤器等
@nestjs/platform-express - Express 平台适配器
将 NestJS 与 Express.js 集成
处理 HTTP 请求和响应
提供中间件支持
�� GraphQL 相关包
@nestjs/graphql - NestJS GraphQL 集成
提供 GraphQL 装饰器（@Query, @Mutation, @Subscription）
自动生成 GraphQL schema
处理 GraphQL 解析器
@nestjs/apollo - Apollo Server 集成
将 Apollo Server 与 NestJS 集成
提供 ApolloDriver 配置
@apollo/server - Apollo Server 核心
提供 GraphQL 服务器功能
处理 GraphQL 查询、变更、订阅
提供开发工具和调试功能
apollo-server-express - Express 集成
将 Apollo Server 与 Express.js 集成
处理 HTTP 和 WebSocket 连接
graphql - GraphQL 核心库
提供 GraphQL 查询语言解析
处理 GraphQL schema 定义
执行 GraphQL 操作
🔄 实时通信包
@nestjs/websockets - WebSocket 支持
提供 WebSocket 网关功能
处理实时双向通信
@nestjs/platform-socket.io - Socket.IO 集成
将 Socket.IO 与 NestJS 集成
提供 WebSocket 服务器功能
socket.io - Socket.IO 核心
提供 WebSocket 通信库
处理实时事件和消息
graphql-subscriptions - GraphQL 订阅
提供 GraphQL 订阅功能
管理发布-订阅模式
处理实时数据推送
graphql-ws - WebSocket GraphQL
提供 WebSocket 上的 GraphQL 协议
处理 GraphQL 订阅的 WebSocket 连接
📡 HTTP 客户端包
axios - HTTP 客户端
发送 HTTP 请求到 DeepSeek API
处理流式响应
管理请求头和认证
�� 响应式编程包
rxjs - 响应式编程库
提供 Observable 和 Subject
处理异步数据流
管理流式数据处理
⚙️ 配置包
@nestjs/config - 配置管理
加载环境变量
管理应用配置
提供配置验证
��️ 开发工具包
@nestjs/cli - NestJS 命令行工具
提供 nest 命令
生成代码模板
管理项目构建
@nestjs/schematics - 代码生成器
提供代码生成模板
自动生成控制器、服务等

## 流程

1. 客户端发送 GraphQL 请求
   ↓
2. @nestjs/platform-express 接收 HTTP 请求
   ↓
3. @nestjs/graphql 解析 GraphQL 查询
   ↓
4. @apollo/server 执行 GraphQL 操作
   ↓
5. ChatResolver 处理业务逻辑
   ↓
6. ChatService 调用 DeepSeek API
   ↓
7. axios 发送 HTTP 请求到 DeepSeek
   ↓
8. DeepSeek API 返回流式响应
   ↓
9. rxjs 处理流式数据
   ↓
10. graphql-subscriptions 发布数据
    ↓
11. graphql-ws 通过 WebSocket 推送
    ↓
12. 客户端接收实时数据
