import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(100),
  email: z.string().trim().email("Please enter a valid email").max(255),
  company: z.string().trim().max(120).default(""),
  details: z.string().trim().min(10, "Tell me a little more (at least 10 characters)").max(2000),
}).strict();

export type ContactSubmission = z.infer<typeof contactSchema>;