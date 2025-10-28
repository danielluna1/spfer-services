const mongoose = require('mongoose');

async function connectDB() {
  try {
    await mongoose.connect("mongodb://127.0.0.1:27017/spfer", {
      useNewUrlParser: true,
      useUnifiedTopology: true
    });
    console.log("Conexión exitosa a MongoDB local");
  } catch (error) {
    console.error("Error conectando a MongoDB:", error);
  }
}

module.exports = connectDB;

