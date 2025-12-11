import mongoose from "mongoose"
import dotenv from "dotenv"

dotenv.config()

export const connectDb = async() =>{
    try {
        mongoose.connection.on("connected", () => {
    console.log("Connected to DB:", mongoose.connection.name);
});
        await mongoose.connect(process.env.MONGO_URI)
        console.log("Db connected")
    } catch (error) {
        console.log("Db not connected ",error)
    }
}