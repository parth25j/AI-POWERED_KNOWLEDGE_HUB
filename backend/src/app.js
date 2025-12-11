import express from "express"
import userRouter from "./routes/userRoute.js"
import articleRouter from "./routes/articleRoutes.js"
import cors from "cors"

const app = express()
app.use(express.json())
app.use(cors())

app.use('/api/v1/users/auth',userRouter)
app.use('/api/v1/articles',articleRouter)

// app.get('/',(req,res)=>{
//     res.send({"message":"working"})
// })



app.use((err,req,res,next)=>{
// console.log("error")
const statusCode = err.status || 500
const message = err.message || "internal server error"

res.status(statusCode).json({
    success:false,
    message:message
})
})
export default app