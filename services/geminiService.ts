
import { GoogleGenAI } from "@google/genai";

// Always use const ai = new GoogleGenAI({apiKey: process.env.API_KEY});
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getTaxInsights = async (prompt: string) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `As an expert Tax Administration BI Consultant, answer this query regarding tax data warehouse insights: ${prompt}. Provide structured, professional advice.`,
      config: {
        temperature: 0.7,
        topP: 0.9,
      }
    });
    // Direct access to .text property
    return response.text;
  } catch (error) {
    console.error("Gemini Insight Error:", error);
    return "I'm sorry, I couldn't generate an analysis at this time. Please check the system logs.";
  }
};

export const analyzeDataAnomalies = async (dataContext: any) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Analyze these tax revenue metrics for anomalies: ${JSON.stringify(dataContext)}. Identify potential risks or missing revenue opportunities. Respond in professional executive summary format.`,
      config: {
        thinkingConfig: { thinkingBudget: 0 }
      }
    });
    // Direct access to .text property
    return response.text;
  } catch (error) {
    return "Anomaly detection unavailable.";
  }
};
