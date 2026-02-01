import express from "express";
import jwt from "jsonwebtoken";
import { JWT_PASS } from "@repo/backend-common/config";
import middleware from "./middleware";
import { CreateUserSchema, SignInSchema, CreateRoomSchema } from '@repo/common/types'
import { prismaClient } from '@repo/db/client'

const app = express()
app.use(express.json())
app.listen(4000)

app.post('/signup', async (req, res) => {

    const parsedData = CreateUserSchema.safeParse(req.body)
    if (!parsedData.success) {
        console.log(parsedData.error);

        return res.json({
            message: "incorrect inputs"
        })
    }

    try {
        const user = await prismaClient.user.create({
            data: {
                email: parsedData.data?.username,
                //todo:hash the password
                password: parsedData.data.password,
                name: parsedData.data.name
            }
        })

        res.json({
            userId: user.id
        })

    } catch (error) {
        console.error("Signup error:", error);
        res.status(411).json({
            message: "user already exists"
        })
    }

})


app.post('/signin', async (req, res) => {

    const parsedData = SignInSchema.safeParse(req.body)
    if (!parsedData.success) {
        return res.json({
            message: "incorrect inputs"
        })
    }

    let user:any = null
    try {
         user = await prismaClient.user.findFirst({
            where:{
                email:parsedData.data.username,
                password:parsedData.data.password
            }
        })

        if(!user){
            res.status(403).json({
                message:"user doesnt exist"
            })
            return
        }

    } catch (error) {
        res.send(error)
    }

    const userId = user?.id
    const token = jwt.sign({
        userId
    }, JWT_PASS)

    res.json({
        token
    })
})


app.post('/room', middleware,async (req, res) => {


    const parsedData = CreateRoomSchema.safeParse(req.body)
    if (!parsedData.success) {
        return res.json({
            message: "incorrect inputs"
        })
    }

    try {
        //@ts-ignore
        const userId = req.userId
        const room=await prismaClient.room.create({
            data:{
                slug:parsedData.data.name,
                adminId:userId
            }
        })
        //db call
    
        res.json({
            roomId:room.id
        })
    } catch (error) {
        res.status(411).json({
            message:"room with this name already exists"
        })
    }
})

app.get('/chats/:roomId',async (req,res)=>{
    const roomId = Number(req.params.roomId)
    const messages = await prismaClient.chat.findMany({
        where:{
            roomId:roomId
        },
        orderBy:{
            id:'desc'
        },
        take:50
    });
    res.json({
        messages
    })
})