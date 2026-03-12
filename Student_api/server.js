const express = require("express");
const connectDB = require("./config/db");
const studentRoutes = require("./routes/studentRoutes");

const app = express();

app.use(express.json());

connectDB();

app.use("/", studentRoutes);

const PORT = 3000;

app.listen(PORT, () => {
    console.log("Server running on port " + PORT);
});