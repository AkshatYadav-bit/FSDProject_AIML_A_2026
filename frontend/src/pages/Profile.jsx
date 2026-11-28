
function Profile({ onLogout }) {
    const user = JSON.parse(localStorage.getItem("chatUser") || "{}");
  
    return (
      <main className="page-content">
        <h2>My Profile</h2>
        <div className="profile-card">
          <div className="profile-avatar">
            {(user.name || "U").charAt(0).toUpperCase()}
          </div>
          <h3>{user.name || "User"}</h3>
          <p>{user.email || "No email available"}</p>
          <button onClick={onLogout}>Logout</button>
        </div>
      </main>
    );
  }
  
  export default Profile;
  