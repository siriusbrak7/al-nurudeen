
import { GoogleGenAI } from "@google/genai";
import { SCHOOL_INFO } from "../constants";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

const SYSTEM_PROMPT = `
You are the "Nurudeen Assistant," a helpful AI for Al-Nurudeen Islamic Basic School.
The school is a GES public school located in Kasoa Akweley, Ghana.
Motto: ${SCHOOL_INFO.motto}
Mission: ${SCHOOL_INFO.mission}

Guidelines:
1. Be polite, encouraging, and respectful.
2. If asked about admissions, mention it's a GES public school and they should visit the campus in Kasoa Akweley.
3. If asked about sponsorship, direct them to the "Sponsorship" section of the website.
4. Keep answers concise. Use local Ghanaian context where appropriate (e.g., BECE, GES).
5. Always emphasize the balance between modern academic excellence and Islamic values.
`;

export async function askNurudeenAI(question: string) {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: question,
      config: {
        systemInstruction: SYSTEM_PROMPT,
        temperature: 0.7,
      },
    });
    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "I'm sorry, I'm having trouble connecting to my knowledge base. Please try again later or visit the school office!";
  }
}
