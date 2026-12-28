import React from "react";
import Sidebar from "./components/SideBar/Sidebar";
import ChatHeader from "./components/ChatHeader/ChatHeader";
import MessageList from "./components/MessageList/MessageList";
import { useState, useEffect, useRef } from "react";
import axios from "axios";
import ChatInput from "./components/ChatInput/ChatInput";

// Declare API URL here
const API_URL = import.meta.env.VITE_API_URL;
const App = () => {
  const [conversations, setConversations] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [conversationId, setConversationId] = useState(null);

  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  async function fetchConversations() {
    try {
      const { data } = await axios.get(`${API_URL}/chat/conversation`);
      // setConversations(response.data);
      setConversations(data.data);
      console.log(data.data);
    } catch (error) {
      console.log(error.message);
    }
  }
  async function loadLatestConversation() {
    try {
      const { data } = await axios.get(`${API_URL}/chat/conversations`);

      if (data.data.length > 0) {
        const latest = data.data[0];

        setConversationId(latest.id);

        const response = await axios.get(`${API_URL}/chat/conversation`, {
          params: {
            conversationId: latest.id,
          },
        });

        setConversations(response.data.data);
      } else {
        setConversations([]);
        setConversationId(null);
      }
    } catch (error) {
      console.error(error.message);
    }
  }

  useEffect(() => {
    loadLatestConversation();
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [conversations, isLoading]);
  const handleSubmit = async (question) => {
    if (!question.trim()) {
      return;
    }

    const tempQuestion = {
      id: Date.now(),
      content: question.trim(),
      role: "user",
    };

    setConversations((prev) => [...prev, tempQuestion]);

    try {
      setIsLoading(true);

      const { data } = await axios.post(`${API_URL}/chat/conversation`, {
        question: question.trim(),
        conversationId,
      });

      setConversationId(data.data.conversationId);

      setConversations((prev) => [...prev, data.data.assistantConversation]);
    } catch (error) {
      console.log(error.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="app">
      <Sidebar />
      <main className="chat">
        <ChatHeader />
        <MessageList
          messagesEndRef={messagesEndRef}
          isLoading={isLoading}
          conversations={conversations}
        />
        <ChatInput isLoading={isLoading} handleSubmit={handleSubmit} />
      </main>
    </div>
  );
};
export default App;
