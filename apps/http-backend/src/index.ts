import express from "express";
import jwt from "jsonwebtoken";
import { JWT_PASS } from "@repo/backend-common/config";
import middleware from "./middleware";
import {CreateUserSchema,SignInSchema,CreateRoomSchema} from '@repo/common/types'

const app = express()
app.listen(4000)

app.post('/signup',(req,res)=>{

    const data= CreateUserSchema.safeParse(req.body)
    if(!data.success){
        return res.json({
            message:"incorrect inputs"
        })
    }

    const username = req.body.username
    const email = req.body.email
    const password = req.body.password

    res.json({
        message:"user signed up"
    })

})


app.post('/signin',(req,res)=>{

    
    const data= SignInSchema.safeParse(req.body)
    if(!data.success){
        return res.json({
            message:"incorrect inputs"
        })
    }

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

    
    const data= CreateRoomSchema.safeParse(req.body)
    if(!data.success){
        return res.json({
            message:"incorrect inputs"
        })
    }
    //db call

    res.json({
        message:"room ID"
    })
})