import React from "react";
import { ApolloProvider } from "@apollo/client";
import { client } from "./apollo-client";
import Chat from "./components/Chat";
import "./App.css";

function App() {
  return (
    <ApolloProvider client={client}>
      <div className="App">
        <Chat />
      </div>
    </ApolloProvider>
  );
}

export default App;
