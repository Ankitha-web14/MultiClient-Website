import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import "./MyServices.css";

function MyServices() {
  const [services, setServices] = useState([]);

  useEffect(() => {
    fetchServices();
  }, []);

  const fetchServices = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/services");
      setServices(res.data);
    } catch (error) {
      console.log(error);
      alert("Failed to Load Services");
    }
  };

  const deleteService = async (id) => {
    if (!window.confirm("Are you sure you want to delete this service?")) {
      return;
    }

    try {
      const res = await axios.delete(
        `http://localhost:5000/api/services/${id}`
      );

      alert(res.data.message);
      fetchServices();
    } catch (error) {
      alert(error.response?.data?.message || "Failed to Delete Service");
    }
  };

  const editService = async (service) => {
    const newTitle = prompt("Enter New Service Title", service.title);

    if (newTitle === null) return;

    const newDescription = prompt(
      "Enter New Description",
      service.description
    );

    if (newDescription === null) return;

    try {
      const res = await axios.put(
        `http://localhost:5000/api/services/${service._id}`,
        {
          title: newTitle,
          description: newDescription,
        }
      );

      alert(res.data.message);
      fetchServices();
    } catch (error) {
      alert(error.response?.data?.message || "Failed to Update Service");
    }
  };

  return (
    <div className="services-container">
      <h1>My Services</h1>

      <Link to="/addservice">
        <button className="add-btn">+ Add Service</button>
      </Link>

      <div className="services-grid">
        {services.map((service) => (
          <div className="service-card" key={service._id}>
            <h3>{service.title}</h3>
            <p>{service.description}</p>

            <button
              onClick={() => editService(service)}
              style={{
                background: "#007bff",
                color: "white",
                border: "none",
                padding: "8px 15px",
                borderRadius: "5px",
                marginRight: "10px",
                cursor: "pointer",
              }}
            >
              Edit
            </button>

            <button
              onClick={() => deleteService(service._id)}
              style={{
                background: "red",
                color: "white",
                border: "none",
                padding: "8px 15px",
                borderRadius: "5px",
                cursor: "pointer",
              }}
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default MyServices;