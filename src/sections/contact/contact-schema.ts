import { z } from "zod"

export const contactSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Enter your full name")
    .max(100, "Keep your name under 100 characters"),
  email: z.string().trim().pipe(z.email("Enter a valid email address, like name@company.com")),
  subject: z
    .string()
    .trim()
    .min(3, "Add a subject so we can route your message")
    .max(150, "Keep the subject under 150 characters"),
  message: z
    .string()
    .trim()
    .min(10, "Tell us a little more, at least 10 characters")
    .max(2000, "Keep your message under 2,000 characters"),
})

export type ContactValues = z.infer<typeof contactSchema>
