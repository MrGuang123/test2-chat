import { NestFactory } from "@nestjs/core";
import { AppModule } from "./app.module";

/**
 * 应用启动函数
 * 创建NestJS应用实例，配置中间件，启动HTTP服务器
 */
async function bootstrap() {
  // 创建NestJS应用实例，传入根模块
  const app = await NestFactory.create(AppModule);

  // 启用CORS（跨域资源共享）
  // 允许前端应用（localhost:3000）访问后端API
  app.enableCors({
    origin: "http://localhost:3000", // 允许的前端域名
    credentials: true, // 允许携带认证信息
  });

  // 启动HTTP服务器，监听3001端口
  await app.listen(3001);

  // 输出启动信息
  console.log(
    "Application is running on: http://localhost:3001"
  );
  console.log(
    "GraphQL Playground: http://localhost:3001/graphql"
  );
}

// 调用启动函数
bootstrap();
