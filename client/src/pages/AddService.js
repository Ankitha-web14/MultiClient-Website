import { useState } from "react";
import axios from "axios";
import "./AddService.css";

function AddService() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post(
        "http://localhost:5000/api/services/add",
        {
          title,
          description,
        }
      );

      alert(response.data.message);

      setTitle("");
      setDescription("");
    } catch (error) {
      alert(error.response?.data?.message || "Failed to Add Service");
    }
  };

  return (
    <div className="add-service-container">
      <h1>Add New Service</h1>

      <form className="service-form" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter Service Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />

        <textarea
          placeholder="Enter Service Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
        />

        <button type="submit">Add Service</button>
      </form>
    </div>
  );
}

export default AddService;