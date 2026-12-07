const express = require("express")
const cors = require("cors")



const connectDB = require("./config/db")
const dotenv = require("dotenv")
dotenv.config()
connectDB()



const app = express()

const allowedorigins=[
    "http://localhost:5173"
]

const corsOption={
    origin: function(origin,callback)
    {
        if(!origin)
        {
            return callback(null,true)
        }
        if(allowedorigins.includes(origin))
        {
            callback(null,true)
        }
        else{
            callback(new Error("Not allowed by CORS"))
        }
    },
    methods:["GET","POST","PUT","DELETE","PATCH"],
    allowedheader:["Content-Type","Authorization"]
}

app.use(cors(corsOption))
app.use(express.json())
const router = express.Router()

const userRoutes = require("./routes/userRoutes");
const authRoutes = require("./routes/authRoutes");
const errorhandling=require('./middleware/errorhandling')

const limit = require("./middleware/ratelimitcontroller")

app.use(limit)
app.use("/auth",limit,authRoutes);
app.use("/users",userRoutes);
app.use(errorhandling)

app.listen(5001,()=>{
    console.log("Server is running on port 5001")

})