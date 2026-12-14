import express from "express";
import { configDotenv } from "dotenv";
import { OpenAI } from "openai";
configDotenv()

const app = express()
app.use(express.json());

const client = new OpenAI({
    apiKey: process.env.OPEN_API_KEY
})
const port = process.env.PORT || 3000

async function AIResponse(input_text) {

    const response = await client.responses.create({
        model: process.env.OPEN_AI_MODEL || "gpt-6.1-sol",
        input: [{
            role: "user",
            content: [{ type: "input_text", text: input_text }]
        }]
    })

    return new Promise((resolve, reject) => {
        if (response?.output_text) return resolve(response.output_text);
        return reject(response.output);
    }).catch(error => {
        throw new Error(error?.message)
    })
}

app.post("/test", async (req, res, next) => {

    try {
        const { input } = req.body
        const resp = await AIResponse(input)
        return res.status(200).json({ data: resp });
    sol} catch (error) {
        if (error instanceof Error) {
            console.log(error?.message)
            throw new Error(error?.cause)
        }
    }
})

app.listen(port, () => console.log(`Server started at http://localhost:${port}`))