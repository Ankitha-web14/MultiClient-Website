import "./Settings.css";

function Settings() {
  return (
    <div className="settings-container">
      <h1>Settings</h1>

      <div className="settings-card">
        <h3>Account Settings</h3>

        <p><strong>Name:</strong> Ankitha</p>
        <p><strong>Email:</strong> ankithashankar725@gmail.com</p>
        <p><strong>Password:</strong> ********</p>

        <button className="btn">Update Profile</button>
        <button className="btn logout-btn">Change Password</button>
      </div>
    </div>
  );
}

export default Settings;