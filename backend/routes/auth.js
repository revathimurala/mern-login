const express=require('express')
const bcrypt=require('bcrypt')
const jwt=require('jsonwebtoken')
const User=require('../models/usermodel.js')
const route=express.Router()
route.post("/register",async (req,res)=>{
  try{
    const {name,email,password}=req.body
    const exist=await User.findOne({email});
    if(exist){
      return res.status(400).json({message:"user already exists"})
    }
    const hashedpassword=await bcrypt.hash(password,10)
    const user = new User({ name, email, password: hashedpassword })
    await user.save()
    return res.status(201).json({ message: "user registerd successfully" })
  }catch(error){
    res.status(500).json({ message: "error occured" })
  }
})
route.post("/login",async (req,res)=>{
  try{
    const {email,password}=req.body
    if(!email||!password){
      return res.status(404).json({ message:"email and password are required"})
    }
    const user=await User.findOne({email})
    if(!user){
      return res.status(404).json({message:"user doesnot exist"})
    }
    const correct=await bcrypt.compare(password,user.password)
    if(!correct){
      res.status(404).json({message:"password incorrect"})
    }
    const token=jwt.sign(
      {id:user._id},
      process.env.JWT_SECRET,
      {expiresIn:"1m"}
    )
    res.status(200).json({message:"login successfull",token});
  }catch(error){
    res.status(500).json({message:`something went wrong.while loging in .internal server error${error}`})
  }
})
module.exports=route;