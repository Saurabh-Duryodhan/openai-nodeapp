import { GoogleGenAI } from '@google/genai';
import { configDotenv } from "dotenv";
import { OpenAI } from "openai";
configDotenv()

const open_ai_client = new OpenAI({ apiKey: process.env.OPEN_API_KEY })
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function interaction(input_text) {
    try {
        const response = await ai.interactions.create({
            model: process.env.GEMINI_MODEL || "gemini-3.8-flash",
            input: input_text,
        });
        return response?.output_text
    } catch (error) {
        throw new Error(error?.message)
    }
}

export { open_ai_client }