const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    await mongoose.connect("mongodb+srv://ankithashankar725_db_user:Ankitha123@cluster0.z9vreyo.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0");

    console.log("MongoDB Connected Successfully");
  } catch (error) {
    console.error(error);
  }
};

module.exports = connectDB;