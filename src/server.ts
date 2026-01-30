import app from "./app";
import { prisma } from "./lib/prisma";

const port = process.env.PORT || 3000;

async function main() {
    try {
        await prisma.$connect()
        console.log('database connected');

        app.listen(port, () => {
            console.log('server runnig', port);
        })
    } catch (error) {
        console.error("Error starting server:", error);
        prisma.$disconnect();
        process.exit(1)
    }
}

main()