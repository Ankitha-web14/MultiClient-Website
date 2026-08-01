import { useState } from "react";
import axios from "axios";
import "./Register.css";

function Register() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleRegister = async () => {
    try {
      const response = await axios.post(
        "http://localhost:5000/api/users/register",
        {
          fullName,
          email,
          password,
        }
      );

      alert(response.data.message);

      // Clear input fields
      setFullName("");
      setEmail("");
      setPassword("");
    } catch (error) {
  console.log("Error:", error);
  console.log("Response:", error.response);
  console.log("Message:", error.message);

  alert(error.response?.data?.message || error.message);
}
  };

  return (
    <div className="register-container">
      <h2>Register</h2>

      <input
        type="text"
        placeholder="Full Name"
        value={fullName}
        onChange={(e) => setFullName(e.target.value)}
      />

      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <button onClick={handleRegister}>
        Register
      </button>
    </div>
  );
}

export default Register;