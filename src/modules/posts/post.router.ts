import express, { Express, Router } from "express";
import { createPostController, getPostsController } from "./post.controller";

const router: Router = express.Router()

router.get('/', getPostsController)

router.post('/', createPostController)

export const postRouter = router;