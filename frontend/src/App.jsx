
import { useEffect, useState } from "react";
import Sidebar from "./components/Sidebar";
import ChatList from "./components/ChatList";
import ChatWindow from "./components/ChatWindow";
import Login from "./pages/Login";
import Registration from "./pages/Registration";
import Profile from "./pages/Profile";
import Settings from "./pages/Settings";
import "./App.css";

const initialConversations = [
  { id: "aditya", name: "Aditya Mishra", lastMessage: "Are we meeting today?", time: "10:42", unread: 2, color: "#DCE9FF" },
  { id: "akshat", name: "Akshat Yadav", lastMessage: "That sounds great!", time: "09:18", unread: 0, color: "#FCE4D6" },
  { id: "abhinay", name: "Abhinay Chaudhary", lastMessage: "Sent you the files.", time: "Yesterday", unread: 0, color: "#E4EAD8" },
  { id: "backend", name: "Backend Team", lastMessage: "Let's finalize this.", time: "Yesterday", unread: 0, color: "#E9DDF8" }
];

const initialMessages = {
  aditya: [
    { id: 1, text: "Hey! How are you doing?", sender: "received", time: "10:30" },
    { id: 2, text: "I'm doing great! How about you?", sender: "sent", time: "10:32" },
    { id: 3, text: "Doing well too. Are we meeting today?", sender: "received", time: "10:35" }
  ],
  akshat: [
    { id: 4, text: "Hey Aditya, how is the frontend going?", sender: "received", time: "09:10" },
    { id: 5, text: "It's going well. I've started building the chat interface.", sender: "sent", time: "09:15" },
    { id: 6, text: "That sounds great!", sender: "received", time: "09:18" }
  ],
  abhinay: [
    { id: 7, text: "I have completed the work.", sender: "received", time: "Yesterday" },
    { id: 8, text: "Sent you the files.", sender: "received", time: "Yesterday" }
  ],
  backend: [
    { id: 9, text: "We need to finalize the API structure.", sender: "received", time: "Yesterday" },
    { id: 10, text: "Let's finalize this.", sender: "sent", time: "Yesterday" }
  ]
};

function getSavedData(key, fallback) {
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : fallback;
  } catch {
    return fallback;
  }
}

function App() {
  const [user, setUser] = useState(() => getSavedData("chatUser", null));
  const [page, setPage] = useState("chat");
  const [showRegistration, setShowRegistration] = useState(false);

  const [conversations, setConversations] = useState(() =>
    getSavedData("chatConversations", initialConversations)
  );

  const [messagesByChat, setMessagesByChat] = useState(() =>
    getSavedData("messagesByChat", initialMessages)
  );

  const [selectedChatId, setSelectedChatId] = useState("aditya");

  useEffect(() => {
    localStorage.setItem("chatConversations", JSON.stringify(conversations));
  }, [conversations]);

  useEffect(() => {
    localStorage.setItem("messagesByChat", JSON.stringify(messagesByChat));
  }, [messagesByChat]);

  function handleLogin(account) {
    setUser(account);
    localStorage.setItem("chatUser", JSON.stringify(account));
    setPage("chat");
  }

  function handleRegister(account) {
    handleLogin(account);
    setShowRegistration(false);
  }

  function handleLogout() {
    localStorage.removeItem("chatUser");
    setUser(null);
    setPage("chat");
  }

  function handleSendMessage(text) {
    const time = new Date().toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit"
    });

    const newMessage = {
      id: Date.now(),
      text,
      sender: "sent",
      time
    };

    setMessagesByChat(previous => ({
      ...previous,
      [selectedChatId]: [
        ...(previous[selectedChatId] || []),
        newMessage
      ]
    }));

    setConversations(previous =>
      previous.map(chat =>
        chat.id === selectedChatId
          ? { ...chat, lastMessage: text, time, unread: 0 }
          : chat
      )
    );
  }

  function handleCreateChat(name) {
    const newChat = {
      id: crypto.randomUUID(),
      name,
      lastMessage: "",
      time: "Now",
      unread: 0,
      color: "#E4E8FF"
    };

    setConversations(previous => [newChat, ...previous]);

    setMessagesByChat(previous => ({
      ...previous,
      [newChat.id]: []
    }));

    setSelectedChatId(newChat.id);
    setPage("chat");
  }

  const selectedChat = conversations.find(
    chat => chat.id === selectedChatId
  );

  if (!user) {
    return showRegistration ? (
      <Registration
        onRegister={handleRegister}
        onLogin={() => setShowRegistration(false)}
      />
    ) : (
      <Login
        onLogin={handleLogin}
        onRegister={() => setShowRegistration(true)}
      />
    );
  }

  return (
    <div className="app-container">
      <Sidebar
        activePage={page}
        onNavigate={setPage}
        onLogout={handleLogout}
      />

      {page === "chat" && (
        <>
          <ChatList
            conversations={conversations}
            selectedChatId={selectedChatId}
            onSelectChat={setSelectedChatId}
            onCreateChat={handleCreateChat}
          />

          {selectedChat && (
            <ChatWindow
              chat={selectedChat}
              messages={messagesByChat[selectedChatId] || []}
              onSendMessage={handleSendMessage}
            />
          )}
        </>
      )}

      {page === "profile" && (
        <Profile onLogout={handleLogout} />
      )}

      {page === "settings" && <Settings />}
    </div>
  );
}

export default App;
