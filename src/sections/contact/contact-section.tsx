import Image from "next/image"
import { Mail, MapPin, Phone, type LucideIcon } from "lucide-react"

import { GradientHeading } from "@/src/components/ui/section-heading"
import assets from "@/src/assets/assets"
import { contactDetails } from "@/src/lib/data/contact"

import { ContactForm } from "./contact-form"

function DetailItem({ icon: Icon, title, children }: { icon: LucideIcon; title: string; children: React.ReactNode }) {
  return (
    <li className="flex gap-4">
      <span className="flex size-10 shrink-0 items-center justify-center rounded-full border bg-background text-orange-500">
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
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="flex flex-col gap-10 lg:col-span-5">
            <div className="flex flex-col gap-5">
              <GradientHeading
                as="h1"
                id="contact-heading"
                className="text-4xl leading-[1.15] tracking-[-1.25px] text-balance md:text-5xl lg:text-6xl"
              >
                Talk to our team
              </GradientHeading>
              <p className="max-w-md text-base leading-7 text-muted-foreground md:text-lg">
                Planning a new system, upgrading an old one or need support? Send us a message and an engineer will
                get back to you.
              </p>
            </div>

            <ul className="flex flex-col gap-6 lg:mt-16">
              <DetailItem icon={MapPin} title="Office">
                <address className="not-italic">
                  {contactDetails.address.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </address>
              </DetailItem>
              <DetailItem icon={Phone} title="Phone">
                <a href={contactDetails.phone.href} className="transition-colors hover:text-orange-500">
                  {contactDetails.phone.label}
                </a>
              </DetailItem>
              <DetailItem icon={Mail} title="Email">
                <a href={contactDetails.email.href} className="break-all transition-colors hover:text-orange-500">
                  {contactDetails.email.label}
                </a>
              </DetailItem>
            </ul>
          </div>

          <div className="lg:col-span-6 lg:col-start-7 xl:col-span-5 xl:col-start-8">
            <div className="rounded-2xl border bg-card p-6 shadow-2xl shadow-black/5 md:p-10 dark:shadow-black/40">
              <h2 className="mb-2 text-2xl leading-8 font-semibold tracking-[-0.6px]">Send us a message</h2>
              <p className="mb-8 text-sm leading-6 text-muted-foreground">
                All fields are required. You&apos;ll get a confirmation here once it&apos;s sent.
              </p>
              <ContactForm />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
