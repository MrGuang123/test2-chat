import React, { useState, useEffect } from "react";
import {
  useMutation,
  useSubscription,
} from "@apollo/client";
import {
  SEND_MESSAGE,
  MESSAGE_RECEIVED,
} from "../graphql/queries";

const Chat: React.FC = () => {
  const [message, setMessage] = useState("");
  const [messages] = useState<string[]>([]);
  const [currentStream, setCurrentStream] = useState("");
  const [isStreaming, setIsStreaming] = useState(false);

  const [sendMessage] = useMutation(SEND_MESSAGE);

  // 订阅流式响应
  const { data: subscriptionData } = useSubscription(
    MESSAGE_RECEIVED
  );

  useEffect(() => {
    if (subscriptionData?.messageReceived) {
      const chunk = subscriptionData.messageReceived;

      if (chunk === "[DONE]") {
        // 流式响应完成
        setIsStreaming(false);
        setCurrentStream("");
      } else {
        // 添加新的数据块到当前流
        setCurrentStream((prev) => prev + chunk);
        setIsStreaming(true);
      }
    }
  }, [subscriptionData]);

  const handleSendMessage = async () => {
    if (!message.trim()) return;

    try {
      // 清空当前流
      setCurrentStream("");
      setIsStreaming(true);

      // 发送消息
      await sendMessage({
        variables: { message: message.trim() },
      });

      // 清空输入框
      setMessage("");
    } catch (error) {
      console.error("发送消息失败:", error);
      setIsStreaming(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <div
      className="chat-container"
      style={styles.container}
    >
      <div className="chat-header" style={styles.header}>
        <h2>DeepSeek 聊天</h2>
        <p>与AI进行实时对话</p>
      </div>

      <div
        className="chat-messages"
        style={styles.messagesContainer}
      >
        {messages.map((msg, index) => (
          <div key={index} style={styles.message}>
            {msg}
          </div>
        ))}

        {/* 显示当前流式响应 */}
        {isStreaming && currentStream && (
          <div style={styles.streamingMessage}>
            <div style={styles.message}>
              {currentStream}
              <span style={styles.cursor}>|</span>
            </div>
          </div>
        )}
      </div>

      <div
        className="chat-input"
        style={styles.inputContainer}
      >
        <textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="输入您的消息..."
          disabled={isStreaming}
          style={styles.textarea}
        />
        <button
          onClick={handleSendMessage}
          disabled={!message.trim() || isStreaming}
          style={styles.button}
        >
          {isStreaming ? "发送中..." : "发送"}
        </button>
      </div>
    </div>
  );
};

const styles = {
  container: {
    maxWidth: "800px",
    margin: "0 auto",
    padding: "20px",
    height: "100vh",
    display: "flex",
    flexDirection: "column" as const,
    backgroundColor: "#f5f5f5",
  },
  header: {
    textAlign: "center" as const,
    marginBottom: "20px",
    padding: "20px",
    backgroundColor: "white",
    borderRadius: "8px",
    boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
  },
  messagesContainer: {
    flex: 1,
    overflowY: "auto" as const,
    padding: "20px",
    backgroundColor: "white",
    borderRadius: "8px",
    marginBottom: "20px",
    boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
  },
  message: {
    padding: "10px 15px",
    marginBottom: "10px",
    backgroundColor: "#e3f2fd",
    borderRadius: "8px",
    lineHeight: "1.5",
    whiteSpace: "pre-wrap" as const,
  },
  streamingMessage: {
    animation: "pulse 1s infinite",
  },
  cursor: {
    animation: "blink 1s infinite",
  },
  inputContainer: {
    display: "flex",
    gap: "10px",
    padding: "20px",
    backgroundColor: "white",
    borderRadius: "8px",
    boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
  },
  textarea: {
    flex: 1,
    padding: "12px",
    border: "1px solid #ddd",
    borderRadius: "4px",
    resize: "none" as const,
    minHeight: "60px",
    fontFamily: "inherit",
  },
  button: {
    padding: "12px 24px",
    backgroundColor: "#1976d2",
    color: "white",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer",
    fontSize: "16px",
  },
};

export default Chat;
