const express = require("express")
const cors = require("cors")


const connectDB = require("./config/db")
const dotenv = require("dotenv")
dotenv.config()
connectDB()


const app = express()

app.use(cors())
app.use(express.json())

const userRoutes = require("./routes/userRoutes");
const authRoutes = require("./routes/authRoutes");
const errorhandling=require('./middleware/errorhandling')

app.use("/auth", authRoutes);
app.use("/users",userRoutes);
app.use(errorhandling)

app.listen(5001,()=>{
    console.log("Server is running on port 5001")

})