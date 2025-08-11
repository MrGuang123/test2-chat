import { Injectable } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import axios from "axios";
import { Observable, Subject } from "rxjs";

/**
 * 聊天消息接口定义
 * 用于定义与DeepSeek API通信的消息格式
 */
export interface ChatMessage {
  role: "user" | "assistant"; // 消息角色：用户或AI助手
  content: string; // 消息内容
}

/**
 * DeepSeek API响应接口定义
 * 用于解析DeepSeek API返回的流式数据格式
 */
export interface DeepSeekResponse {
  id: string; // 响应ID
  object: string; // 对象类型
  created: number; // 创建时间戳
  model: string; // 使用的模型名称
  choices: Array<{
    index: number; // 选择索引
    delta: {
      content?: string; // 增量内容（流式响应中的文本片段）
    };
    finish_reason: string | null; // 完成原因
  }>;
}

/**
 * 聊天服务类
 * 负责处理与DeepSeek API的通信，实现流式响应处理
 */
@Injectable()
export class ChatService {
  // DeepSeek API密钥，从环境变量中获取
  private readonly deepseekApiKey: string;
  // DeepSeek API端点URL
  private readonly deepseekApiUrl =
    "https://api.deepseek.com/v1/chat/completions";

  constructor(private configService: ConfigService) {
    // 从环境变量中获取API密钥，如果没有则使用空字符串
    this.deepseekApiKey =
      this.configService.get<string>("DEEPSEEK_API_KEY") ||
      "";
  }

  /**
   * 向DeepSeek API发送流式聊天请求
   * @param messages 聊天消息数组
   * @returns Observable<string> 返回可观察的字符串流
   */
  async streamChat(
    messages: ChatMessage[]
  ): Promise<Observable<string>> {
    // 创建RxJS Subject用于管理流式数据
    const subject = new Subject<string>();

    try {
      // 使用axios发送POST请求到DeepSeek API
      const response = await axios.post(
        this.deepseekApiUrl,
        {
          model: "deepseek-chat", // 指定使用的模型
          messages: messages, // 发送的消息数组
          stream: true, // 启用流式响应
          temperature: 0.7, // 控制响应的随机性
          max_tokens: 1000, // 最大token数量
        },
        {
          headers: {
            Authorization: `Bearer ${this.deepseekApiKey}`, // API认证头
            "Content-Type": "application/json", // 内容类型
          },
          responseType: "stream", // 指定响应类型为流
        }
      );

      // 监听流式数据事件
      response.data.on("data", (chunk: Buffer) => {
        // 将Buffer转换为字符串并按行分割
        const lines = chunk.toString().split("\n");

        // 处理每一行数据
        for (const line of lines) {
          // 检查是否是数据行（以'data: '开头）
          if (line.startsWith("data: ")) {
            const data = line.slice(6); // 移除'data: '前缀

            // 检查是否是流结束标记
            if (data === "[DONE]") {
              subject.complete(); // 完成流
              return;
            }

            try {
              // 解析JSON数据
              const parsed: DeepSeekResponse =
                JSON.parse(data);
              // 提取内容片段
              const content =
                parsed.choices[0]?.delta?.content;

              // 如果有内容，发送到观察者
              if (content) {
                subject.next(content);
              }
            } catch (error) {
              console.error(
                "解析DeepSeek响应时出错:",
                error
              );
            }
          }
        }
      });

      // 监听流错误事件
      response.data.on("error", (error: Error) => {
        console.error("DeepSeek API流错误:", error);
        subject.error(error); // 发送错误到观察者
      });

      // 监听流结束事件
      response.data.on("end", () => {
        subject.complete(); // 完成流
      });
    } catch (error) {
      console.error("调用DeepSeek API时出错:", error);
      subject.error(error); // 发送错误到观察者
    }

    // 返回可观察的流
    return subject.asObservable();
  }

  /**
   * 模拟流式响应（用于测试，当没有API密钥时）
   * @param messages 聊天消息数组
   * @returns Observable<string> 返回模拟的流式响应
   */
  async streamChatMock(
    messages: ChatMessage[]
  ): Promise<Observable<string>> {
    // 创建RxJS Subject用于管理模拟流
    const subject = new Subject<string>();

    // 生成模拟响应文本
    const mockResponse = `这是一个模拟的DeepSeek响应。用户说："${
      messages[messages.length - 1]?.content
    }"。我正在以流式方式返回这个响应，每个字符都会逐步发送。`;

    let index = 0;
    // 使用setInterval模拟流式发送，每50ms发送一个字符
    const interval = setInterval(() => {
      if (index < mockResponse.length) {
        subject.next(mockResponse[index]); // 发送单个字符
        index++;
      } else {
        clearInterval(interval); // 清除定时器
        subject.complete(); // 完成流
      }
    }, 50);

    // 返回可观察的流
    return subject.asObservable();
  }
}
