
import { GoogleGenAI, Type } from "@google/genai";
import { Lead } from "../types";
import { Language } from "../i18n";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY! });

export const analyzeLeadWithAI = async (lead: Lead, lang: Language) => {
  const languageNames = { kg: 'Kyrgyz', ru: 'Russian', en: 'English' };
  const prompt = `Analyze this sales lead and provide strategic advice in ${languageNames[lang]} language:
  Lead Name: ${lead.name}
  Company: ${lead.company}
  Description: ${lead.description}
  Current Status: ${lead.status}
  Estimated Value: $${lead.value}
  
  Please provide JSON response:
  1. A "nextAction" (string).
  2. A "winProbability" (number 0-100).
  3. A "emailSnippet" (string).
  4. A "suggestedTone" (string).
  5. A "strategicInsight" (string) - deeply analyze the business fit.`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            nextAction: { type: Type.STRING },
            winProbability: { type: Type.NUMBER },
            emailSnippet: { type: Type.STRING },
            suggestedTone: { type: Type.STRING },
            strategicInsight: { type: Type.STRING }
          },
          required: ["nextAction", "winProbability", "emailSnippet", "strategicInsight"]
        }
      }
    });

    return JSON.parse(response.text);
  } catch (error) {
    console.error("AI Analysis failed:", error);
    return null;
  }
};

export const researchCompanyWithSearch = async (companyName: string, lang: Language) => {
  const prompt = `Research the latest news, stock trends, and market position of the company "${companyName}". 
  Provide a brief summary and 3 strategic talking points for a sales meeting in ${lang === 'kg' ? 'Kyrgyz' : (lang === 'ru' ? 'Russian' : 'English')}.`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-pro-preview",
      contents: prompt,
      config: {
        tools: [{ googleSearch: {} }],
      },
    });
    
    // Extract URLs from grounding metadata
    const sources = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
    return {
      text: response.text,
      sources: sources
    };
  } catch (error) {
    console.error("Market research failed:", error);
    return null;
  }
};

export const chatWithAssistant = async (message: string, lang: Language, context?: any) => {
  const languageNames = { kg: 'Kyrgyz', ru: 'Russian', en: 'English' };
  const prompt = `You are AiNabi, a specialized AI Sales Assistant. 
  Respond ONLY in ${languageNames[lang]} language.
  Context: ${JSON.stringify(context || {})}
  User Message: ${message}`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
    });
    return response.text;
  } catch (error) {
    return lang === 'kg' ? "Кечиресиз, байланышта ката кетти." : "Sorry, connection error.";
  }
};
