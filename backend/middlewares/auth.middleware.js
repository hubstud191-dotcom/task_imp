import { login,register } from "../controllers/user.controller.js";
import jsonwebtoken from "jsonwebtoken";

export const authMiddleware = async(req,res,next)=>{
    try{
        const token = req.headers.authorization;
        if(!token){
            return res.status(401).json({
                message:"Unauthorized"
            })
        }
        const decoded = jsonwebtoken.verify(token,process.env.JWT_SECRET);
        req.user = decoded;
        next();
    }catch(error){
        return res.status(401).json({
            message:"Unauthorized"
        })
    }
}