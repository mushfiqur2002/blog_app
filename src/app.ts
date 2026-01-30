import express, { Application } from "express";
import { postRouter } from "./modules/posts/post.router";

const app: Application = express()
app.use(express.json())

app.get('/', (req, res) => {
    res.send('hello world')
})

app.use('/posts', postRouter)

export default app