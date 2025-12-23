
import { GoogleGenAI, Type, GenerateContentResponse } from "@google/genai";
import { FormConfig, FormResponse, AIInsight } from "../types";

/**
 * Analyzes form responses using Gemini AI to provide insights, trends, and recommendations.
 */
export const analyzeData = async (form: FormConfig, responses: FormResponse[]): Promise<AIInsight> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const dataSummary = responses.map(r => JSON.stringify(r.data)).join('\n');
  const fieldsDescription = form.fields.map(f => `${f.label} (${f.type})`).join(', ');

  const prompt = `
    Analyze the following form response data for the form titled "${form.title}".
    Fields collected: ${fieldsDescription}
    
    Response Data:
    ${dataSummary}
    
    Please provide a concise analysis including:
    1. A summary of the overall feedback.
    2. Key trends identified in the responses.
    3. Actionable recommendations based on the data.
    4. Overall sentiment (must be exactly 'positive', 'neutral', or 'negative').
  `;

  try {
    const response: GenerateContentResponse = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            summary: { type: Type.STRING },
            trends: { 
              type: Type.ARRAY,
              items: { type: Type.STRING }
            },
            recommendations: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            },
            sentiment: { 
              type: Type.STRING,
              description: "The overall sentiment: positive, neutral, or negative"
            }
          },
          required: ["summary", "trends", "recommendations", "sentiment"]
        }
      }
    });

    // Access the .text property directly as per guidelines (not text())
    const result = JSON.parse(response.text || '{}');
    return result as AIInsight;
  } catch (error) {
    console.error("Gemini analysis failed:", error);
    throw error;
  }
};
