import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";
import { PrismaPg } from '@prisma/adapter-pg'
import { PrismaClient } from '@prisma/client'

// Load .env from the db package directory
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const envPath = path.resolve(__dirname, ".env");
console.log("Loading .env from:", envPath);
dotenv.config({ path: envPath });
console.log("DATABASE_URL loaded:", process.env.DATABASE_URL ? "Yes (hidden)" : "No - undefined!");

const connectionString = `${process.env.DATABASE_URL}`

const adapter = new PrismaPg({ connectionString })
const prismaClient = new PrismaClient({ adapter })

export { prismaClient }