import Link from "next/link"

/** Company statement on the home page; the full story and core values live on /about. */
export default function AboutSection() {
  return (
    <section id="about" aria-labelledby="about-heading" className="px-6 pt-24 pb-8 md:px-8 lg:px-12 lg:pt-36 lg:pb-10 xl:px-24">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-12">
        <h2 id="about-heading" className="text-orange-500 text-base leading-7 font-semibold lg:col-span-3">
          About Tensor Security Asia Pacific
        </h2>
        <div className="flex flex-col items-start gap-10 lg:col-span-9">
          <p className="bg-linear-to-br from-foreground from-40% to-muted-foreground bg-clip-text text-3xl leading-[1.25] font-semibold tracking-[-0.02em] text-balance text-transparent md:text-4xl lg:text-5xl">
            We source proven security technology from around the world and fit it to the places our clients protect:
            government facilities, offices, warehouses and ports.
          </p>
          <div className="grid w-full gap-6 border-t pt-8 md:grid-cols-2 md:gap-10">
            <p className="text-base leading-7 text-muted-foreground">
              Established in 2017, we work across tactical maritime, biometric security, tactical combat and
              intelligence solutions, and stay with each system after it goes live.
            </p>
            <div className="md:justify-self-end">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 border-b border-orange-500 pb-1 text-base font-semibold transition-colors hover:text-orange-500 focus-visible:text-orange-500 focus-visible:outline-none"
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
