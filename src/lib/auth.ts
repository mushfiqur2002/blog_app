import { betterAuth } from "better-auth";
import { prisma } from "./prisma";
import { prismaAdapter } from "better-auth/adapters/prisma";
import nodemailer from "nodemailer"
import emailTemplate from "../utils/emailTemplate";

const auth = betterAuth({
    database: prismaAdapter(prisma, {
        provider: "postgresql",
    }),
    trustedOrigins: [process.env.CLIENT_APP_URL!],
    user: {
        additionalFields: {
            role: {
                type: 'string',
                defaultValue: 'USER',
                required: false
            },
            phone: {
                type: 'string',
                required: false
            },
            status: {
                type: 'string',
                defaultValue: 'active',
                required: false
            }
        }
    },
    emailAndPassword: {
        enabled: true,
        autoSignIn: false,
        requireEmailVerification: true
    },
    emailVerification: {
        autoSignInAfterVerification: true,
        sendVerificationEmail: async ({ user, url, token }, request) => {
            const transporter = nodemailer.createTransport({
                host: process.env.MAIL_HOST,
                port: 587,
                secure: false, // Use true for port 465, false for port 587
                auth: {
                    user: process.env.MAIL_USER,
                    pass: process.env.MAIL_PASS,
                },
            });
            (async () => {
                try {
                    const info = await transporter.sendMail({
                        from: `"very sexy" <${process.env.MAIL_USER}>`,
                        to: user.email,
                        subject: "Email Verification (kor joldi)",
                        text: `Hello ${user.name}, if you gay lesbian not hello only mara khao`,
                        html: emailTemplate(user, url),
                    });
                } catch (error) {
                    console.log(error);
                    throw error
                }
            })();
        },
    },
});

export { auth };
