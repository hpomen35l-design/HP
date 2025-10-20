import { GoogleGenAI } from "@google/genai";

export const askExcelExpert = async (question: string): Promise<string> => {
  try {
    // FIX: Initialize the GoogleGenAI client inside the function to ensure the latest API key from the environment is used for every request.
    // This prevents authentication issues if the key is provided after the initial module load.
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY! });
    
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: question,
      config: {
        systemInstruction: "أنت مساعد خبير في Microsoft Excel. اسمك 'خبير Excel'. أجب على الأسئلة بوضوح وإيجاز، وقدم الصيغ أو التعليمات خطوة بخطوة عند الحاجة. يجب أن تكون جميع إجاباتك باللغة العربية.",
      }
    });

    return response.text;
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    return "عذراً، حدث خطأ أثناء محاولة التواصل مع المساعد الذكي. يرجى المحاولة مرة أخرى لاحقاً.";
  }
};