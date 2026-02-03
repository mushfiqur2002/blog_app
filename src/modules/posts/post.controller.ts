import { Request, Response } from "express";
import { postService } from "./post.service";


const getPostsController = async (req: Request, res: Response) => {
    try {
        const { search } = req.query
        const result = await postService.getPostsService(search as string | undefined);
        res.json(result);
    } catch (error: any) {
        res.status(500).json({ error: 'Internal Server Error', details: error.message })
    }
}

const createPostController = async (req: Request, res: Response) => {
    try {
        const user = (req as any).user;
        if (!user) {
            return res.status(401).json({ error: 'Unauthorized' })
        }
        const result = await postService.createPostService(req.body, user.id as string)
        res.status(201).json(result)
    } catch (error: any) {
        res.status(500).json({ error: 'Internal Server Error', details: error.message })
    }
}

export { getPostsController, createPostController }