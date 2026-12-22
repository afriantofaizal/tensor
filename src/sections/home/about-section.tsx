import Link from "next/link"

/** Company statement on the home page; the full story and core values live on /about. */
export default function AboutSection() {
  return (
    <section id="about" aria-labelledby="about-heading" className="px-6 pt-24 pb-8 md:px-8 lg:px-12 lg:pt-36 lg:pb-10 xl:px-24">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-12">
        <h2 id="about-heading" className="text-brand-text text-base leading-7 font-semibold lg:col-span-3">
          About Tensor Security Asia Pacific
        </h2>
        <div className="flex flex-col items-start gap-10 lg:col-span-9">
          <p className="font-display text-3xl leading-[1.15] font-semibold tracking-[-0.02em] text-balance text-foreground md:text-4xl lg:text-5xl">
            We source proven security technology from around the world and fit it to the places our clients protect:
            government facilities, offices, warehouses and ports.
          </p>
          <div className="grid w-full gap-6 border-t pt-8 md:grid-cols-2 md:gap-10">
            <p className="text-base leading-7 text-muted-foreground">
              Established in 2017, we work across{" "}
              <Link href="/solutions" className="font-medium text-foreground underline underline-offset-4 hover:text-brand-text">
                four solution areas
              </Link>
              : biometric recognition, intelligence and video analytics, surveillance, and EO/IR multi-sensor
              observation. We supply, install and support each system, and stay with it after it goes live.
            </p>
            <div className="md:justify-self-end">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 border-b border-brand pb-1 text-base font-semibold transition-colors hover:text-brand-text focus-visible:text-brand-text"
              >
                More about us
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
