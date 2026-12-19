import Link from "next/link"

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/src/components/ui/accordion"
import { GradientHeading } from "@/src/components/ui/section-heading"

// TODO: confirm answers (especially installation, maintenance and lead times) with the client before launch
const faqs = [
  {
    question: "What does Tensor Security Asia Pacific supply?",
    answer:
      "Biometric, surveillance, intelligence and EO/IR systems from proven makers around the world, together with the design, installation and support needed to run them.",
  },
  {
    question: "Do you work with government agencies?",
    answer:
      "Yes. We supply systems for both government and enterprise sites, including biometric recognition, forensic image analysis, number plate recognition and EO/IR observation.",
  },
  {
    question: "Can a system be adapted to our site?",
    answer:
      "Every project starts with your requirements and a survey of the site. We then configure the system around your entrances, coverage needs and existing equipment.",
  },
  {
    question: "Do you install and maintain the systems you supply?",
    answer:
      "Yes. Our engineers install and test each system on site, train your team to use it, and stay available for maintenance after go-live.",
  },
  {
    question: "How do we start a project?",
    answer:
      "Contact us with a short description of your site and what you need to protect. We will arrange a consultation and suggest the next steps.",
  },
]

export default function FaqSection() {
  return (
    <section aria-labelledby="faq-heading" className="px-6 py-20 md:px-8 lg:px-12 lg:py-30 xl:px-24">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-12">
        <div className="flex flex-col gap-5 lg:col-span-4">
          <GradientHeading id="faq-heading" className="text-4xl leading-[1.2] tracking-[-1.25px] md:text-5xl">
            Common questions
          </GradientHeading>
          <p className="text-base leading-7 text-muted-foreground">
            Can&apos;t find what you need?{" "}
            <Link href="/contact" className="font-semibold text-foreground underline-offset-4 hover:underline">
              Contact us
            </Link>{" "}
            and we&apos;ll answer directly.
          </p>
        </div>

        <Accordion type="single" collapsible defaultValue="item-0" className="lg:col-span-8">
          {faqs.map(({ question, answer }, index) => (
            <AccordionItem key={question} value={`item-${index}`}>
              <AccordionTrigger className="cursor-pointer py-6 text-lg font-semibold hover:no-underline hover:text-orange-500 data-[state=open]:text-orange-500">
                {question}
              </AccordionTrigger>
              <AccordionContent>
                <p className="max-w-2xl pb-6 text-base leading-7 text-muted-foreground">{answer}</p>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  )
}
