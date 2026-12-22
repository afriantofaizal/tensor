import { SectionHeading } from "@/src/components/ui/section-heading"

const commitments = [
  { title: "Built around your site", description: "Every system starts from your site and your requirements." },
  { title: "Open communication", description: "Clear, honest updates from the first enquiry to long after handover." },
  {
    title: "Certified management",
    description: "Quality, health and safety, and environmental management certified to ISO 9001, ISO 45001 and ISO 14001.",
  },
  { title: "Support around the clock", description: "Help is available 24/7 after installation." },
]

export default function CoreValuesSection() {
  return (
    <section
      aria-labelledby="how-we-work-heading"
      className="px-6 py-20 md:px-8 lg:px-12 lg:py-30 xl:px-24"
    >
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-12">
        <div className="flex flex-col gap-5 lg:col-span-5">
          <SectionHeading id="how-we-work-heading" className="text-4xl leading-[1.1] md:text-5xl">
            How we work
          </SectionHeading>
          <p className="max-w-md text-base leading-7 text-muted-foreground">
            What every client can expect from us, before and after installation.
          </p>
        </div>

        <dl className="grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:col-span-7">
          {commitments.map(({ title, description }) => (
            <div key={title} className="flex flex-col gap-2 border-t pt-6">
              <dt className="text-xl font-medium text-foreground">{title}</dt>
              <dd className="text-base leading-7 text-muted-foreground">{description}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
