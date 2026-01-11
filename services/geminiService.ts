
import { GoogleGenAI, Type } from "@google/genai";
import { SYSTEM_PROMPT } from "../constants";
import { ValidationResponse } from "../types";

export const validateCableDesign = async (input: string): Promise<ValidationResponse> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: input,
      config: {
        systemInstruction: SYSTEM_PROMPT,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            extracted_fields: {
              type: Type.OBJECT,
              properties: {
                standard: { type: Type.STRING, nullable: true },
                voltage: { type: Type.STRING, nullable: true },
                conductor_material: { type: Type.STRING, nullable: true },
                conductor_class: { type: Type.STRING, nullable: true },
                cable_size_mm2: { type: Type.NUMBER, nullable: true },
                insulation_material: { type: Type.STRING, nullable: true },
                insulation_thickness_mm: { type: Type.NUMBER, nullable: true },
              },
              required: ["standard", "voltage", "conductor_material", "conductor_class", "cable_size_mm2", "insulation_material", "insulation_thickness_mm"],
            },
            validation_results: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  field: { type: Type.STRING },
                  provided: { type: Type.STRING, nullable: true },
                  expected: { type: Type.STRING, nullable: true },
                  status: { type: Type.STRING },
                  explanation: { type: Type.STRING },
                },
                required: ["field", "status", "explanation"],
              },
            },
            summary: { type: Type.STRING },
            confidence_score: { type: Type.NUMBER },
          },
          required: ["extracted_fields", "validation_results", "summary", "confidence_score"],
        },
      },
    });

    const result = JSON.parse(response.text || '{}') as ValidationResponse;
    return result;
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw new Error("Failed to validate cable design. Please try again.");
  }
};
