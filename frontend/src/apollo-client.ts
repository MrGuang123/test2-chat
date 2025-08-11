import {
  ApolloClient,
  InMemoryCache,
  createHttpLink,
  split,
} from "@apollo/client";
import { GraphQLWsLink } from "@apollo/client/link/subscriptions";
import { getMainDefinition } from "@apollo/client/utilities";
import { createClient } from "graphql-ws";

// HTTP链接用于查询和变更
const httpLink = createHttpLink({
  uri: "http://localhost:3001/graphql",
});

// WebSocket链接用于订阅
const wsLink = new GraphQLWsLink(
  createClient({
    url: "ws://localhost:3001/graphql",
  })
);

// 分割链接：根据操作类型选择使用HTTP还是WebSocket
const splitLink = split(
  ({ query }) => {
    const definition = getMainDefinition(query);
    return (
      definition.kind === "OperationDefinition" &&
      definition.operation === "subscription"
    );
  },
  wsLink,
  httpLink
);

// 创建Apollo Client实例
export const client = new ApolloClient({
  link: splitLink,
  cache: new InMemoryCache(),
});
