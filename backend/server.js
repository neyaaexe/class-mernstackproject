const express = require("express")
const cors = require("cors")



const connectDB = require("./config/db")
const dotenv = require("dotenv")
dotenv.config()




const app = express()
app.set("trust proxy", 1)

const allowedorigins = [
    "http://localhost:5173",
    "https://class-mernstackproject-rdxd.vercel.app"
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
    allowedHeaders: ["Content-Type", "Authorization"]
}


app.use(cors(corsOption))
app.use(express.json())

app.use(async (req, res, next) => {
    try {
        await connectDB();
        next();
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Database connection failed"
        });
    }
});

const router = express.Router()

const userRoutes = require("./routes/userRoutes");
const authRoutes = require("./routes/authRoutes");
const errorhandling=require('./middleware/errorhandling')
const limit = require("./middleware/ratelimitcontroller")
const taskRoutes = require("./routes/taskRoutes");
const teamRoutes = require("./routes/teamRoutes");
const teamTaskRoutes = require("./routes/teamTaskRoutes");

app.use(limit)
app.use("/auth",limit,authRoutes);
app.use("/users",userRoutes);
app.use(errorhandling)
app.use("/tasks", taskRoutes);
app.use("/teams", teamRoutes);
app.use("/team-tasks", teamTaskRoutes);

if (require.main === module) {
    const PORT = process.env.PORT || 5001;

    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
}



module.exports = app;