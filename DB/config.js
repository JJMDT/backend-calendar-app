const mongoose = require("mongoose");

const dbConnection = async () => {
  try {
    console.log("Conectando a MongoDB...");
    await mongoose.connect(process.env.DB_CONNECT, {
      serverSelectionTimeoutMS: 5000,
    });
    console.log("Base de datos online");
  } catch (error) {
    console.log("Error real de conexión:", error.message);
    throw new Error("Error en la base de datos");
  }
};

module.exports = {
  dbConnection,
};
