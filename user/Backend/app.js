const express = require('express');
const session = require('express-session');
const MongoStore = require('connect-mongo');
const cookieParser = require('cookie-parser');
const cors = require('cors');
const mongoose = require('mongoose');
const userrouter = require('./router/userrouter');
const inquiryRoutes = require('./router/servicewhatappinquiryrouter');
const DB_PATH = "mongodb+srv://root:root@tourandtravel.qyukqal.mongodb.net/umiyatourandtravel?retryWrites=true&w=majority&appName=tourandtravel";
const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }))
app.use(cookieParser());

app.use("/api/travel", userrouter);
app.use("/api/inquiries", inquiryRoutes);

const PORT = 3007
mongoose.connect(DB_PATH).then(() => {
  console.log('mongodb is connected');
  app.listen(PORT, () => {
    console.log(`server is running in http://localhost:${PORT}`);
  })
})
  .catch(error => {
    console.log("mongoose is not connected", error);
  })