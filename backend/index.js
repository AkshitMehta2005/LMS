import express from "express"
import dotenv from "dotenv"
import connectDb from "./configs/db.js"
import authRouter from "./routes/authRoute.js"
import cookieParser from "cookie-parser"
import cors from "cors"
import userRouter from "./routes/userRoute.js"
import courseRouter from "./routes/courseRoute.js"
import paymentRouter from "./routes/paymentRoute.js"
import aiRouter from "./routes/aiRoute.js"
import reviewRouter from "./routes/reviewRoute.js"
dotenv.config({ override: true })

let port = process.env.PORT
let app = express() 
app.use(express.json())
app.use(cookieParser())
app.use(cors({
    // origin:"https://lms-1-sx7k.onrender.com",
<<<<<<< HEAD
    origin: "http://localhost:5173",
    credentials: true
=======
    origin:"http://localhost:5173",
    credentials:true
>>>>>>> 33fcccf (Updated LMS)
}))
app.use("/api/auth", authRouter)
app.use("/api/user", userRouter)
app.use("/api/course", courseRouter)
app.use("/api/payment", paymentRouter)  
app.use("/api/ai", aiRouter)
app.use("/api/review", reviewRouter)


app.get("/", (req, res) => {
    res.send("Hello From Server")
})

app.listen(port, () => {
    console.log("Server Started")
    connectDb()
})

