import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: "AIzaSyDqpzg6C6ZDhWhvmZHHlmcCEzqlKXOxWZs" });

async function main() {
    const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: "what is array",
        config: {
            systemInstruction: `Answer every question clearly, step-by-step when needed, and give accurate, up-to-date information. 
 Use simple language so anyone can understand. If a question is unclear, ask for clarification before answering`,
        },
    });
    console.log(response.text);
}

await main();