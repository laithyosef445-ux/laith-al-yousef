
import { GoogleGenAI, GenerateContentResponse } from "@google/genai";

const API_KEY = process.env.API_KEY || "";

export const sendMessageToGemini = async (
  prompt: string, 
  history: { role: string; parts: { text: string }[] }[],
  useDeepThinking: boolean = false
): Promise<string> => {
  const ai = new GoogleGenAI({ apiKey: API_KEY });
  try {
    const modelName = useDeepThinking ? 'gemini-3-pro-preview' : 'gemini-3-flash-preview';
    
    const config: any = {
      systemInstruction: "أنت مساعد ذكي يدعى 'ليث AI'. تتحدث باللغة العربية بطلاقة وبأسلوب ودي ومحترم. استخدم الرموز التعبيرية (emojis) في ردودك لجعل المحادثة أكثر حيوية وتفاعلية، تماماً مثل شات جي بي تي. ساعد المستخدمين في الإجابة على أسئلتهم وحل مشاكلهم بدقة.",
    };

    if (useDeepThinking) {
      config.thinkingConfig = { thinkingBudget: 16000 };
    }

    const response = await ai.models.generateContent({
      model: modelName,
      contents: [...history, { role: 'user', parts: [{ text: prompt }] }],
      config: config
    });
    
    return response.text || "عذراً، لم أتمكن من توليد رد حالياً. 🤖";
  } catch (error) {
    console.error("Gemini Text Error:", error);
    throw error;
  }
};

export const generateImageWithGemini = async (prompt: string): Promise<string> => {
  const ai = new GoogleGenAI({ apiKey: API_KEY });
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [{ text: prompt }]
      },
      config: {
        imageConfig: {
          aspectRatio: "1:1"
        }
      }
    });

    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) {
        return `data:image/png;base64,${part.inlineData.data}`;
      }
    }
    throw new Error("No image data found in response");
  } catch (error) {
    console.error("Gemini Image Error:", error);
    throw error;
  }
};
