const express = require("express")
const cors = require("cors")


const connectDB = require("./config/db")
const dotenv = require("dotenv")
dotenv.config()
connectDB()

const authRoutes = require("./routes/authRoutes");
const userRoutes = require("./routes/userRoutes");
const errorMiddleware = require("./middleware/errorhandlingmiddleware")
const limiter = require("./middleware/ratelimitmiddleware");
const app = express()

const allowedOrigins = [
    "http://localhost:5173",
    "https://class-project-9s76.vercel.app"
]
const corsOptions = {
    origin: function (origin, callback) {
        if(!origin) {
            return callback(null, true)
        }
        if (allowedOrigins.includes(origin)) {
            callback(null, true)
        } else {
            callback(new Error("Not allowed by CORS"))
        }
    },
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"]
    
}

app.use(cors(corsOptions))
app.use(express.json())
app.use(limiter)
app.use("/api/auth", authRoutes);
app.use("/api/user", userRoutes);
app.use(errorMiddleware);
app.get("/api/get", (req, res) => {
    res.status(200).json({
        success: true,
        message: "ok sucess"
    })
})
app.listen(5000, () => {
    console.log("server is running on port 5000")
})