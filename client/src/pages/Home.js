import "./Home.css";
function Home() {
  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Welcome to Multi-Client Website</h1>
      <p>Find the best services from trusted clients.</p>

      <button>Explore Services</button>

      <div className="services">
  <div className="card">
    <h3>💻 Web Development</h3>
    <p>Build modern websites.</p>
  </div>

  <div className="card">
    <h3>📱 App Development</h3>
    <p>Create Android & iOS apps.</p>
  </div>

  <div className="card">
    <h3>🎨 Graphic Design</h3>
    <p>Creative logo and banner designs.</p>
  </div>
</div>
    </div>
  );
}

export default Home;