const express = require('express');
const app = express();
const mongoose = require('mongoose');
const cors = require('cors');

const PORT = 3008;
const DB_PATH = "mongodb+srv://root:root@tourandtravel.qyukqal.mongodb.net/umiyatourandtravel?retryWrites=true&w=majority&appName=tourandtravel";

const userrouter = require('./router/userrouter');

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());

// Routes
app.use("/api", userrouter);

// Connect DB and Start Server
mongoose.connect(DB_PATH)
  .then(() => {
    console.log('✅ MongoDB is connected');
    app.listen(PORT, () => {
      console.log(`🚀 Server running at http://localhost:${PORT}`);
    });
  })
  .catch((error) => {
    console.error("❌ MongoDB connection failed:", error);
  });
