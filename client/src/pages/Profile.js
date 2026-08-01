function Profile() {
  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>My Profile</h1>

      <div
        style={{
          width: "350px",
          margin: "30px auto",
          padding: "20px",
          border: "1px solid #ddd",
          borderRadius: "10px",
          boxShadow: "0 2px 8px rgba(0,0,0,0.2)"
        }}
      >
        <h3>Name: Ankitha</h3>
        <p>Email: ankithashankar725@gmail.com</p>
        <p>Role: Client</p>
      </div>
    </div>
  );
}

export default Profile;