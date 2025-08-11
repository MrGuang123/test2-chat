import {
  Resolver,
  Query,
  Mutation,
  Args,
  Subscription,
} from "@nestjs/graphql";
import { PubSub } from "graphql-subscriptions";
import { ChatService, ChatMessage } from "./chat.service";
import { Observable } from "rxjs";

/**
 * GraphQL发布订阅实例
 * 用于在GraphQL订阅中发布和接收实时消息
 */
const pubSub = new PubSub();

/**
 * 聊天解析器类
 * 处理GraphQL查询、变更和订阅操作
 * 负责接收客户端请求并调用相应的服务方法
 */
@Resolver()
export class ChatResolver {
  constructor(private readonly chatService: ChatService) {}

  /**
   * GraphQL查询：测试连接
   * 用于验证GraphQL服务器是否正常运行
   * @returns Promise<string> 返回问候消息
   */
  @Query(() => String)
  async hello(): Promise<string> {
    return "Hello from GraphQL!";
  }

  /**
   * GraphQL变更：发送消息到DeepSeek API
   * 接收用户消息，调用DeepSeek API，并通过订阅发布流式响应
   * @param message 用户输入的消息
   * @returns Promise<string> 返回操作状态消息
   */
  @Mutation(() => String)
  async sendMessage(
    @Args("message") message: string
  ): Promise<string> {
    // 构造消息对象数组，符合DeepSeek API格式
    const messages: ChatMessage[] = [
      { role: "user", content: message },
    ];

    // 检查是否有API密钥，如果没有则使用模拟响应
    const hasApiKey =
      process.env.DEEPSEEK_API_KEY &&
      process.env.DEEPSEEK_API_KEY.length > 0;

    // 根据是否有API密钥选择调用真实API或模拟API
    const stream$ = hasApiKey
      ? await this.chatService.streamChat(messages)
      : await this.chatService.streamChatMock(messages);

    let fullResponse = "";

    // 订阅流式响应，将每个数据块发布到GraphQL订阅
    stream$.subscribe({
      next: (chunk: string) => {
        fullResponse += chunk; // 累积完整响应
        // 通过PubSub发布每个数据块到订阅者
        pubSub.publish("messageReceived", {
          messageReceived: chunk,
        });
      },
      error: (error) => {
        console.error("流式响应错误:", error);
        // 发布错误信息到订阅者
        pubSub.publish("messageReceived", {
          messageReceived: "错误: " + error.message,
        });
      },
      complete: () => {
        console.log("流式响应完成");
        // 发布完成标记到订阅者
        pubSub.publish("messageReceived", {
          messageReceived: "[DONE]",
        });
      },
    });

    return "消息已发送，请通过订阅接收流式响应";
  }

  /**
   * GraphQL订阅：接收流式消息
   * 允许客户端实时接收DeepSeek API的流式响应
   * @returns AsyncIterator 返回异步迭代器，用于流式数据传输
   */
  @Subscription(() => String, {
    resolve: (payload) => payload.messageReceived, // 解析订阅数据
  })
  messageReceived() {
    // 返回异步迭代器，客户端可以通过WebSocket连接接收实时数据
    return pubSub.asyncIterator("messageReceived");
  }
}
