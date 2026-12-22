import { contactDetails } from "@/src/lib/data/contact"

const query = encodeURIComponent(contactDetails.mapQuery)

export default function ContactMapSection() {
  return (
    <section aria-labelledby="map-heading" className="px-6 pb-64 md:px-8 lg:px-12 lg:pb-96 xl:px-24">
      <div className="mx-auto max-w-7xl">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <h2 id="map-heading" className="text-2xl leading-8 font-semibold tracking-[-0.6px]">
            Visit our office
          </h2>
          <a
            href={`https://www.google.com/maps/dir/?api=1&destination=${query}`}
            target="_blank"
            rel="noopener noreferrer"
            className="relative after:absolute after:-inset-x-2 after:-inset-y-3 after:content-[''] border-b border-brand pb-1 text-sm font-semibold transition-colors hover:text-brand-text"
          >
            Get directions
          </a>
        </div>
        <div className="overflow-hidden rounded-2xl border bg-muted">
          {/* Dark mode inverts the map's light tiles so it doesn't glare on the dark page */}
          <iframe
            title="Map of the Tensor Security Asia Pacific office at Chiat Hong Building, Singapore"
            src={`https://www.google.com/maps?q=${query}&output=embed`}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="block h-80 w-full md:h-112 dark:[filter:invert(0.9)_hue-rotate(180deg)_saturate(0.6)]"
          />
        </div>
      </div>
    </section>
  )
}
