export const contactDetails = {
  // TODO: temporary address and phone. Replace with the Singapore office details (and update mapQuery) when the client provides them.
  address: [
    "Ruko Alicante Blok A No. 29, Paramount Gading Serpong",
    "Jl. Jenderal Gatot Subroto, Kel. Medang",
    "Kec. Pagedangan, Kab. Tangerang, Banten",
  ],
  phone: { label: "+62 21 293 24 729", href: "tel:+622129324729" },
  email: {
    label: "cs@tensorsecurityasiapacific.sg",
    href: "mailto:cs@tensorsecurityasiapacific.sg",
  },
  /** Google Maps search for the office, used for the embed and the directions link */
  mapQuery: "Ruko Alicante Blok A No. 29, Paramount Gading Serpong, Tangerang",
} as const
