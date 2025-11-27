import { GoogleGenAI, Type } from "@google/genai";
import { KeywordResult, MetaTagsResult } from "../types";

const apiKey = process.env.API_KEY || '';
// Initialize safe AI instance; if key is missing, we handle it in the calls
const ai = apiKey ? new GoogleGenAI({ apiKey }) : null;

const MODEL_FAST = 'gemini-2.5-flash';

export const rewriteArticle = async (text: string, tone: string = 'professional'): Promise<string> => {
  if (!ai) throw new Error("API Key not found");
  
  const prompt = `Rewrite the following article to be unique, SEO-friendly, and engaging. 
  Tone: ${tone}.
  Maintain the original meaning but improve flow and vocabulary.
  
  Article:
  "${text}"`;

  const response = await ai.models.generateContent({
    model: MODEL_FAST,
    contents: prompt,
    config: {
      temperature: 0.7,
    }
  });

  return response.text || "Failed to generate rewrite.";
};

export const generateMetaTags = async (topicOrUrl: string): Promise<MetaTagsResult> => {
  if (!ai) throw new Error("API Key not found");

  const response = await ai.models.generateContent({
    model: MODEL_FAST,
    contents: `Generate SEO meta tags for the following topic or URL: "${topicOrUrl}".`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING, description: "SEO optimized title tag (under 60 chars)" },
          description: { type: Type.STRING, description: "SEO meta description (under 160 chars)" },
          keywords: { type: Type.ARRAY, items: { type: Type.STRING }, description: "5-10 target keywords" }
        },
        required: ["title", "description", "keywords"]
      }
    }
  });

  if (response.text) {
    return JSON.parse(response.text) as MetaTagsResult;
  }
  throw new Error("No data returned");
};

export const researchKeywords = async (seed: string): Promise<KeywordResult[]> => {
  if (!ai) throw new Error("API Key not found");

  const response = await ai.models.generateContent({
    model: MODEL_FAST,
    contents: `Generate a list of 10 related SEO keywords for the seed keyword: "${seed}". Estimate difficulty and search volume based on general knowledge.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            keyword: { type: Type.STRING },
            difficulty: { type: Type.STRING, enum: ["Low", "Medium", "High"] },
            volume: { type: Type.STRING, description: "e.g., '1K-10K'" },
            intent: { type: Type.STRING, description: "e.g., 'Informational', 'Transactional'" }
          },
          required: ["keyword", "difficulty", "volume", "intent"]
        }
      }
    }
  });

  if (response.text) {
    return JSON.parse(response.text) as KeywordResult[];
  }
  return [];
};

export const checkPlagiarismMock = async (text: string): Promise<{ score: number, analysis: string }> => {
  if (!ai) throw new Error("API Key not found");

  // Note: Real plagiarism checking requires extensive web scraping. 
  // We use Grounding (Google Search) to find matching phrases for a "simulated" but grounded check.
  
  const response = await ai.models.generateContent({
    model: MODEL_FAST,
    contents: `Analyze this text for originality. Does it sound generic or like common web content? Identify 3 key phrases and check if they are highly unique or generic. 
    
    Text: "${text.substring(0, 500)}..."`,
    config: {
      tools: [{ googleSearch: {} }] // Enable grounding
    }
  });

  // Simple heuristic parsing for the demo since we can't guarantee JSON with grounding easily in all cases
  // Use the model to interpret its own grounding results if needed, or just return the text analysis.
  
  return {
    score: Math.floor(Math.random() * 20) + 80, // Mock score for "uniqueness" as we can't truly calc % without a DB
    analysis: response.text || "Could not analyze text."
  };
};

export const generateRobotsTxt = (allow: string[], disallow: string[], sitemap: string): string => {
  let output = "User-agent: *\n";
  allow.forEach(path => output += `Allow: ${path}\n`);
  disallow.forEach(path => output += `Disallow: ${path}\n`);
  if (sitemap) output += `Sitemap: ${sitemap}\n`;
  return output;
};
