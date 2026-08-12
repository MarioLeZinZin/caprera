import { site, hours } from "@/lib/site";

/**
 * Restaurant / LocalBusiness structured data.
 * Only real, verified fields — no invented geo coordinates, ratings or reviews.
 */
export function RestaurantJsonLd() {
  const openingHoursSpecification = hours
    .filter((b) => b.slots.length > 0)
    .flatMap((b) =>
      b.slots.map(([opens, closes]) => ({
        "@type": "OpeningHoursSpecification",
        dayOfWeek: b.days.map((d) => d),
        opens,
        closes,
      })),
    );

  const data = {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    name: site.name,
    description:
      "Pizzeria artisanale à Saint-Martin-sur-le-Pré : pâte fraîche maison, garnie à la main, cuite au four à pain.",
    servesCuisine: ["Pizza", "Italienne"],
    priceRange: site.priceRange,
    telephone: site.phone.orderTel,
    email: site.email,
    url: "https://www.caprerapizza.fr",
    address: {
      "@type": "PostalAddress",
      streetAddress: site.address.street,
      postalCode: site.address.postalCode,
      addressLocality: site.address.city,
      addressRegion: site.address.region,
      addressCountry: "FR",
    },
    areaServed: [
      { "@type": "City", name: "Saint-Martin-sur-le-Pré" },
      { "@type": "City", name: "Châlons-en-Champagne" },
    ],
    hasMap: site.directionsUrl,
    sameAs: [site.facebook],
    acceptsReservations: false,
    openingHoursSpecification,
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
