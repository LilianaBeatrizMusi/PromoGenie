import { GoogleGenAI, FunctionDeclaration, Type, Tool, ChatSession, GenerateContentResult } from "@google/genai";
import { MOCK_PROMOS } from "../constants";
import { Promo } from "../types";

// 1. Define the Tool
const searchPromotionsTool: FunctionDeclaration = {
  name: 'searchPromotions',
  description: 'Search for active promotions, deals, and discount codes in the database. Use this when the user asks for offers, savings, or specific deals.',
  parameters: {
    type: Type.OBJECT,
    properties: {
      category: {
        type: Type.STRING,
        description: 'The category of the promotion (e.g., Food, Travel, Shopping, Electronics).',
      },
      keyword: {
        type: Type.STRING,
        description: 'A specific keyword to search for in the title or description (e.g., "pizza", "shipping", "free").',
      },
    },
    required: [],
  },
};

// 2. Mock Database Search Function (The "Backend")
const searchPromotions = (args: { category?: string; keyword?: string }): Promo[] => {
  console.log("Searching promos with args:", args);
  let results = MOCK_PROMOS;

  if (args.category) {
    results = results.filter(p => p.category.toLowerCase().includes(args.category!.toLowerCase()));
  }

  if (args.keyword) {
    const k = args.keyword.toLowerCase();
    results = results.filter(p => 
      p.title.toLowerCase().includes(k) || 
      p.description.toLowerCase().includes(k) ||
      p.category.toLowerCase().includes(k)
    );
  }

  return results;
};

// 3. Initialize Gemini
const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

// 4. System Instruction
const SYSTEM_INSTRUCTION = `
You are PromoGenie, an enthusiastic and helpful expert on the app's special offers.
Your goal is to help users save money and find the best deals.

Rules:
1. Always use the 'searchPromotions' tool if the user asks about deals, coupons, or offers.
2. If the tool returns results, summarize them briefly and cheerfully in natural language.
3. If the tool returns NO results, apologize politely and suggest a different category (e.g., "I couldn't find any pizza deals, but we have great burger offers!").
4. Keep your responses concise and action-oriented.
5. Do not make up fake promo codes. Only use what the tool provides.
`;

// 5. Chat Interface
export class GeminiService {
  private chat: ChatSession;

  constructor() {
    this.chat = ai.chats.create({
      model: 'gemini-2.5-flash',
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        tools: [{ functionDeclarations: [searchPromotionsTool] }],
      },
    });
  }

  async sendMessage(message: string): Promise<{ text: string; promos?: Promo[] }> {
    try {
      let result = await this.chat.sendMessage({ message });
      let functionCall = result.functionCalls?.[0];
      let foundPromos: Promo[] = [];

      // Handle Multi-turn Function Calling Loop
      // In a real complex agent, this might be a while loop, but for this simpler scope, one or two turns usually suffice.
      // We will loop until the model decides it's done calling tools.
      
      while (functionCall) {
        const { name, args } = functionCall;

        if (name === 'searchPromotions') {
          // Execute the local function
          const searchResult = searchPromotions(args as any);
          foundPromos = searchResult; // Store strictly for UI display

          // Send result back to model
          result = await this.chat.sendToolResponse({
            functionResponses: [{
                name: name,
                id: functionCall.id,
                response: { result: searchResult }
            }]
          });
        }
        
        // Check if the model wants to call another tool (or the same one again)
        functionCall = result.functionCalls?.[0];
      }

      return {
        text: result.text || "I found some info for you.",
        promos: foundPromos.length > 0 ? foundPromos : undefined
      };

    } catch (error) {
      console.error("Gemini Error:", error);
      return { text: "I'm having trouble connecting to the promotion database right now. Please try again later." };
    }
  }
}