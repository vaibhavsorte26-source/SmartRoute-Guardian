import { useState } from "react";
import { GoogleGenAI } from "@google/genai";
import { Send, Bot, User } from "lucide-react";

const ai = new GoogleGenAI({
  apiKey: import.meta.env.VITE_GEMINI_API_KEY,
});

export default function AICompanion() {
  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      text: "Hi! I'm your AI Travel Companion. How can I help you plan a safer journey?",
    },
  ]);
  const [loading, setLoading] = useState(false);

  async function sendMessage() {
    if (!question.trim() || loading) return;

    const userQuestion = question.trim();

    setMessages((prev) => [
      ...prev,
      { role: "user", text: userQuestion },
    ]);
    setQuestion("");
    setLoading(true);

    try {
      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: `You are SmartRoute Guardian, an AI travel safety assistant.
Give practical, concise travel safety advice.
Never pretend to know live traffic, weather, or emergency information unless provided.

User question: ${userQuestion}`,
      });

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text: response.text || "I couldn't generate a response. Please try again.",
        },
      ]);
    } catch (error) {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text: "Something went wrong. Check your API key and try again.",
        },
      ]);
      console.error(error);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="chat-page">
      <h1>AI Travel Companion</h1>
      <p>Your intelligent assistant for safer journeys.</p>

      <div className="chat-panel">
        <div className="chat-header">
          <Bot size={22} />
          <div>
            <strong>Guardian AI</strong>
            <p>Powered by Gemini</p>
          </div>
        </div>

        <div className="chat-messages">
          {messages.map((message, index) => (
            <div className={`chat-message ${message.role}`} key={index}>
              {message.role === "assistant" ? (
                <Bot size={18} />
              ) : (
                <User size={18} />
              )}
              <span>{message.text}</span>
            </div>
          ))}
          {loading && <p>Guardian AI is thinking...</p>}
        </div>

        <div className="chat-input">
          <input
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && sendMessage()}
            placeholder="Ask about your journey..."
          />
          <button onClick={sendMessage} disabled={loading}>
            <Send size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}