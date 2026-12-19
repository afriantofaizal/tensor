import Image from "next/image"
import Link from "next/link"

import assets from "@/src/assets/assets"
import grid from "@/src/assets/decor/grid.svg"
import { ThemeToggle } from "@/src/components/ui/theme-toggle"
import { products } from "@/src/lib/data/products"

export function Footer() {
  return (
    <footer className="relative">
      {/*
        Glowing grid sits behind the footer and rises ~335px above it, as in the design.
        No stacking context here on purpose: -z-10 places it under the page content and the
        footer panel below, but above the body background.
      */}
      <Image
        src={grid}
        alt=""
        aria-hidden
        className="pointer-events-none absolute -top-83.75 left-1/2 -z-10 h-167.5 w-500 max-w-none -translate-x-1/2"
      />

      <div className="bg-primary-foreground px-6 pt-12 pb-6 md:px-8 lg:px-12 xl:px-20">
        <div className="mx-auto flex max-w-7xl flex-col gap-6">
          <div className="flex flex-col gap-10 lg:flex-row lg:gap-4">
            {/* Company information */}
            <div className="flex flex-col gap-8 lg:w-137.75 lg:shrink-0">
              <Link href="/" aria-label="Tensor Security Asia Pacific home" className="w-fit">
                <Image src={assets.logo_tensor} alt="Tensor Security Asia Pacific" height={24} />
              </Link>
              <p className="max-w-96 text-sm leading-6">
                Established in 2017, Tensor Security Asia Pacific sources proven security technology from around the
                world and tailors it to each client&apos;s site, then supports it after installation.
              </p>
            </div>

            {/* Products navigation */}
            <nav aria-labelledby="footer-products" className="flex min-w-0 flex-1 flex-col gap-3 lg:py-4">
              <h2 id="footer-products" className="text-base leading-6 font-medium">
                Products
              </h2>
              <div className="grid gap-8 sm:grid-cols-2 sm:gap-10">
                {products.map(({ group, items }) => (
                  <div key={group} className="flex flex-col gap-3">
                    <h3 className="bg-linear-to-b from-orange-400 to-orange-600 bg-clip-text text-xs leading-5 font-semibold text-transparent">
                      {group}
                    </h3>
                    <ul className="flex flex-col gap-2">
                      {items.map(({ title, href }) => (
                        <li key={href}>
                          <Link
                            href={href}
                            className="block py-1 text-sm leading-5 text-muted-foreground transition-colors duration-150 hover:text-orange-500 focus-visible:text-orange-500 focus-visible:outline-none"
                          >
                            {title}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </nav>
          </div>

          <div className="flex items-center justify-between gap-4 border-t pt-6">
            <p className="text-sm leading-6 text-muted-foreground">
              © {new Date().getFullYear()} Tensor Security Asia Pacific. All rights reserved
            </p>
            <ThemeToggle start="bottom-right" />
          </div>
        </div>
      </div>
    </footer>
  )
}
