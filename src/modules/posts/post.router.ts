import express, { Router } from "express";
import { createPostController, getPostsController } from "./post.controller";
import middleware from "../../middleware/auth";


const router: Router = express.Router()

router.get('/', getPostsController)

router.post('/', middleware(), createPostController)

export const postRouter = router;