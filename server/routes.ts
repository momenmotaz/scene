import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertPromptSchema, promptResponseSchema, n8nConfigSchema } from "@shared/schema";
import { detectSubject } from "@shared/subject-detector";
import { getSubjectBackground } from "@shared/subject-backgrounds";
import { getSpecializedPrompt } from "@shared/specialized-prompts";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  // Send prompt to N8N and get response
  app.post("/api/prompts", async (req, res) => {
    try {
      const { content, subject } = insertPromptSchema.parse(req.body);
      const { config } = z.object({ config: n8nConfigSchema }).parse(req.body);

      // Detect subject if not provided
      const detectedSubject = subject || detectSubject(content);
      
      // Create prompt record with detected subject
      const prompt = await storage.createPrompt({ content, subject: detectedSubject as any });

      // Get specialized prompt for the subject
      const specializedPrompt = getSpecializedPrompt(detectedSubject as any);
      
      // Replace placeholder in specialized prompt with actual content
      const finalPrompt = specializedPrompt.replace(/\{\{ \$json\.body\.prompt \}\}/g, content);

      // Send to N8N endpoint
      const startTime = Date.now();
      
      try {
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), config.timeout);

        console.log("Sending to N8N:", {
          prompt: content,
          subject: detectedSubject,
          specialized_prompt_length: finalPrompt.length
        });

        const response = await fetch(config.endpoint, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ 
            prompt: finalPrompt,
            subject: detectedSubject
          }),
          signal: controller.signal,
        });

        clearTimeout(timeoutId);

        if (!response.ok) {
          throw new Error(`N8N request failed: ${response.status} ${response.statusText}`);
        }

        const n8nResponse = await response.json();
        const duration = `${((Date.now() - startTime) / 1000).toFixed(1)}s`;

        // Handle different N8N response formats
        let responseData = n8nResponse;
        
        // If response is an array, take the first element
        if (Array.isArray(n8nResponse) && n8nResponse.length > 0) {
          responseData = n8nResponse[0];
          console.log('N8N Array Response First Element:', JSON.stringify(responseData, null, 2).substring(0, 500));
        }
        
        // Check if response has a 'text' field - this is where N8N usually puts LLM responses
        if (responseData.text && typeof responseData.text === 'string') {
          const textContent = responseData.text;
          
          // Check if it's direct HTML content (starts with <!DOCTYPE or <html)
          if (textContent.trim().toLowerCase().startsWith('<!doctype html') || 
              textContent.trim().toLowerCase().startsWith('<html')) {
            console.log('Found HTML content, length:', textContent.length);
            responseData = {
              type: "html",
              content: textContent.trim()
            };
          }
          // Check if it contains HTML wrapped in markdown code blocks
          else if (textContent.includes('```html')) {
            const htmlBlockMatch = textContent.match(/```html\s*([\s\S]*?)\s*```/i);
            if (htmlBlockMatch && htmlBlockMatch[1]) {
              responseData = {
                type: "html",
                content: htmlBlockMatch[1].trim()
              };
            } else {
              // Fallback: look for any HTML structure
              const htmlMatch = textContent.match(/(<!DOCTYPE html[\s\S]*)/i);
              if (htmlMatch && htmlMatch[1]) {
                responseData = {
                  type: "html",
                  content: htmlMatch[1].trim()
                };
              } else {
                responseData = {
                  type: "text",
                  content: { text: textContent }
                };
              }
            }
          }
          // Try to parse as JSON (in case it's nested JSON)
          else {
            try {
              const parsedJson = JSON.parse(textContent);
              responseData = parsedJson;
            } catch (parseError) {
              // If not JSON, treat as plain text
              responseData = {
                type: "text",
                content: { text: textContent }
              };
            }
          }
        }
        
        // Debug logging
        console.log('Processing N8N response:', {
          originalType: typeof n8nResponse,
          isArray: Array.isArray(n8nResponse),
          hasText: !!responseData.text,
          finalType: responseData.type,
          contentLength: responseData.content ? 
            (typeof responseData.content === 'string' ? responseData.content.length : 'object') : 'none'
        });
        
        // Additional check for content field (some N8N setups might use different field names)
        if (responseData.content && typeof responseData.content === 'string') {
          if (responseData.content.trim().toLowerCase().startsWith('<!doctype html') || 
              responseData.content.trim().toLowerCase().startsWith('<html')) {
            responseData = {
              type: "html",
              content: responseData.content.trim()
            };
          }
        }

        // Parse and validate N8N response
        const parsedResponse = promptResponseSchema.parse(responseData);

        // Update prompt with response - store content directly
        const updatedPrompt = await storage.updatePromptResponse(
          prompt.id,
          parsedResponse.content,
          parsedResponse.type,
          duration
        );

        res.json(updatedPrompt);
      } catch (error) {
        const duration = `${((Date.now() - startTime) / 1000).toFixed(1)}s`;
        
        if (error instanceof Error) {
          // Update prompt with error
          await storage.updatePromptResponse(
            prompt.id,
            { error: error.message },
            "error",
            duration
          );
          
          res.status(500).json({ 
            message: error.message,
            duration,
            promptId: prompt.id
          });
        } else {
          res.status(500).json({ 
            message: "Unknown error occurred",
            duration,
            promptId: prompt.id
          });
        }
      }
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ message: "Invalid request data", errors: error.errors });
      } else {
        res.status(500).json({ message: "Internal server error" });
      }
    }
  });

  // Get prompt by ID
  app.get("/api/prompts/:id", async (req, res) => {
    try {
      const prompt = await storage.getPrompt(req.params.id);
      if (!prompt) {
        return res.status(404).json({ message: "Prompt not found" });
      }
      res.json(prompt);
    } catch (error) {
      res.status(500).json({ message: "Internal server error" });
    }
  });

  // Get recent prompts
  app.get("/api/prompts", async (req, res) => {
    try {
      const limit = parseInt(req.query.limit as string) || 10;
      const prompts = await storage.getRecentPrompts(limit);
      res.json(prompts);
    } catch (error) {
      res.status(500).json({ message: "Internal server error" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
