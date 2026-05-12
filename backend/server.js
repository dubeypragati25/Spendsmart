require("dotenv").config();
const express = require("express");
const cors = require("cors");
const authroutes = require("./routes/authroutes");
const incomeroutes = require("./routes/incomeroutes");
const expenseroutes = require("./routes/expenseroutes");
const dashboardroutes = require("./routes/dashboardroutes");

const path = require("path");
const connectDB = require("./config/db");

const app = express();

app.use(cors({
  origin: process.env.CLIENT_URL || '*',  // your frontend URL
  methods: ["GET", "POST", "PUT", "DELETE"],
  allowedHeaders:["Content-Type","Authorization"],
}));

app.use(express.json());

connectDB();

app.use("/api/v1/auth",authroutes);
app.use("/api/v1/income",incomeroutes);
app.use("/api/v1/expense",expenseroutes);
app.use("/api/v1/dashboard",dashboardroutes);

app.use("/uploads",express.static(path.join(__dirname,"uploads")));

const PORT  = process.env.PORT || 5000;
app.listen(PORT,()=>{
    console.log(`Server running on port ${PORT}`);
});