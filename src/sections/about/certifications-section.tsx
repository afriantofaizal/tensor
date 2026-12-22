import Image from "next/image";
import Link from "next/link";

import assets from "@/src/assets/assets";
import { SectionHeading } from "@/src/components/ui/section-heading";
import { cn } from "@/src/lib/utils";

/** The 17 certifications and memberships shown in the logo strip, grouped the way a tender checklist reads them */
export const certificationGroups = [
  {
    name: "Management systems",
    items: [
      "ISO 9001 quality management (NQA, UKAS accredited)",
      "ISO 45001 occupational health and safety (Citation)",
      "ISO 14001 environmental management (Citation)",
    ],
  },
  {
    name: "Security industry",
    items: ["NSI Gold", "BSIA", "Secured by Design", "Cyber Essentials"],
  },
  {
    name: "Supplier frameworks",
    items: [
      "Crown Commercial Service Supplier",
      "ESPO",
      "Constructionline Gold",
      "Achilles",
      "SafeContractor",
      "Builder's Profile",
      "CSCS IT Partner",
    ],
  },
  {
    name: "Memberships",
    items: ["ADS member", "ECITB", "Made in Britain"],
  },
];

export const certificationCount = certificationGroups.reduce((sum, group) => sum + group.items.length, 0);

const logoAlt = `Certification and membership logos: ${certificationGroups
  .flatMap((group) => group.items)
  .join(", ")}`;

/** The logo strip sits on a white plate so dark marks stay legible in dark mode. On small screens it scrolls sideways;
    the right-edge fade signals there is more, and the region is focusable for keyboard scrolling. */
function CertificationLogos({ className }: { className?: string }) {
  return (
    <div
      role="region"
      aria-label="Certification logos"
      tabIndex={0}
      className={cn(
        "overflow-x-auto rounded-2xl border bg-white [scrollbar-width:none] max-lg:mask-r-from-80% dark:border-transparent [&::-webkit-scrollbar]:hidden",
        className,
      )}
    >
      <Image
        src={assets.certificate}
        alt={logoAlt}
        sizes="(min-width: 1280px) 1280px, max(100vw, 56rem)"
        className="h-auto w-full min-w-224 px-4 py-6 lg:px-6"
      />
    </div>
  );
}

interface CertificationsSectionProps {
  /**
   * intro: heading, one line and the logo strip (home page).
   * detailed: heading, a searchable grouped list of every certification, then the logos (About page).
   */
  variant?: "intro" | "detailed";
  className?: string;
}

export default function CertificationsSection({ variant = "intro", className }: CertificationsSectionProps) {
  const headingId = `certifications-heading-${variant}`;

  return (
    <section
      id={variant === "detailed" ? "certifications" : undefined}
      aria-labelledby={headingId}
      className={cn("scroll-mt-24 px-6 md:px-8 lg:px-12 xl:px-24", className)}
    >
      <div className="mx-auto flex max-w-7xl flex-col gap-10 lg:gap-14">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-10">
          <SectionHeading id={headingId} className="text-4xl leading-[1.1] md:text-5xl lg:col-span-7">
            Certified and accredited
          </SectionHeading>
          {variant === "intro" ? (
            <p className="max-w-xl text-base leading-7 text-muted-foreground lg:col-span-5">
              The standards and memberships behind the systems we supply.{" "}
              <Link href="/about" className="font-medium text-foreground underline underline-offset-4 hover:text-brand-text">
                Read more about us
              </Link>
            </p>
          ) : (
            <p className="max-w-xl text-base leading-7 text-muted-foreground lg:col-span-5">
              {certificationCount} certifications and memberships covering quality, safety, security and
              public-sector supply frameworks.
            </p>
          )}
        </div>

        {variant === "detailed" && (
          <dl className="grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
            {certificationGroups.map((group) => (
              <div key={group.name} className="flex flex-col gap-3 border-t pt-5">
                <dt className="text-sm font-medium text-foreground">{group.name}</dt>
                <dd>
                  <ul className="flex flex-col gap-2 text-sm leading-6 text-muted-foreground">
                    {group.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </dd>
              </div>
            ))}
          </dl>
        )}

        <CertificationLogos />
      </div>
    </section>
  );
}
