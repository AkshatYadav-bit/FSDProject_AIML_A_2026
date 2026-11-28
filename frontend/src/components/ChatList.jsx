
import { useState } from "react";
import { Search, Plus, X } from "lucide-react";

function ChatList({ conversations, selectedChatId, onSelectChat, onCreateChat }) {
  const [searchTerm, setSearchTerm] = useState("");
  const [showNewChat, setShowNewChat] = useState(false);
  const [newChatName, setNewChatName] = useState("");

  const filteredConversations = conversations.filter((chat) =>
    `${chat.name} ${chat.lastMessage}`
      .toLowerCase()
      .includes(searchTerm.toLowerCase())
  );

  function handleCreate(e) {
    e.preventDefault();

    const name = newChatName.trim();

    if (!name) return;

    const alreadyExists = conversations.some(
      (chat) => chat.name.toLowerCase() === name.toLowerCase()
    );

    if (alreadyExists) {
      alert("This conversation already exists.");
      return;
    }

    onCreateChat(name);
    setNewChatName("");
    setShowNewChat(false);
    setSearchTerm("");
  }

  function handleKeyDown(e, chatId) {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      onSelectChat(chatId);
    }
  }

  return (
    <section className="chat-list">
      <div className="chat-list-header">
        <div>
          <p className="eyebrow">MESSAGES</p>
          <h2>Inbox</h2>
        </div>

        <button
          type="button"
          className="new-chat-btn"
          title="New chat"
          aria-label={showNewChat ? "Close new chat" : "Create new chat"}
          onClick={() => setShowNewChat(!showNewChat)}
        >
          {showNewChat ? <X size={20} /> : <Plus size={20} />}
        </button>
      </div>

      {showNewChat && (
        <form className="new-chat-form" onSubmit={handleCreate}>
          <input
            type="text"
            placeholder="Enter contact name"
            value={newChatName}
            onChange={(e) => setNewChatName(e.target.value)}
            autoFocus
            required
          />
          <button type="submit">Create</button>
        </form>
      )}

      <div className="search-box">
        <Search size={18} />
        <input
          type="search"
          placeholder="Search conversations..."
          aria-label="Search conversations"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="conversation-items">
        {filteredConversations.length > 0 ? (
          filteredConversations.map((chat) => (
            <div
              className={`conversation ${selectedChatId === chat.id ? "active" : ""}`}
              key={chat.id}
              role="button"
              tabIndex={0}
              aria-pressed={selectedChatId === chat.id}
              onClick={() => onSelectChat(chat.id)}
              onKeyDown={(e) => handleKeyDown(e, chat.id)}
            >
              <div
                className="avatar"
                style={{ backgroundColor: chat.color }}
              >
                {chat.name.charAt(0).toUpperCase()}
              </div>

              <div className="conversation-info">
                <div className="conversation-top">
                  <h3>{chat.name}</h3>
                  <span>{chat.time}</span>
                </div>

                <div className="conversation-bottom">
                  <p>{chat.lastMessage || "No messages yet"}</p>

                  {chat.unread > 0 && (
                    <span className="unread-count">{chat.unread}</span>
                  )}
                </div>
              </div>
            </div>
          ))
        ) : (
          <p className="no-results">No conversations found.</p>
        )}
      </div>
    </section>
  );
}

export default ChatList;
