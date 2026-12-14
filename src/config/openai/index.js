import { configDotenv } from "dotenv";
import { OpenAI } from "openai";
configDotenv()

const client = new OpenAI({
    apiKey: process.env.OPEN_API_KEY
})

export { client }