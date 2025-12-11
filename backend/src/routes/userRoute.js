import express from 'express'
import { registerUser,login } from '../controller/userController.js';
const userRouter = express.Router();


userRouter.post('/register',registerUser)
userRouter.post('/login',login)

userRouter.get('/test',(req,res)=>{
    res.send({"message":"User route working"})
})


export default userRouter;