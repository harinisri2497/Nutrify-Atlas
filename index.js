const express= require('express')
const mongoose= require('mongoose')
require('dotenv').config()

let app = express()
// console.log("MongoDB URI loaded:", !!process.env.MONGO_URI);

mongoose.connect(process.env.MONGO_URI)
.then(()=>console.log("MongoDB connected to atlas"))
.catch((err)=>{
    console.log(err)})

app.listen(process.env.port || 5000,()=>{
    console.log("Server is running on port 5000")
})