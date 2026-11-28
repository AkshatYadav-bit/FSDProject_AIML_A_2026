
import { useState } from "react";

function Settings() {
  const [appearance, setAppearance] = useState(
    localStorage.getItem("chatAppearance") || "light"
  );

  function changeAppearance(value) {
    setAppearance(value);
    localStorage.setItem("chatAppearance", value);
    document.documentElement.setAttribute("data-theme", value);
  }

  return (
    <main className="page-content">
      <h2>Settings</h2>

      <div className="settings-card">
        <h3>Appearance</h3>
        <p>Choose how the application looks.</p>

        <select value={appearance} onChange={(e) => changeAppearance(e.target.value)}>
          <option value="light">Light</option>
          <option value="dark">Dark</option>
        </select>
      </div>
    </main>
  );
}

export default Settings;
