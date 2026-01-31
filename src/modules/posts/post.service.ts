import { Posts } from "../../../generated/prisma/client";
import { prisma } from "../../lib/prisma";


const getPostsService = async () => {
    return prisma.posts.findMany();
}
const createPostService = async (data: Omit<Posts, 'id' | 'createdAt' | 'updatedAt' | 'authorId'>, userID: string) => {
    return prisma.posts.create(
        {
            data: {
                ...data,
                authorId: userID
            }
        }
    );
};

export const postService = { getPostsService, createPostService };
