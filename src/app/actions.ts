"use server";

import { generateFlirtyResponses } from "@/ai/flows/generate-flirty-responses";

type GenerateRizzResult = 
  | { success: true; data: string[] }
  | { success: false; error: string };

export async function generateRizz(imageDataUri: string): Promise<GenerateRizzResult> {
  if (!process.env.GOOGLE_API_KEY) {
    console.error("GOOGLE_API_KEY is not set in the environment.");
    return {
        success: false,
        error: "The GOOGLE_API_KEY is missing. Please add it to your .env.local file.",
    };
  }
  
  try {
    const result = await generateFlirtyResponses({ photoDataUri: imageDataUri });
    return {
      success: true,
      data: result.responses,
    };
  } catch (error: any) {
    console.error("Error generating flirty responses:", error);

    let errorMessage = "An unexpected error occurred.";
    if (error.message) {
      if (error.message.includes('403')) {
        errorMessage = "API Key Forbidden. Your key may be invalid or the 'Generative Language API' might not be enabled in your Google Cloud project.";
      } else if (error.message.includes('API key not valid')) {
        errorMessage = "Your GOOGLE_API_KEY is invalid. Please check and correct it in your .env.local file.";
      } else if (error.message.includes('fetch failed')) {
        errorMessage = "The server could not connect to Google AI. This might be a network issue (firewall or proxy). Please check your connection.";
      } else if (error.message.includes('429')) {
        errorMessage = "API rate limit exceeded. Please wait a moment and try again.";
      } else {
        errorMessage = "The AI model failed to generate a response. Please try again."
      }
    }
    
    return {
      success: false,
      error: errorMessage,
    };
  }
}
