import { Request, Response } from "express";
import { postService } from "./post.service";


const getPostsController = async (req: Request, res: Response) => {
    try {
        const result = await postService.getPostsService();
        res.json(result);
    } catch (error: any) {
        res.status(500).json({ error: 'Internal Server Error', details: error.message })
    }
}

const createPostController = async (req: Request, res: Response) => {
    try {
        const result = await postService.createPostService(req.body)
        res.status(201).json(result)
    } catch (error: any) {
        res.status(500).json({ error: 'Internal Server Error', details: error.message })
    }
}

export { getPostsController, createPostController }