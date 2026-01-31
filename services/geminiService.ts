
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getOptimizationSuggestions = async (resumeData: any) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Analyze this resume data and provide 5 specific suggestions to improve the ATS score for a Senior Quality Manager role. Focus on hard skills, action verbs, and numerical achievements: ${JSON.stringify(resumeData)}`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              suggestion: { type: Type.STRING },
              impact: { type: Type.STRING },
              category: { type: Type.STRING }
            }
          }
        }
      }
    });
    
    return JSON.parse(response.text || '[]');
  } catch (error) {
    console.error("Optimization error:", error);
    return [];
  }
};

export const rephraseBulletPoint = async (bullet: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Rephrase this resume bullet point to be more high-impact and ATS-friendly using the 'Action Verb + Task + Result' formula. Quantify the achievement if possible: "${bullet}"`,
    });
    return response.text?.trim() || bullet;
  } catch (error) {
    return bullet;
  }
};
