const express = require("express");
const cors = require("cors");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Serve frontend files
app.use(express.static(path.join(__dirname, "public")));

// Routes
app.use("/api/properties", require("./routes/properties"));

app.listen(PORT, () => {
    console.log(`Punjab Builders Server Running on Port ${PORT}`);
});