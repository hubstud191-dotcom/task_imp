import dotenv from "dotenv";
dotenv.config();
import express from "express";
import connectDB from "./config/db.js";
import userRouter from "./routes/user.routes.js";
import cors from "cors";

const app = express();

app.use(express.json());
app.use(cors());

app.use("/api/users",userRouter);

app.listen(5000,()=>{
    connectDB();
    console.log("Server is running on port 5000");
})
