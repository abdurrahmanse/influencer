import { z } from "zod";

export const topics = ["Brand partnership", "Speaking", "Production", "Press", "Just saying hi"] as const;
export const budgets = ["Under $5k", "$5k–$15k", "$15k–$30k", "$30k+"] as const;

export const contactSchema = z.object({
  name: z.string().min(2, "Please tell me your name."),
  email: z.email("Please enter a valid email address."),
  topic: z.enum(topics),
  budget: z.enum(budgets).optional(),
  message: z.string().min(20, "A few more details help (at least 20 characters)."),
});

export type ContactValues = z.infer<typeof contactSchema>;
