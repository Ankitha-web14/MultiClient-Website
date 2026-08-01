const Service = require("../models/Service");

// Add Service
const addService = async (req, res) => {
  try {
    const { title, description } = req.body;

    const service = new Service({
      title,
      description,
    });

    await service.save();

    res.status(201).json({
      message: "Service Added Successfully",
      service,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Get All Services
const getServices = async (req, res) => {
  try {
    const services = await Service.find();
    res.status(200).json(services);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Update Service
const updateService = async (req, res) => {
  try {
    const { title, description } = req.body;

    const service = await Service.findByIdAndUpdate(
      req.params.id,
      { title, description },
      { new: true }
    );

    if (!service) {
      return res.status(404).json({
        message: "Service not found",
      });
    }

    res.status(200).json({
      message: "Service Updated Successfully",
      service,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Delete Service
const deleteService = async (req, res) => {
  try {
    const service = await Service.findByIdAndDelete(req.params.id);

    if (!service) {
      return res.status(404).json({
        message: "Service not found",
      });
    }

    res.status(200).json({
      message: "Service Deleted Successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  addService,
  getServices,
  updateService,
  deleteService,
};