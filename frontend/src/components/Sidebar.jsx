
import { MessageCircle, Users, Settings, UserCircle, LogOut } from "lucide-react";

function Sidebar({ activePage, onNavigate, onLogout }) {
  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <MessageCircle size={25} />
      </div>

      <nav className="sidebar-nav">
        <button
          className={activePage === "chat" ? "sidebar-btn active" : "sidebar-btn"}
          onClick={() => onNavigate("chat")}
          title="Inbox"
        >
          <MessageCircle size={22} />
        </button>

        <button
          className={activePage === "profile" ? "sidebar-btn active" : "sidebar-btn"}
          onClick={() => onNavigate("profile")}
          title="Profile"
        >
          <Users size={22} />
        </button>

        <button
          className={activePage === "settings" ? "sidebar-btn active" : "sidebar-btn"}
          onClick={() => onNavigate("settings")}
          title="Settings"
        >
          <Settings size={22} />
        </button>
      </nav>

      <div className="sidebar-bottom">
        <button
          className="sidebar-btn"
          onClick={() => onNavigate("profile")}
          title="My profile"
        >
          <UserCircle size={25} />
        </button>

        <button
          className="sidebar-btn"
          onClick={onLogout}
          title="Logout"
        >
          <LogOut size={22} />
        </button>
      </div>
    </aside>
  );
}

export default Sidebar;
