import { GoogleGenerativeAI } from "@google/generative-ai";
import { NextResponse } from "next/server";

const genAI = new GoogleGenerativeAI(process.env.GOOGLE_API_KEY);

export async function POST(req) {
  try {
    const { prompt } = await req.json();

    if (!prompt) {
      return NextResponse.json({ error: "Prompt is required" }, { status: 400 });
    }

    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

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
            "options": ["Option 1", "Option 2"]
          }
        ]
      }
      Return ONLY raw JSON. No markdown.
    `;

    const result = await model.generateContent([systemPrompt, prompt]);
    const responseText = result.response.text();

    const cleanJson = responseText.replace(/```json|```/g, "").trim();
    const data = JSON.parse(cleanJson);

    return NextResponse.json(data);

  } catch (error) {
    console.error("API Error:", error);
    return NextResponse.json({ error: "Failed to generate form" }, { status: 500 });
  }
}
