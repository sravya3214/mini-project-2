const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/db");

const app = express();

connectDB();

app.use(cors());
app.use(express.json());


app.get("/",(req,res)=>{
    res.send("Expense Tracker Backend Running");
});


app.use("/api/auth",require("./routes/authRoutes"));
app.use("/api/expense",require("./routes/expenseRoutes"));


app.listen(process.env.PORT,()=>{
    console.log("Server running on port 5000");
});