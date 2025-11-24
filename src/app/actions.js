'use server'


import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GOOGLE_API_KEY);

export async function generateForm(userPrompt)
{
    const model = genAI.getGenerativeModel({
        model: "gemini-2.5-flash"
    });

    const systemPrompt = `
    You are a Form Generator. Convert the user's request into a JSON object.
    
    The JSON structure must look EXACTLY like this:
    {
      "title": "Form Title",
      "fields": [
        {
          "label": "Field Label",
          "name": "unique_field_name",
          "type": "text" (or "number", "email", "select", "checkbox"),
          "placeholder": "Placeholder text",
          "options": ["Option 1", "Option 2"] (ONLY if type is select)
        }
      ]
    }

    Return ONLY raw JSON. No markdown (no \`\`\`json).
    `;


    try {
        const result = await model.generateContent([systemPrompt, userPrompt]);

        const response = result.response.text();

        const cleanJson = response.replace(/```json|```/g, "").trim();

        return JSON.parse(cleanJson);
    } catch (error) {
        console.error("AI error", error);
        return null;
    }
}