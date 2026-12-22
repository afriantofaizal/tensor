import type { Metadata } from "next"
import Link from "next/link"

import { Button } from "@/src/components/ui/button"
import { Footer } from "@/src/components/ui/footer"
import { Navbar } from "@/src/components/ui/navbar"
import { SectionHeading } from "@/src/components/ui/section-heading"
import { solutions } from "@/src/lib/data/solutions"

export const metadata: Metadata = {
  title: "Page not found | Tensor Security Asia Pacific",
}

/** Shown for unknown routes, including old product URLs and mistyped product slugs. */
export default function NotFound() {
  return (
    <div className="overflow-x-clip">
      <Navbar />
      <main id="main" tabIndex={-1} className="outline-none">
        <section
          aria-labelledby="not-found-heading"
          className="px-6 pt-36 pb-32 md:px-8 lg:px-12 lg:pt-44 lg:pb-48 xl:px-24"
        >
          <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-12 lg:gap-10">
            <div className="flex flex-col items-start gap-6 lg:col-span-7">
              <SectionHeading as="h1" id="not-found-heading" className="text-4xl leading-[1.05] md:text-6xl">
                This page isn&apos;t here
              </SectionHeading>
              <p className="max-w-xl text-base leading-7 text-muted-foreground md:text-lg">
                The link may be out of date, or the address was typed incorrectly. Product pages now live under
                /products. Pick a solution below, or tell us what you were looking for.
              </p>
              <div className="flex flex-wrap gap-3">
                <Button asChild size="lg">
                  <Link href="/">Go to the home page</Link>
                </Button>
                <Button asChild size="lg" variant="outline">
                  <Link href="/contact">Contact us</Link>
                </Button>
              </div>
            </div>

            <nav aria-label="Products by solution" className="flex flex-col gap-8 lg:col-span-5 lg:pt-3">
              {solutions.map((solution) => (
                <div key={solution.id} className="flex flex-col gap-2">
                  <h2 className="text-sm font-semibold text-brand-text">{solution.name}</h2>
                  <ul className="flex flex-col">
                    {solution.products.map((product) => (
                      <li key={product.href} className="border-t">
                        <Link
                          href={product.href}
                          className="flex min-h-11 items-center py-2 text-base transition-colors hover:text-brand-text focus-visible:text-brand-text"
                        >
                          {product.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </nav>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
