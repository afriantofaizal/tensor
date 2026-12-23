"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { CircleAlert, CircleCheck, Copy, Loader2, Mail } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useForm, useWatch, type SubmitHandler } from "react-hook-form";

import { Button } from "@/src/components/ui/button";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from "@/src/components/ui/field";
import { Input } from "@/src/components/ui/input";
import { Textarea } from "@/src/components/ui/textarea";
import { contactDetails } from "@/src/lib/data/contact";

import { contactSchema, contactTopics, topicLabel, type ContactValues } from "./contact-schema";

// Free Formspree form: create one at formspree.io and put its ID (the part after /f/) in .env.local
const FORMSPREE_ID = process.env.NEXT_PUBLIC_FORMSPREE_FORM_ID;

const MESSAGE_MAX = 2000;

type SendFailure = { title: string; description: string };

type Status =
  | { kind: "editing"; failure?: SendFailure }
  | { kind: "sent"; firstName: string; email: string; topic: string; subject: string };

/** "Website enquiry (Support for an installed system): Camera offline at gate 3" */
const emailSubject = (values: ContactValues) => `Website enquiry (${topicLabel(values.topic)}): ${values.subject}`;

/** A mailto link carrying the visitor's own message, so the email fallback doesn't mean retyping it */
function mailtoFor(values: ContactValues) {
  const params = new URLSearchParams({
    subject: emailSubject(values),
    body: [values.message, "", values.fullName, values.organization, values.email].filter((line, i) => i < 2 || line).join("\n"),
  });
  // URLSearchParams encodes spaces as "+", which mail apps show literally
  return `${contactDetails.email.href}?${params.toString().replace(/\+/g, "%20")}`;
}

/** Card content for the contact page: the form, then an inline confirmation in the same place */
export function ContactForm({ productTitles = {} }: { productTitles?: Record<string, string> }) {
  const [status, setStatus] = useState<Status>({ kind: "editing" });
  const [copied, setCopied] = useState(false);
  const sentHeadingRef = useRef<HTMLHeadingElement>(null);
  const formHeadingRef = useRef<HTMLHeadingElement>(null);
  const returningRef = useRef(false);

  const {
    register,
    handleSubmit,
    reset,
    control,
    getValues,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<ContactValues>({
    resolver: zodResolver(contactSchema),
    // No topic is preselected, so the choice reflects what the visitor actually needs
    defaultValues: { fullName: "", organization: "", email: "", subject: "", message: "" },
    // Fields stay neutral until the first send, then update as the visitor corrects them
    mode: "onSubmit",
    reValidateMode: "onChange",
  });

  // useWatch (not watch) keeps the component compatible with the React Compiler
  const messageLength = useWatch({ control, name: "message" })?.length ?? 0;
  const topic = useWatch({ control, name: "topic" });

  // Arriving from a product page (/contact?product=slug): name the product so nobody has to retype it.
  // Read after hydration, so the page itself stays static.
  useEffect(() => {
    const slug = new URLSearchParams(window.location.search).get("product");
    const title = slug ? productTitles[slug] : undefined;
    if (!title) return;
    setValue("topic", "project");
    setValue("subject", `Enquiry about ${title}`);
  }, [productTitles, setValue]);

  // Move focus with the view, so keyboard and screen reader users land on what changed
  useEffect(() => {
    if (status.kind === "sent") sentHeadingRef.current?.focus();
    else if (returningRef.current) {
      returningRef.current = false;
      formHeadingRef.current?.focus();
    }
  }, [status.kind]);

  const fail = (failure: SendFailure) => setStatus({ kind: "editing", failure });

  const onSubmit: SubmitHandler<ContactValues> = async (values, event) => {
    setStatus({ kind: "editing" });
    setCopied(false);
    const sent = () =>
      setStatus({
        kind: "sent",
        firstName: values.fullName.trim().split(/\s+/)[0],
        email: values.email,
        topic: topicLabel(values.topic),
        subject: values.subject,
      });

    // Bots fill every field, people never see this one: act as if it worked and send nothing
    const form = event?.target as HTMLFormElement | undefined;
    const trap = form?.elements.namedItem("_gotcha") as HTMLInputElement | null | undefined;
    if (trap?.value) return sent();

    if (!FORMSPREE_ID) {
      return fail({
        title: "The contact form isn't connected yet",
        description: "Your message hasn't been sent. Email it to us instead: the link below opens your mail app with your message filled in.",
      });
    }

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
          topic: topicLabel(values.topic),
          _subject: emailSubject(values),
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
        return fail({
          title: "Message not sent",
          description:
            response.status === 429
              ? "Too many messages from this connection. Wait a few minutes and send again, or email us instead."
              : response.status >= 400 && response.status < 500 && serverMessage
                ? `${serverMessage}. Correct it and send again.`
                : `Our form service didn't respond properly (error ${response.status}). Send again shortly, or email us instead.`,
        });
      }

      sent();
      reset();
    } catch (error) {
      console.error(error);
      const timedOut = error instanceof DOMException && error.name === "TimeoutError";
      fail({
        title: "Message not sent",
        description: timedOut
          ? "The request took too long. Check your connection and send again, or email us instead."
          : "We couldn't reach the form service. Check your connection and send again, or email us instead.",
      });
    }
  };

  const copyAddress = async () => {
    try {
      await navigator.clipboard.writeText(contactDetails.email.label);
      setCopied(true);
    } catch {
      // Clipboard can be blocked; the address is still on screen to select by hand
    }
  };

  if (status.kind === "sent") {
    return (
      <div role="status" className="flex flex-col items-start gap-6 py-4">
        <span className="flex size-12 items-center justify-center rounded-full border bg-background text-brand-text">
          <CircleCheck className="size-6" aria-hidden />
        </span>
        <div className="flex flex-col gap-3">
          <h2
            ref={sentHeadingRef}
            tabIndex={-1}
            className="text-2xl leading-8 font-semibold tracking-[-0.6px] outline-none"
          >
            Message sent
          </h2>
          <p className="text-base leading-7 text-muted-foreground">
            Thanks, {status.firstName}. We&apos;ll reply to{" "}
            <span className="font-medium break-all text-foreground">{status.email}</span>.
          </p>
        </div>
        <dl className="grid w-full gap-3 rounded-lg border bg-muted/40 px-4 py-3 text-sm">
          <div>
            <dt className="text-muted-foreground">About</dt>
            <dd className="mt-1 font-medium">{status.topic}</dd>
          </div>
          <div>
            <dt className="text-muted-foreground">Subject</dt>
            <dd className="mt-1 font-medium break-words">{status.subject}</dd>
          </div>
        </dl>
        <Button
          type="button"
          variant="outline"
          size="lg"
          onClick={() => {
            returningRef.current = true;
            setStatus({ kind: "editing" });
          }}
        >
          Send another message
        </Button>
      </div>
    );
  }

  const failure = status.failure;

  return (
    <>
      <h2
        ref={formHeadingRef}
        id="contact-form-heading"
        tabIndex={-1}
        className="mb-2 text-2xl leading-8 font-semibold tracking-[-0.6px] outline-none"
      >
        Send us a message
      </h2>
      <p className="mb-8 text-sm leading-6 text-muted-foreground">
        Everything except organization is required. You&apos;ll get a confirmation here once it&apos;s sent.
      </p>

      <form
        onSubmit={handleSubmit(onSubmit)}
        noValidate
        aria-labelledby="contact-form-heading"
        className="flex flex-col gap-7"
      >
        <FieldSet
          data-invalid={!!errors.topic}
          aria-describedby={errors.topic ? "topic-error" : topic === "support" ? "topic-support-note" : undefined}
          className="gap-0"
        >
          <FieldLegend variant="label" className={errors.topic ? "text-destructive" : undefined}>
            What&apos;s this about?
          </FieldLegend>
          <div className="flex flex-wrap gap-2">
            {contactTopics.map((option) => (
              <label
                key={option.value}
                className="inline-flex min-h-11 cursor-pointer items-center rounded-full border border-field px-4 sm:min-h-10 text-sm transition-colors hover:bg-accent has-checked:border-foreground has-checked:bg-foreground has-checked:text-background has-focus-visible:outline-2 has-focus-visible:outline-offset-3 has-focus-visible:outline-ring"
              >
                <input
                  type="radio"
                  value={option.value}
                  className="sr-only"
                  {...register("topic")}
                />
                {option.label}
              </label>
            ))}
          </div>
          {topic === "support" && (
            <p id="topic-support-note" className="mt-3 text-sm leading-6 text-muted-foreground">
              Support for systems we&apos;ve installed runs 24/7. Name the site and the system so our engineers can find
              it quickly.
            </p>
          )}
          <FieldError id="topic-error" className="mt-2" errors={[errors.topic]} />
        </FieldSet>

        <FieldGroup className="grid gap-5 sm:grid-cols-2">
          <Field data-invalid={!!errors.fullName}>
            <FieldLabel htmlFor="fullName">Full name</FieldLabel>
            <Input
              id="fullName"
              autoComplete="name"
              placeholder="Your name"
              aria-required
              aria-invalid={!!errors.fullName}
              aria-describedby={errors.fullName ? "fullName-error" : undefined}
              {...register("fullName")}
            />
            <FieldError id="fullName-error" errors={[errors.fullName]} />
          </Field>

          <Field data-invalid={!!errors.email}>
            <FieldLabel htmlFor="email">Email address</FieldLabel>
            <Input
              id="email"
              type="email"
              autoComplete="email"
              placeholder="name@company.com"
              aria-required
              aria-invalid={!!errors.email}
              aria-describedby={errors.email ? "email-error" : undefined}
              {...register("email")}
            />
            <FieldError id="email-error" errors={[errors.email]} />
          </Field>

          <Field data-invalid={!!errors.organization} className="sm:col-span-2">
            <FieldLabel htmlFor="organization">
              Organization <span className="font-normal text-muted-foreground">(optional)</span>
            </FieldLabel>
            <Input
              id="organization"
              autoComplete="organization"
              placeholder="Agency or company"
              aria-invalid={!!errors.organization}
              aria-describedby={errors.organization ? "organization-error" : undefined}
              {...register("organization")}
            />
            <FieldError id="organization-error" errors={[errors.organization]} />
          </Field>

          <Field data-invalid={!!errors.subject} className="sm:col-span-2">
            <FieldLabel htmlFor="subject">Subject</FieldLabel>
            <Input
              id="subject"
              placeholder="Perimeter observation for a port"
              aria-required
              aria-invalid={!!errors.subject}
              aria-describedby={errors.subject ? "subject-error" : undefined}
              {...register("subject")}
            />
            <FieldError id="subject-error" errors={[errors.subject]} />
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
              placeholder="Your site, what needs protecting, quantities and timeline. Add the tender reference and closing date if there is one."
              aria-required
              aria-invalid={!!errors.message}
              aria-describedby={errors.message ? "message-error message-count" : "message-count"}
              className="min-h-40 resize-y"
              {...register("message")}
            />
            <FieldError id="message-error" errors={[errors.message]} />
          </Field>
        </FieldGroup>

        {/* Spam trap: hidden from people and assistive tech, left empty by everyone but bots */}
        <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
          <label htmlFor="company-website">Leave this field empty</label>
          <input id="company-website" name="_gotcha" type="text" tabIndex={-1} autoComplete="off" />
        </div>

        {failure && (
          <div role="alert" className="flex gap-3 rounded-lg border border-destructive/30 bg-destructive/5 p-4">
            <CircleAlert className="mt-0.5 size-5 shrink-0 text-destructive" aria-hidden />
            <div className="flex min-w-0 flex-col gap-3">
              <div className="flex flex-col gap-1">
                <p className="text-sm font-semibold">{failure.title}</p>
                <p className="text-sm leading-6 text-muted-foreground">{failure.description}</p>
              </div>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                <a
                  href={mailtoFor(getValues())}
                  className="inline-flex min-h-11 items-center gap-2 text-sm font-medium underline decoration-brand underline-offset-4"
                >
                  <Mail className="size-4" aria-hidden />
                  Email {contactDetails.email.label}
                </a>
                <button
                  type="button"
                  onClick={copyAddress}
                  className="inline-flex min-h-11 cursor-pointer items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  <Copy className="size-4" aria-hidden />
                  <span aria-live="polite">{copied ? "Address copied" : "Copy address"}</span>
                </button>
              </div>
            </div>
          </div>
        )}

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
    </>
  );
}
