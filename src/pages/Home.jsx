import { useState } from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import ChatWindow from "../components/ChatWindow";
import ChatInput from "../components/ChatInput";
import API from "../api/chatApi";
import "../styles/Home.css";

function Home() {
  const [messages, setMessages] = useState([
    {
      sender: "ai",
      text: "Hello! How can I help you today?",
    },
  ]);

  const sendMessage = async (text) => {
    const userMessage = {
      sender: "user",
      text,
    };

    setMessages((prev) => [...prev, userMessage]);

    try {
      const response = await API.post("/chat", {
        message: text,
      });

      const aiMessage = {
        sender: "ai",
        text: response.data.reply,
      };

      setMessages((prev) => [...prev, aiMessage]);
    } catch (error) {
      setMessages((prev) => [
        ...prev,
        {
          sender: "ai",
          text: "Server Error!",
        },
      ]);
    }
  };

  return (
    <div className="home">
      <Sidebar />

      <div className="main-content">
        <Navbar />

        <ChatWindow messages={messages} />

        <ChatInput onSendMessage={sendMessage} />
      </div>
    </div>
  );
}

export default Home;