
import { GoogleGenAI } from "@google/genai";
import { SYSTEM_INSTRUCTION } from "../constants";

export interface SearchResult {
  text: string;
  links: { web?: { uri: string, title: string }, maps?: { uri: string, title: string } }[];
}

export class GeminiService {
  private ai: GoogleGenAI;

  constructor() {
    this.ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  }

  async sendMessage(prompt: string, history: { role: string, parts: { text: string }[] }[] = []): Promise<string> {
    try {
      const response = await this.ai.models.generateContent({
        model: 'gemini-3-pro-preview',
        contents: [
          ...history,
          { role: 'user', parts: [{ text: prompt }] }
        ],
        config: {
          systemInstruction: SYSTEM_INSTRUCTION,
          temperature: 0.7,
          topP: 0.95,
          topK: 64,
        }
      });

      return response.text || "I'm sorry, I couldn't generate a response. Please check your query or try again.";
    } catch (error: any) {
      console.error("Gemini API Error:", error);
      if (error && error.message && error.message.includes("Requested entity was not found")) {
        return "ERROR_API_KEY_EXPIRED";
      }
      return "An error occurred while communicating with the AI. Ensure your environment is set up correctly.";
    }
  }

  /**
   * Advanced search powered by Gemini 3 Pro with Google Search grounding.
   */
  async searchIntel(prompt: string): Promise<SearchResult> {
    try {
      const response = await this.ai.models.generateContent({
        model: 'gemini-3-pro-preview',
        contents: [{ role: 'user', parts: [{ text: prompt }] }],
        config: {
          systemInstruction: "You are a Cyber Threat Intelligence analyst. Use Google Search to find up-to-date information on vulnerabilities, exploits, or security news. Always provide a clear summary and reference specific sources.",
          tools: [{ googleSearch: {} }],
          thinkingConfig: { thinkingBudget: 4000 }
        }
      });

      const text = response.text || "";
      const links = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];

      return { text, links };
    } catch (error) {
      console.error("Gemini Search Error:", error);
      return { text: "Failed to perform intelligence search.", links: [] };
    }
  }

  async streamResponse(prompt: string, history: { role: string, parts: { text: string }[] }[] = [], onChunk: (text: string) => void) {
    try {
      const result = await this.ai.models.generateContentStream({
        model: 'gemini-3-pro-preview',
        contents: [
          ...history,
          { role: 'user', parts: [{ text: prompt }] }
        ],
        config: {
          systemInstruction: SYSTEM_INSTRUCTION,
          temperature: 0.7,
        }
      });

      let fullText = "";
      for await (const chunk of result) {
        const chunkText = chunk.text || "";
        fullText += chunkText;
        onChunk(fullText);
      }
    } catch (error) {
      console.error("Gemini Streaming Error:", error);
      onChunk("Error during streaming. Please retry.");
    }
  }
}

export const geminiService = new GeminiService();
