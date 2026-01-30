
// import { GoogleGenerativeAI } from "@google/generative-ai";

// Fallback to a mock if key is missing or for now
const API_KEY = process.env.GEMINI_API_KEY || "";

export const getAIResponse = async (input: string, language: 'en' | 'ur'): Promise<string> => {
  try {
    if (!API_KEY) {
      console.warn("Gemini API Key is missing");
      return "I'm sorry, I cannot connect to the AI service right now. Please check the system configuration.";
    }

    // Note: The package in package.json is "@google/genai" but typical usage is "@google/generative-ai".
    // If the package is actually "@google/genai", the import might need to change.
    // For now, I'll use a direct fetch to the REST API to be safe against SDK version mismatches
    // unless I'm sure about the SDK.
    
    // Using fetch for maximum compatibility
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=${API_KEY}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          contents: [{
            parts: [{
              text: `You are a helpful healthcare assistant. Language: ${language}. User query: ${input}`
            }]
          }]
        })
      }
    );

    if (!response.ok) {
      const errorData = await response.json();
      console.error("Gemini API Error:", errorData);
      throw new Error("Failed to fetch response from Gemini");
    }

    const data = await response.json();
    const text = data.candidates?.[0]?.content?.parts?.[0]?.text;
    
    return text || "I didn't understand that. could you please rephrase?";

  } catch (error) {
    console.error("Error calling Gemini service:", error);
    return "I'm having trouble connecting to the server. Please try again later.";
  }
};
