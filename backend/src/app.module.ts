import { Module } from "@nestjs/common";
import { GraphQLModule } from "@nestjs/graphql";
import {
  ApolloDriver,
  ApolloDriverConfig,
} from "@nestjs/apollo";
import { ConfigModule } from "@nestjs/config";
import { AppController } from "./app.controller";
import { AppService } from "./app.service";
import { ChatResolver } from "./chat/chat.resolver";
import { ChatService } from "./chat/chat.service";

/**
 * 应用主模块
 * 配置所有必要的模块、服务和依赖注入
 */
@Module({
  imports: [
    // 配置模块：用于管理环境变量和配置
    ConfigModule.forRoot(),

    // GraphQL模块：配置Apollo Server和GraphQL功能
    GraphQLModule.forRoot<ApolloDriverConfig>({
      driver: ApolloDriver, // 使用Apollo驱动
      autoSchemaFile: true, // 自动生成GraphQL schema文件
      subscriptions: {
        // 启用WebSocket订阅支持
        "graphql-ws": true, // 支持graphql-ws协议
        "subscriptions-transport-ws": true, // 支持旧版订阅协议
      },
      playground: true, // 启用GraphQL Playground开发工具
      introspection: true, // 启用内省功能，允许查询schema
    }),
  ],
  controllers: [AppController], // 注册HTTP控制器
  providers: [AppService, ChatResolver, ChatService], // 注册服务提供者
})
export class AppModule {}
