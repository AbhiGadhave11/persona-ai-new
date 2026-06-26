import { z } from "zod";

export const chatRequestSchema = z.object({
  personaId: z.string().min(1).max(50),
  message: z.string().min(1).max(2000).trim(),
  history: z.array(
    z.object({
      role: z.enum(["user", "assistant"]),
      content: z.string().max(5000),
    })
  ).max(20),
});

export type ChatRequest = z.infer<typeof chatRequestSchema>;
