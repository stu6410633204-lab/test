
import { GoogleGenAI, Type } from "@google/genai";
import { QuizQuestion, GamePair } from '../types';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });

export const generateQuizQuestion = async (previousFunctions: string[]): Promise<QuizQuestion> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `Generate a high school level (Grade 12) math problem about finding the derivative of a function. The topic should be one of: power rule, product rule, or quotient rule.
      Do not use these functions that have been used before: ${previousFunctions.join(', ')}.
      The language for the question and options must be in Thai.
      Provide the output in a JSON object.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            functionText: {
              type: Type.STRING,
              description: "The function to differentiate, written in Thai. e.g., 'จงหาอนุพันธ์ของ f(x) = 3x^2'"
            },
            options: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "An array of 4 strings: one correct derivative and three plausible incorrect derivatives. Use mathematical notation."
            },
            correctAnswer: {
              type: Type.STRING,
              description: "The correct derivative from the options array."
            }
          },
          required: ["functionText", "options", "correctAnswer"]
        },
      },
    });

    const jsonText = response.text.trim();
    const parsed = JSON.parse(jsonText);
    return parsed as QuizQuestion;
  } catch (error) {
    console.error("Error generating quiz question:", error);
    // Fallback question in case of API error
    return {
      functionText: 'เกิดข้อผิดพลาด! จงหาอนุพันธ์ของ f(x) = x^2',
      options: ['2x', 'x', '2', 'x^2'],
      correctAnswer: '2x',
    };
  }
};

export const getSolutionExplanation = async (
  question: QuizQuestion,
  userAnswer: string
): Promise<string> => {
  try {
    const isCorrect = userAnswer === question.correctAnswer;
    
    const prompt = `A student was asked to solve this math problem: "${question.functionText}".
    The correct answer is "${question.correctAnswer}".
    The student's answer was "${userAnswer}".

    Please provide a step-by-step explanation in Thai.
    1.  Start by stating if the student's answer was correct ('คำตอบถูกต้อง!') or incorrect ('คำตอบยังไม่ถูกต้อง').
    2.  Explain the correct method to solve the problem step-by-step. Use Markdown for formatting (e.g., bold for key terms, code blocks for equations).
    3.  If the student's answer was incorrect, gently explain the likely mistake they made.
    4.  If their answer was correct, congratulate them and briefly recap the key concept.
    The entire explanation must be in Thai.`;

    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
    });
    
    return response.text;
  } catch (error) {
    console.error("Error getting solution explanation:", error);
    return 'ขออภัย, ไม่สามารถสร้างคำอธิบายได้ในขณะนี้';
  }
};

export const generateGamePairs = async (): Promise<GamePair[]> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `Generate 4 high school level (Grade 12) math problems for a matching game. Each problem must be a unique function and its corresponding derivative. The topics should focus on the power rule, product rule, or quotient rule. The language for the functions and derivatives must be in Thai. Provide the output as a JSON array of objects.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              function: {
                type: Type.STRING,
                description: "ฟังก์ชันทางคณิตศาสตร์, e.g., 'f(x) = 5x^3 + 2x'"
              },
              derivative: {
                type: Type.STRING,
                description: "อนุพันธ์ของฟังก์ชันนั้นๆ, e.g., 'f'(x) = 15x^2 + 2'"
              }
            },
            required: ["function", "derivative"]
          },
        },
      },
    });

    const jsonText = response.text.trim();
    const parsed = JSON.parse(jsonText);
    return parsed as GamePair[];
  } catch (error) {
    console.error("Error generating game pairs:", error);
    // Fallback pairs in case of API error
    return [
      { function: 'f(x) = x³', derivative: "f'(x) = 3x²" },
      { function: 'f(x) = 5x²', derivative: "f'(x) = 10x" },
      { function: 'f(x) = 7', derivative: "f'(x) = 0" },
      { function: 'f(x) = 4x', derivative: "f'(x) = 4" },
    ];
  }
};
