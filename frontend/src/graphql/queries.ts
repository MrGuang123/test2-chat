import { gql } from "@apollo/client";

// 查询
export const HELLO_QUERY = gql`
  query Hello {
    hello
  }
`;

// 变更
export const SEND_MESSAGE = gql`
  mutation SendMessage($message: String!) {
    sendMessage(message: $message)
  }
`;

// 订阅
export const MESSAGE_RECEIVED = gql`
  subscription MessageReceived {
    messageReceived
  }
`;
