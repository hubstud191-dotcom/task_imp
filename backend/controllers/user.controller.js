import User from "../models/user.model.js";
import bcrypt from "bcryptjs";


export const register = async(req,res)=>{
    try{
      const{name,email,password} = req.body;
      if(!name||!email||!password){
        return res.status(400).json({
            message:"Please fill all the fields"
        })

      }

      const userExsists = await User.findOne({email});
      if(userExsists){
        return res.status(400).json({
            message:"User already exists"
        })
      }
      

      const hashedPassword = await bcrypt.hash(password,10);
      const user = await User.create({
        name,
        email,
        password:hashedPassword
      })
      res.status(201).json(user);




    }catch(error){
        res.status(500).json({
            message:error.message
        })
    }
}

export const login = async(req,res)=>{
    try{
        const{email,password} = req.body;
        if(!email||!password){
            return res.status(400).json({
                message:"Please fill all the fields"
            })
        }
        const user = await User.findOne({email});
        if(!user){
            return res.status(400).json({
                message:"User does not exist"
            })
        }
        const isMatch = await bcrypt.compare(password,user.password);
        if(!isMatch){
            return res.status(400).json({
                message:"Invalid credentials"
            })
        }
        res.status(200).json(user);
    }catch(error){
        res.status(500).json({
            message:error.message
        })
    }
}
