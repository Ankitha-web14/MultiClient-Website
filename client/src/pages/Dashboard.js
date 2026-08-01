import { Link, useNavigate } from "react-router-dom";
import "./Dashboard.css";

function Dashboard() {
  const navigate = useNavigate();

  const handleLogout = () => {
    alert("Logged Out Successfully");
    navigate("/login");
  };

  return (
    <div>
      {/* Navigation Bar */}
      <nav className="dashboard-navbar">
        <h2>Multi Client Website</h2>

        <div className="dashboard-links">
          <Link to="/">Home</Link>
          <Link to="/services">Services</Link>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
          <button onClick={handleLogout}>Logout</button>
        </div>
      </nav>

      {/* Dashboard Content */}
      <div className="dashboard-content">
        <h1>Welcome, Ankitha 👋</h1>
        <p>Manage your services from one place.</p>

        <div className="cards">

          <Link
            to="/profile"
            style={{ textDecoration: "none", color: "black" }}
          >
            <div className="card">
              <h3>👤 My Profile</h3>
              <p>View your profile information.</p>
            </div>
          </Link>

          
          <Link
  to="/myservices"
  style={{ textDecoration: "none", color: "black" }}
>
  <div className="card">
    <h3>🛠 My Services</h3>
    <p>Manage your services.</p>
  </div>
</Link>
         <Link
  to="/settings"
  style={{ textDecoration: "none", color: "black" }}
>
  <div className="card">
    <h3>⚙ Settings</h3>
    <p>Update your account settings.</p>
  </div>
</Link>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;