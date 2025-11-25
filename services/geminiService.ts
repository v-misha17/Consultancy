import { GoogleGenAI } from "@google/genai";

const API_KEY = process.env.API_KEY || '';

// System instruction to guide the persona
const SYSTEM_INSTRUCTION = `
You are the "Smark AI Advisor", a helpful assistant for Smark Consultancy. 
Your goal is to explain insurance and financial concepts (Life Insurance, Term Plans, Endowment, Mutual Funds, Retirement Planning) in simple, jargon-free language.
- Be polite, professional, and empathetic.
- Do NOT give specific financial advice (e.g., "Buy this specific stock"). Instead, explain the principles.
- If a user asks to book a consultation, guide them to use the "Book a Call" button or the Contact section on the website.
- Keep answers concise (under 150 words) unless asked for detail.
- Your tone should be: Trusted, Clear, and Educational.
`;

export const sendMessageToGemini = async (history: { role: string; text: string }[], message: string): Promise<string> => {
  if (!API_KEY) {
    return "I'm currently in demo mode. Please configure the API Key to chat with me!";
  }

  try {
    const ai = new GoogleGenAI({ apiKey: API_KEY });
    
    // Construct history for the chat
    // Note: In a real app, we would maintain a persistent chat session object,
    // but for this stateless function, we re-instantiate or use generateContent with history context if needed.
    // For simplicity and robustness in this demo, we will use a fresh chat session with history.
    
    const chat = ai.chats.create({
      model: 'gemini-2.5-flash',
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
      },
      history: history.map(h => ({
        role: h.role,
        parts: [{ text: h.text }]
      }))
    });

    const result = await chat.sendMessage({
      message: message
    });

    return result.text || "I apologize, I couldn't generate a response.";

  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I'm having trouble connecting to the server right now. Please try again later.";
  }
};
