
import { useState, useEffect } from "react";
import { Phone, Video, MoreHorizontal, Send } from "lucide-react";

function ChatWindow({ chat, messages, onSendMessage }) {
  const [message, setMessage] = useState("");

  useEffect(() => {
    setMessage("");
  }, [chat.id]);

  function handleSubmit(e) {
    e.preventDefault();

    const text = message.trim();
    if (!text) return;

    onSendMessage(text);
    setMessage("");
  }

  return (
    <main className="chat-window">
      <header className="chat-header">
        <div className="contact-info">
          <div className="avatar contact-avatar" style={{ backgroundColor: chat.color }}>
            {chat.name.charAt(0).toUpperCase()}
          </div>
          <div>
            <h3>{chat.name}</h3>
            <span className="online-status">● Online</span>
          </div>
        </div>

        <div className="chat-actions">
          <button type="button" title="Voice call"><Phone size={19} /></button>
          <button type="button" title="Video call"><Video size={20} /></button>
          <button type="button" title="More options"><MoreHorizontal size={21} /></button>
        </div>
      </header>

      <section className="messages-area">
        <div className="date-divider">
          <span>Today</span>
        </div>

        {messages.length > 0 ? (
          messages.map((msg) => (
            <div className={`message-row ${msg.sender}`} key={msg.id}>
              <div className="message-bubble">
                <p>{msg.text}</p>
                <span>{msg.time}</span>
              </div>
            </div>
          ))
        ) : (
          <div className="empty-chat">
            <div className="empty-chat-icon">👋</div>
            <h3>Start a conversation</h3>
            <p>Send your first message to {chat.name}.</p>
          </div>
        )}
      </section>

      <form className="message-form" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder={`Message ${chat.name}...`}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />
        <button type="submit" className="send-btn" disabled={!message.trim()}>
          <Send size={18} />
        </button>
      </form>
    </main>
  );
}

export default ChatWindow;
