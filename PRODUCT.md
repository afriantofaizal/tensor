# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary: government and public-institution procurement teams (defence, police, airports, regional government and similar agencies). They are comparing security vendors before or during a tender, and need to judge quickly whether Tensor covers their requirements and is credible enough to shortlist.

Secondary audiences (facility managers, system integrators, security consultants) are not confirmed and should not drive decisions.

## Product Purpose

Marketing and product-catalogue site for Tensor Security Asia Pacific, a security systems vendor. It presents four solution areas and 13 products, establishes credibility, and turns qualified visitors into contact enquiries (contact form at `/contact`, delivered via Formspree).

Success: a procurement visitor can see the full solution scope, find the product that matches a requirement, trust the vendor, and get in touch.

## Positioning

End-to-end coverage from one vendor: biometric recognition, intelligence/video analytics, surveillance and EO/IR multi-sensor observation, from supply through installation and support. Visitors should not need a second vendor to complete a security programme.

## Operating Context

- Visitors evaluate against tender specifications and shortlist criteria; they look for scope, certifications and product capability.
- Contact happens through the site form, phone or email (cs@tensorsecurityasiapacific.sg).
- The phone number (+62 21 293 24 729) and the Tangerang, Indonesia address in `src/lib/data/contact.ts` are temporary placeholders. The real office is in Singapore; its address and phone number are still to come. Do not feature the current address or phone as company facts (e.g. in an About facts row or as the reason for "Asia Pacific").

## Capabilities and Constraints

- Solution areas (in `src/lib/data/solutions.ts`): Biometric, Intelligence, Surveillance, EO/IR.
- 13 product pages at `/products/[slug]`, driven by `src/lib/data/product-details.ts`.
- Pages: Home, About, Contact, product detail.
- Stack: Next.js 16 App Router, Tailwind v4, shadcn/ui, framer-motion, next-themes (light and dark modes are both required).
- Site copy is in English; the company name is always "Tensor Security Asia Pacific".
- Open, needs client confirmation: process steps, FAQ answers, 24/7 support hours, copy for product 6 (CCTV Monitoring) and product 13, product 2 feature wording. These are marked with `TODO` in code.

## Brand Commitments

- Name: Tensor Security Asia Pacific.
- Imagery on the Home page: avoid photos where a face reads as a company owner or employee (corporate portraits, team or staff shots). Faces shown as part of the technology in use, such as the biometric scan in `product_10.webp`, are allowed. Product pages may use face photos, as in the Figma file.
- Figma source of truth for page structure: Tensor Asia Pacific Figma file.

## Evidence on Hand

- Certifications (confirmed valid, may be shown as-is): NQA ISO 9001 and UKAS, Citation ISO 45001, CSCS IT Partner, Constructionline Gold, Made in Britain, SafeContractor, Secured by Design, NSI Gold, Crown Commercial Service Supplier, BSIA, Citation ISO 14001, Cyber Essentials, ESPO, ADS member, Builder's Profile, ECITB, Achilles.
- Company facts (confirmed by the user): established in 2017; 24/7 support after installation; office in Singapore (address to come).
- Product imagery: `src/assets` (product_1 to product_13, contact, about video).
- No client logos, testimonials, case studies or performance statistics exist in the repo. Do not invent them.

## Product Principles

1. Scope first: a procurement visitor should grasp the full end-to-end coverage within seconds.
2. Credibility through verifiable facts: lead with certifications and concrete capabilities, never invented claims or numbers.
3. Requirement to product in few steps: every solution area leads directly to its products and a way to make contact.
4. Institutional seriousness: the tone suits public-sector buyers; plain, specific and confident.
