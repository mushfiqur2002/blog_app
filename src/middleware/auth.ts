import express, { Express, NextFunction, Request, Response, Router } from "express";
import { auth } from "../lib/auth";
const middleware = () => {
    return async (req: Request, res: Response, next: NextFunction) => {
        try {
            const seassion = await auth.api.getSession({
                headers: req.headers as any
            })

            if (!seassion) {
                return res.status(401).json({ error: 'Unauthorized' })
            }

            if (!seassion.user.emailVerified) {
                return res.status(401).json({ error: 'Email not verified' })
            }

            (req as any).user = seassion.user;

            console.log(seassion.user);

            next();
        } catch (error) {
            return res.status(401).json({ error: 'Unauthorized' })
        }
    }
}

export default middleware




