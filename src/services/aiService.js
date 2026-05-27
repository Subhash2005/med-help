import { GoogleGenerativeAI } from '@google/generative-ai';
import { GEMINI_API_KEY } from '../config/env';

// Initialize the API
const genAI = new GoogleGenerativeAI(GEMINI_API_KEY);

export const fetchMedicineDetails = async (drugName, language = 'English') => {
  if (GEMINI_API_KEY === 'YOUR_GEMINI_API_KEY_HERE') {
    throw new Error('Please add your Gemini API Key in src/config/env.js');
  }

  const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

  const prompt = `
    You are a comprehensive medical database API. Provide details for the drug/medicine "${drugName}".
    
    IMPORTANT FORMATTING RULES:
    1. Write ALL content in short, easy-to-understand bullet points (using •).
    2. Explanations must be deep, elaborated, and highly educational.
    3. DO NOT use ANY markdown formatting like **bold** or *italics*. Use plain text only.
    4. Translate ALL output text into ${language}. The JSON keys must remain in English, but all values must be in ${language}.
    
    Structure the JSON EXACTLY like this (do not include markdown code blocks, just pure JSON):
    {
      "id": "generate-a-unique-id",
      "name": "${drugName}",
      "genericsAndCost": "Brand: ...\\nSalt: ...\\n\\nCheaper Alternatives:\\n• ...\\n• ...\\n\\nAvailability: Widely available in local pharmacies",
      "student": {
        "pharmacologyOverview": "• Point 1\\n• Point 2...",
        "mechanismOfAction": "• Point 1\\n• Point 2...",
        "diagrammaticFlow": "Provide a text-based ASCII flowchart illustrating the mechanism of action",
        "pharmacokinetics": "• Point 1\\n• Point 2...",
        "adverseEffects": "• Point 1\\n• Point 2..."
      },
      "normal": {
        "whatItIs": "• Point 1\\n• Point 2...",
        "howToUse": "• Point 1\\n• Point 2...",
        "sideEffects": "• Point 1\\n• Point 2..."
      },
      "doctor": {
        "prescribingGuidelines": "• Point 1\\n• Point 2...",
        "dosageAdjustments": "• Point 1\\n• Point 2...",
        "contraindications": "• Point 1\\n• Point 2...",
        "clinicalSignificance": "• Point 1\\n• Point 2..."
      }
    }
    Make sure the 'genericsAndCost' field provides the active chemical names and lists 2-3 cheaper generic brand alternatives globally available.
  `;

  try {
    const result = await model.generateContent(prompt);
    const responseText = result.response.text();
    const jsonString = responseText.replace(/```json/g, '').replace(/```/g, '').trim();
    return JSON.parse(jsonString);
  } catch (error) {
    console.error("AI Service Error:", error);
    throw error;
  }
};

export const getChatbotResponse = async (userMessage, history = [], language = 'English') => {
  if (GEMINI_API_KEY === 'YOUR_GEMINI_API_KEY_HERE') {
    return "Error: Please add your Gemini API Key in src/config/env.js to use the AI Chatbot.";
  }

  const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

  const formattedHistory = history.map(msg => ({
    role: msg.isUser ? "user" : "model",
    parts: [{ text: msg.text }],
  }));

  try {
    const chat = model.startChat({
      history: formattedHistory,
      systemInstruction: `You are a smart medical triage AI. Analyze the user's symptoms and explicitly state an 'Urgency Level' (Low, Medium, High, Emergency) at the very beginning of your response. Give deep, bullet-point recommendations. Do NOT use markdown bold/italics. Always include a disclaimer. YOU MUST RESPOND ENTIRELY IN ${language}.`,
    });

    const result = await chat.sendMessage(userMessage);
    return result.response.text();
  } catch (error) {
    console.error("Chatbot Error:", error);
    return "I'm sorry, I encountered an error processing your request.";
  }
};

export const checkInteractions = async (drugsArray, language = 'English') => {
  if (GEMINI_API_KEY === 'YOUR_GEMINI_API_KEY_HERE') {
    throw new Error('Please add your Gemini API Key in src/config/env.js');
  }

  const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });
  const drugListStr = drugsArray.join(", ");

  const prompt = `
    Analyze the following list of medications for any drug-drug interactions, duplicate therapies, or dangerous food interactions: ${drugListStr}
    
    IMPORTANT FORMATTING RULES:
    1. Write ALL content in short, easy-to-understand bullet points (using •).
    2. DO NOT use ANY markdown formatting like **bold** or *italics*. Use plain text only.
    3. Translate ALL output text into ${language}. JSON keys remain in English.
    
    Structure the JSON EXACTLY like this:
    {
      "severity": "Safe | Minor | Moderate | Severe",
      "interactions": ["• Point 1", "• Point 2"],
      "recommendation": "• Overall advice..."
    }
  `;

  try {
    const result = await model.generateContent(prompt);
    const responseText = result.response.text();
    const jsonString = responseText.replace(/```json/g, '').replace(/```/g, '').trim();
    return JSON.parse(jsonString);
  } catch (error) {
    console.error("AI Service Error:", error);
    throw error;
  }
};

export const analyzeImagePayload = async (base64Image, mode, language = 'English') => {
  if (GEMINI_API_KEY === 'YOUR_GEMINI_API_KEY_HERE') {
    throw new Error('Please add your Gemini API Key in src/config/env.js');
  }

  const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

  const imagePart = {
    inlineData: {
      data: base64Image,
      mimeType: "image/jpeg"
    }
  };

  let prompt = "";
  if (mode === 'prescription') {
    prompt = `
      You are an expert medical pharmacist. Analyze this prescription image.
      1. Extract the text using OCR, ignoring bad handwriting.
      2. Translate any complex medical jargon or Latin abbreviations (like BID, 1-0-1, SOS, PRN) into simple, step-by-step plain instructions.
      3. Explain what the medicine is used for.
      4. DO NOT use markdown bold/italics. Use • for bullets.
      5. Translate the final simple instructions and explanations into ${language}.
      
      Format the output clearly as plain text:
      Identified Medicines:
      • ...
      
      Instructions (${language}):
      • ...
    `;
  } else if (mode === 'pill') {
    prompt = `
      You are an expert pharmacist AI. Analyze this image of a pill/tablet.
      1. Identify the pill based on its color, shape, and any visible imprint codes.
      2. State the active chemical salt.
      3. Explain what it is used for and common warnings.
      4. DO NOT use markdown bold/italics. Use • for bullets.
      5. Translate your explanation into ${language}.
      
      Format the output clearly as plain text:
      Identified Pill:
      • ...
      
      Usage & Warnings (${language}):
      • ...
    `;
  }

  try {
    const result = await model.generateContent([prompt, imagePart]);
    return result.response.text();
  } catch (error) {
    console.error("Vision AI Error:", error);
    throw error;
  }
};
