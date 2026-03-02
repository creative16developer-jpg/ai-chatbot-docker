import { useState, useRef, useEffect } from "react";
import axios from "axios";
import "./App.css";
const API_URL = import.meta.env.VITE_API_URL;
export default function App() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const chatRef = useRef(null);

  useEffect(() => {
    chatRef.current?.scrollTo(0, chatRef.current.scrollHeight);
  }, [messages]);

  const sendMessage = async () => {
    if (!input.trim()) return;

    const newMessages = [...messages, { role: "user", content: input }];
    setMessages(newMessages);
    setInput("");
    setLoading(true);

    try {
      const res = await axios.post(`${API_URL}/chat`, {
        messages: newMessages,
      });

      setMessages([...newMessages, res.data]);
    } catch (error) {
      console.error("Frontend Error:", error);
      alert("Backend error. Check console.");
    }

    setLoading(false);
  };

  return (
    <div className="app">
      <div className="chat-container">
        <div className="chat-header">
          🤖 Gemini AI Chat
        </div>

        <div className="chat-box" ref={chatRef}>
          {messages.map((msg, index) => (
            <div
              key={index}
              className={`message ${
                msg.role === "user" ? "user" : "ai"
              }`}
            >
              {msg.content}
            </div>
          ))}

          {loading && (
            <div className="message ai typing">
              <span></span><span></span><span></span>
            </div>
          )}
        </div>

        <div className="input-area">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask anything..."
            onKeyDown={(e) => e.key === "Enter" && sendMessage()}
          />
          <button onClick={sendMessage}>Send</button>
        </div>
      </div>
    </div>
  );
}