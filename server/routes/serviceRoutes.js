const express = require("express");
const router = express.Router();

const {
  addService,
  getServices,
  updateService,
  deleteService,
} = require("../controllers/serviceController");

// Add Service
router.post("/add", addService);

// Get All Services
router.get("/", getServices);

// Update Service
router.put("/:id", updateService);

// Delete Service
router.delete("/:id", deleteService);

module.exports = router;