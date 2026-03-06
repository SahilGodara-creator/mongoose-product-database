const express = require("express");
const mongoose = require("mongoose");
const app = express();

// Middleware
app.use(express.json());

// MongoDB Connection
mongoose.connect(process.env.MONGO_URI)
.then(() => {
    console.log("Connected to MongoDB");
})
.catch((err) => {
    console.log(err);
});

// Root Route (IMPORTANT for live link)
app.get("/", (req, res) => {
    res.send("🚀 Mongoose Product Database API is running successfully!");
});

// Example API route
app.get("/products", (req, res) => {
    res.send("Products route working");
});

// Port for deployment
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});