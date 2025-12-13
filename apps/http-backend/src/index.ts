import express from "express";
import jwt from "jsonwebtoken";
import { JWT_PASS } from "./config";
import middleware from "./middleware";
const app = express()
app.listen(4000)

app.post('/signup',(req,res)=>{

    const username = req.body.username
    const email = req.body.email
    const password = req.body.password

    res.json({
        message:"user signed up"
    })

})


app.post('/signin',(req,res)=>{

    const username = req.body.username
    const password = req.body.password

    const userId=1
    const token = jwt.sign({
        userId
        },JWT_PASS)

    res.json({
        token
    })

})


app.post('/room',middleware,(req,res)=>{
    //db call

    res.json({
        message:"room ID"
    })
})