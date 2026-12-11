const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    await mongoose.connect("mongodb://127.0.0.1:27017/hospital_tasks");
    console.log("Local MongoDB Connected Successfully");
  } catch (error) {
    console.error("Local MongoDB Connection Failed:", error.message);
  }
};

module.exports = connectDB;
