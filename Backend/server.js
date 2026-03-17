const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');


const registerRoutes = require("./routes/registerRoutes");

const app = express();

// middleware
app.use(cors());
app.use(express.json());


// mongoDB connection

mongoose.connect("mongodb://127.0.0.1:27017/authDB");

mongoose.connection.once("open", () => {
    console.log("MongoDB Connected");
})

// routs
app.use("/api", registerRoutes)

// server start

const PORT = 5000;
app.listen(PORT, () => {
    console.log('Server running on port 5000')
})