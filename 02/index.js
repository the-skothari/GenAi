import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
  apiKey: "_YOUR_API_KEY",
});

async function main() {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    // contents: "what is my name",
    contents: [
      {
        role: "user",
        parts: [{ text: "What is current date." }],
      },
    ],
  });
  console.log(response.text);
}

main();
