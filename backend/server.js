const express=require('express')
const cors=require('cors');
const mongoose=require('mongoose')
require('dotenv').config()
const authRoutes = require("./routes/auth");
const app=express();
app.use(cors({
  origin:"http://localhost:5173"
}))
app.use(express.json())
app.use("/api", authRoutes);
mongoose.connect(process.env.MONGO_URL)
  .then(() => {
    console.log("MongoDB connected");
  })
  .catch((error) => {
    console.log(error);
  });
app.get('/',(req,res)=>{
  res.send("server running");
})
app.listen(process.env.PORT,()=>{
  console.log("server running: http://localhost:5000");
})