import express, { Application } from "express";
import { postRouter } from "./modules/posts/post.router";
import { auth } from "./lib/auth";
import { toNodeHandler } from "better-auth/node";
import cors from "cors"

const app: Application = express()

app.use(express.json())

app.use(cors({
    origin: process.env.CLIENT_APP_URL,
    credentials: true
}))

app.all("/api/auth/*splat", toNodeHandler(auth))

app.get('/', (req, res) => {
    res.send('hello world')
})

app.use('/posts', postRouter)

export default app