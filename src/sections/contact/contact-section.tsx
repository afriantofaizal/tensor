import Image from "next/image"
import Link from "next/link"
import { Mail, MapPin, type LucideIcon } from "lucide-react"

import { SectionHeading } from "@/src/components/ui/section-heading"
import assets from "@/src/assets/assets"
import { contactDetails } from "@/src/lib/data/contact"
import { productDetails } from "@/src/lib/data/product-details"
import { certificationCount } from "@/src/sections/about/certifications-section"

import { ContactForm } from "./contact-form"

/** Confirmed company facts only (PRODUCT.md): no figures beyond these */
/** Only slug and title reach the client, for prefilling an enquiry that came from a product page */
const productTitles = Object.fromEntries(productDetails.map(({ slug, title }) => [slug, title]))

const credentials = [
  { term: "Established", value: "2017" },
  { term: "Support after installation", value: "24/7" },
  { term: "Certifications and memberships", value: String(certificationCount) },
]

function DetailItem({ icon: Icon, title, children }: { icon: LucideIcon; title: string; children: React.ReactNode }) {
  return (
    <li className="flex gap-4">
      <span className="flex size-10 shrink-0 items-center justify-center rounded-full border bg-background text-brand-text">
        <Icon className="size-4.5" aria-hidden />
      </span>
      <div className="flex flex-col gap-1 pt-2">
        <h3 className="text-base font-semibold">{title}</h3>
        <div className="text-sm leading-6 text-muted-foreground">{children}</div>
      </div>
    </li>
  )
}

export default function ContactSection() {
  return (
    <section aria-labelledby="contact-heading" className="relative isolate">
      {/* Banner: the photo sits behind the heading and fades into the page in both themes */}
      <div aria-hidden className="absolute inset-x-0 top-0 -z-10 h-120 overflow-hidden lg:h-136">
        <Image src={assets.contact} alt="" fill priority sizes="100vw" placeholder="blur" className="object-cover" />
        {/* A light blur softens the photo's detail so the copy and the navbar items stay readable */}
        <div className="absolute inset-0 bg-linear-to-r from-background via-background/90 via-40% to-background/50 backdrop-blur-xs" />
        {/* Navbar strip: extra wash at the top so the nav items read clearly over the photo */}
        <div className="absolute inset-x-0 top-0 h-32 bg-linear-to-b from-background/90 via-background/60 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-48 bg-linear-to-t from-background to-transparent" />
      </div>

      <div className="px-6 pt-36 pb-20 md:px-8 lg:px-12 lg:pt-44 lg:pb-30 xl:px-24">
        {/* Three grid items: intro and details, the form, then credentials. On desktop the form spans both rows
            beside the other two; on mobile the credentials follow the form so the form stays close to the top. */}
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-12 lg:grid-rows-[auto_1fr] lg:gap-x-10 lg:gap-y-16">
          <div className="flex flex-col gap-10 lg:col-span-5">
            <div className="flex flex-col gap-5">
              <SectionHeading
                as="h1"
                id="contact-heading"
                className="text-4xl leading-[1.1] md:text-5xl lg:text-6xl"
              >
                Tell us about your site
              </SectionHeading>
              <p className="max-w-md text-base leading-7 text-muted-foreground md:text-lg">
                Planning a new system, upgrading an old one or need support? Send us a message and an engineer will
                get back to you.
              </p>
            </div>

            <h2 className="sr-only">Contact details</h2>
            <ul className="flex flex-col gap-6 lg:mt-6">
              <DetailItem icon={MapPin} title="Office">
                <address className="not-italic">
                  {contactDetails.address.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </address>
              </DetailItem>
              <DetailItem icon={Mail} title="Email">
                <a href={contactDetails.email.href} className="relative after:absolute after:-inset-x-2 after:-inset-y-3 after:content-[''] break-all text-foreground underline decoration-brand underline-offset-4 transition-colors hover:text-brand-text">
                  {contactDetails.email.label}
                </a>
              </DetailItem>
            </ul>
          </div>

          <div className="lg:col-span-6 lg:col-start-7 lg:row-span-2 lg:row-start-1 xl:col-span-5 xl:col-start-8">
            <div className="rounded-2xl border bg-card p-6 shadow-2xl shadow-black/5 md:p-10 dark:shadow-black/40">
              <ContactForm productTitles={productTitles} />
            </div>
          </div>

          <section aria-labelledby="credentials-heading" className="flex flex-col gap-6 border-t pt-8 lg:col-span-5 lg:self-end">
            <h2 id="credentials-heading" className="text-base font-semibold">
              Who you&apos;ll be working with
            </h2>
            <dl className="grid grid-cols-3 gap-6">
              {credentials.map(({ term, value }) => (
                <div key={term} className="flex flex-col-reverse justify-end gap-1">
                  <dt className="text-sm leading-5 text-muted-foreground">{term}</dt>
                  <dd className="text-xl font-medium text-foreground tabular-nums">{value}</dd>
                </div>
              ))}
            </dl>
            <p className="max-w-md text-sm leading-6 text-muted-foreground">
              Certified to ISO 9001, ISO 45001 and ISO 14001, with Cyber Essentials, NSI Gold and Crown Commercial Service
              supplier status.{" "}
              <Link
                href="/about#certifications"
                className="relative font-medium after:absolute after:-inset-x-2 after:-inset-y-3 after:content-[''] text-foreground underline underline-offset-4 transition-colors hover:text-brand-text"
              >
                See all certifications
              </Link>
            </p>
          </section>
        </div>
      </div>
    </section>
  )
}
