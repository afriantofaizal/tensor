import Image from "next/image"
import Link from "next/link"

import assets from "@/src/assets/assets"
import { Button } from "@/src/components/ui/button"

export default function AboutCtaSection() {
  return (
    <section className="px-6 pt-16 pb-20 md:px-8 lg:px-12 lg:pt-25 lg:pb-35.5 xl:px-24">
      <div className="relative isolate mx-auto flex max-w-266 flex-col items-start gap-8 overflow-hidden rounded-2xl border px-6 py-10 md:px-12 md:py-14">
        <Image
          src={assets.about}
          alt=""
          fill
          sizes="(min-width: 1112px) 1064px, 100vw"
          className="-z-20 object-cover"
        />
        {/* Darken the left side so the copy stays readable over the photo */}
        <div aria-hidden className="absolute inset-0 -z-10 bg-background/75 md:bg-transparent md:bg-linear-to-l md:from-background/0 md:to-background" />

        <div className="flex flex-col gap-5">
          <h2 className="max-w-xl bg-linear-to-b from-foreground to-muted-foreground bg-clip-text text-4xl leading-[1.2] font-semibold tracking-[-1.25px] text-transparent md:text-5xl">
            Let&apos;s plan the right security setup for your site
          </h2>
          <p className="max-w-md text-base leading-7 text-muted-foreground">
            Our engineers will recommend the right mix of biometric, surveillance and intelligence systems, then help
            you deploy and maintain it.
          </p>
        </div>

        <Button asChild size="lg">
          <Link href="/contact">Contact us</Link>
        </Button>
      </div>
    </section>
  )
}
