"use client";

import { useState } from "react";
import Loader from "@/components/Loader";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import CollectionsGrid from "@/components/CollectionsGrid";
import ProductRail from "@/components/ProductRail";
import Testimonials from "@/components/Testimonials";
import InstagramGallery from "@/components/InstagramGallery";
import AboutBrand from "@/components/AboutBrand";
import Newsletter from "@/components/Newsletter";
import Footer from "@/components/Footer";
import { products } from "@/lib/data";

export default function HomePage() {
  const [loading, setLoading] = useState(true);

  const rings = products.filter((p) => p.collection === "Diamond Rings" || p.collection === "Wedding Collection");
  const rest = products.filter((p) => !rings.includes(p));

  return (
    <>
      {loading && <Loader onDone={() => setLoading(false)} />}

      <div style={{ visibility: loading ? "hidden" : "visible" }}>
        <Navbar />
        <main>
          <Hero />
          <CollectionsGrid />
          <ProductRail eyebrow="Bestsellers" title="Diamond Rings & Wedding" products={rings} />
          <AboutBrand />
          <ProductRail eyebrow="New In" title="Necklaces, Bracelets & Watches" products={rest} />
          <Testimonials />
          <InstagramGallery />
          <Newsletter />
        </main>
        <Footer />
      </div>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ItemList",
            itemListElement: products.map((p, i) => ({
              "@type": "Product",
              position: i + 1,
              name: p.name,
              image: p.image,
              offers: {
                "@type": "Offer",
                priceCurrency: "USD",
                price: p.price,
                availability: "https://schema.org/InStock",
              },
              aggregateRating: {
                "@type": "AggregateRating",
                ratingValue: p.rating,
                reviewCount: p.reviewCount,
              },
            })),
          }),
        }}
      />
    </>
  );
}
