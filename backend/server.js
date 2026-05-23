const express = require('express');
require("dotenv").config();
const app=require("./app");
const connectDB=require("./config/db");
connectDB();
//app.use(express.json());

//app.get("/",(req,res)=>{
    //res.send("Hello World");
//});

const PORT=process.env.PORT || 3000;

//app.listen(PORT,()=>{
    //console.log(`Server is running on port ${PORT}`);
//});
module.exports=app;