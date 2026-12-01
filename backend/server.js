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

app.use("/users", userRoutes);

app.listen(5001,()=>{
    console.log("Server is running on port 5001")
})