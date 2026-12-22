import { z } from "zod"

/** What the enquiry is about, so it reaches the right people. Labels are shown on the form and in the email subject. */
export const contactTopics = [
  { value: "project", label: "New project or tender" },
  { value: "support", label: "Support for an installed system" },
  { value: "other", label: "Something else" },
] as const

export type ContactTopic = (typeof contactTopics)[number]["value"]

export const topicLabel = (topic: ContactTopic) => contactTopics.find((t) => t.value === topic)?.label ?? topic

export const contactSchema = z.object({
  topic: z.enum(["project", "support", "other"], { error: "Choose what your message is about" }),
  fullName: z
    .string()
    .trim()
    .min(2, "Enter your full name")
    .max(100, "Keep your name under 100 characters"),
  organization: z.string().trim().max(150, "Keep the organization name under 150 characters"),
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
