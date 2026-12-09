require("dotenv").config();
const express = require("express");
const { dbConnection } = require("./DB/config");
const cors = require("cors");

const app = express();

dbConnection();
app.use(cors());
app.use(express.static("public"));
app.use(express.json());

app.use("/api/auth", require("./routes/auth"));
app.use("/api/events", require("./routes/events"));

app.listen(process.env.PORT, () => {
  console.log(`servidor corriendo en el puerto ${process.env.PORT}`);
});
