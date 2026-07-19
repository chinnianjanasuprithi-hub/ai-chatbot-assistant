import { useState } from "react";
import "../styles/ChatInput.css";

function ChatInput({ onSendMessage }) {

  const [message, setMessage] = useState("");

  const handleSend = () => {

    if (message.trim() === "") return;

    onSendMessage(message);

    setMessage("");
  };

  return (
    <div className="chat-input">

      <input
        type="text"
        placeholder="Type your message..."
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            handleSend();
          }
        }}
      />

      <button onClick={handleSend}>
        Send
      </button>

    </div>
  );
}

export default ChatInput;