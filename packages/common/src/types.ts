import {string, z} from 'zod'

export const CreateUserSchema=z.object({
    username:z.string().min(3).max(10),
    password:z.string().min(3).max(6),
    name:z.string().max(20)
})

export const SignInSchema=z.object({
    username:z.string().min(3).max(10),
    password:z.string().min(3).max(6),
})

export const CreateRoomSchema=z.object({
    name:z.string().min(5).max(20)
})