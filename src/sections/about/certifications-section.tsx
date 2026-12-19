import Image from "next/image";
import Link from "next/link";

import assets from "@/src/assets/assets";
import { GradientHeading } from "@/src/components/ui/section-heading";
import { cn } from "@/src/lib/utils";

const certifications =
  "NQA ISO 9001 and UKAS, Citation ISO 45001, CSCS IT Partner, Constructionline Gold, Made in Britain, " +
  "SafeContractor, Secured by Design, NSI Gold, Crown Commercial Service Supplier, BSIA, Citation ISO 14001, " +
  "Cyber Essentials, ESPO, ADS member, Builder's Profile, ECITB and Achilles";

interface CertificationsSectionProps {
  /** Show a heading and intro above the logos (used on the home page) */
  withIntro?: boolean;
  className?: string;
}

export default function CertificationsSection({
  withIntro = false,
  className,
}: CertificationsSectionProps) {
  return (
    <section
      aria-labelledby={withIntro ? "certifications-heading" : undefined}
      aria-label={withIntro ? undefined : "Certifications"}
      className={cn("pb-20 lg:pb-30.5", className)}
    >
      {withIntro && (
        <div className="mb-10 px-6 md:px-8 lg:px-12 xl:px-24">
          <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-2 lg:items-end">
            <GradientHeading
              id="certifications-heading"
              className="text-4xl leading-[1.2] tracking-[-1.25px] md:text-5xl"
            >
              Certified and accredited
            </GradientHeading>
            <p className="max-w-xl text-base leading-7 text-muted-foreground lg:justify-self-end">
              The standards and memberships behind the systems we supply.{" "}
              <Link
                href="/about"
                className="font-semibold text-foreground underline-offset-4 hover:underline"
              >
                Read more about us
              </Link>
            </p>
          </div>
        </div>
      )}

      {/* The logo strip is a single wide image; let it scroll sideways on small screens so logos stay legible */}
      <div className="overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        <Image
          src={assets.certificate}
          alt={`Certifications and memberships: ${certifications}`}
          sizes="(min-width: 1440px) 1440px, max(100vw, 56rem)"
          className="mx-auto h-auto w-full max-w-360 min-w-224"
        />
      </div>
    </section>
  );
}
