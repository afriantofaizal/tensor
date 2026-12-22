"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2 } from "lucide-react";
import { useForm, useWatch } from "react-hook-form";
import { toast } from "sonner";

import { Button } from "@/src/components/ui/button";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/src/components/ui/field";
import { Input } from "@/src/components/ui/input";
import { Textarea } from "@/src/components/ui/textarea";
import { contactDetails } from "@/src/lib/data/contact";

import { contactSchema, type ContactValues } from "./contact-schema";

// Free Formspree form: create one at formspree.io and put its ID (the part after /f/) in .env.local
const FORMSPREE_ID = process.env.NEXT_PUBLIC_FORMSPREE_FORM_ID;

const MESSAGE_MAX = 2000;

export function ContactForm() {
  const {
    register,
    handleSubmit,
    reset,
    control,
    formState: { errors, isSubmitting },
  } = useForm<ContactValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: { fullName: "", email: "", subject: "", message: "" },
    mode: "onTouched",
  });

  // useWatch (not watch) keeps the component compatible with the React Compiler
  const messageLength = useWatch({ control, name: "message" })?.length ?? 0;

  const onSubmit = async (values: ContactValues) => {
    if (!FORMSPREE_ID) {
      toast.error("The contact form isn't connected yet", {
        description: `Email us directly at ${contactDetails.email.label}.`,
      });
      return;
    }

    const toastId = toast.loading("Sending your message…");
    const fallback = `email ${contactDetails.email.label}`;
    try {
      const response = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        // Formspree uses `email` as the reply-to address and `_subject` as the notification subject
        body: JSON.stringify({
          ...values,
          _subject: `Website enquiry: ${values.subject}`,
        }),
        // Don't leave the visitor watching a spinner on a stalled connection
        signal: AbortSignal.timeout(15000),
      });

      if (!response.ok) {
        const data = (await response.json().catch(() => null)) as {
          errors?: { message: string }[];
        } | null;
        const serverMessage = data?.errors?.map((e) => e.message).join(", ");
        // The form keeps its values on every failure, so the visitor can retry without retyping
        const description =
          response.status === 429
            ? `Too many messages from this connection. Wait a few minutes and try again, or ${fallback}.`
            : response.status >= 400 && response.status < 500 && serverMessage
              ? `${serverMessage}. Correct it and send again.`
              : `Our form service didn't respond properly (error ${response.status}). Try again shortly, or ${fallback}.`;
        toast.error("Message not sent", { id: toastId, description });
        return;
      }

      toast.success("Message sent", {
        id: toastId,
        description: `Thanks, ${values.fullName.trim().split(/\s+/)[0]}. We'll reply to ${values.email}.`,
      });
      reset();
    } catch (error) {
      console.error(error);
      const timedOut = error instanceof DOMException && error.name === "TimeoutError";
      toast.error("Message not sent", {
        id: toastId,
        description: timedOut
          ? `The request took too long. Check your connection and send again, or ${fallback}.`
          : `We couldn't reach the form service. Check your connection and try again, or ${fallback}.`,
      });
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="flex flex-col gap-7"
    >
      <FieldGroup className="grid gap-5 sm:grid-cols-2">
        <Field data-invalid={!!errors.fullName}>
          <FieldLabel htmlFor="fullName">Full name</FieldLabel>
          <Input
            id="fullName"
            autoComplete="name"
            placeholder="Your name"
            aria-invalid={!!errors.fullName}
            {...register("fullName")}
          />
          <FieldError errors={[errors.fullName]} />
        </Field>

        <Field data-invalid={!!errors.email}>
          <FieldLabel htmlFor="email">Email address</FieldLabel>
          <Input
            id="email"
            type="email"
            autoComplete="email"
            placeholder="name@company.com"
            aria-invalid={!!errors.email}
            {...register("email")}
          />
          <FieldError errors={[errors.email]} />
        </Field>

        <Field data-invalid={!!errors.subject} className="sm:col-span-2">
          <FieldLabel htmlFor="subject">Subject</FieldLabel>
          <Input
            id="subject"
            placeholder="For example, access control for a new office"
            aria-invalid={!!errors.subject}
            {...register("subject")}
          />
          <FieldError errors={[errors.subject]} />
        </Field>

        <Field data-invalid={!!errors.message} className="sm:col-span-2">
          <div className="flex items-baseline justify-between gap-4">
            <FieldLabel htmlFor="message">Message</FieldLabel>
            <span
              id="message-count"
              className="text-xs text-muted-foreground tabular-nums"
            >
              {messageLength.toLocaleString()} / {MESSAGE_MAX.toLocaleString()}
            </span>
          </div>
          <Textarea
            id="message"
            rows={6}
            maxLength={MESSAGE_MAX}
            placeholder="Tell us about your site, what you need to protect and when you'd like to start."
            aria-invalid={!!errors.message}
            aria-describedby="message-count"
            className="min-h-40 resize-y"
            {...register("message")}
          />
          <FieldError errors={[errors.message]} />
        </Field>
      </FieldGroup>

      <div className="flex flex-col-reverse gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-muted-foreground">
          We only use your details to reply to this message.
        </p>
        <Button
          type="submit"
          size="lg"
          disabled={isSubmitting}
          className="sm:min-w-40"
        >
          {isSubmitting && <Loader2 className="animate-spin" aria-hidden />}
          {isSubmitting ? "Sending…" : "Send message"}
        </Button>
      </div>
    </form>
  );
}
