import { type Prompt, type InsertPrompt } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getPrompt(id: string): Promise<Prompt | undefined>;
  createPrompt(prompt: InsertPrompt): Promise<Prompt>;
  updatePromptResponse(id: string, response: any, responseType: string, duration: string): Promise<Prompt | undefined>;
  getRecentPrompts(limit: number): Promise<Prompt[]>;
}

export class MemStorage implements IStorage {
  private prompts: Map<string, Prompt>;

  constructor() {
    this.prompts = new Map();
  }

  async getPrompt(id: string): Promise<Prompt | undefined> {
    return this.prompts.get(id);
  }

  async createPrompt(insertPrompt: InsertPrompt): Promise<Prompt> {
    const id = randomUUID();
    const prompt: Prompt = {
      ...insertPrompt,
      id,
      subject: insertPrompt.subject || null,
      response: null,
      responseType: null,
      duration: null,
      createdAt: new Date(),
    };
    this.prompts.set(id, prompt);
    return prompt;
  }

  async updatePromptResponse(id: string, response: any, responseType: string, duration: string): Promise<Prompt | undefined> {
    const prompt = this.prompts.get(id);
    if (!prompt) return undefined;

    const updatedPrompt: Prompt = {
      ...prompt,
      response,
      responseType,
      duration,
    };
    this.prompts.set(id, updatedPrompt);
    return updatedPrompt;
  }

  async getRecentPrompts(limit: number): Promise<Prompt[]> {
    const prompts = Array.from(this.prompts.values())
      .sort((a, b) => (b.createdAt?.getTime() || 0) - (a.createdAt?.getTime() || 0))
      .slice(0, limit);
    return prompts;
  }
}

export const storage = new MemStorage();
