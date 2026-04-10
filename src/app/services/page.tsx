"use client";

import Image from "next/image";
import Link from "next/link";
import WordReveal from "@/components/WordReveal";
import SectionWrapper from "@/components/SectionWrapper";

const services = [
  {
    badge: "01 / CONSTRUCTION",
    image: "/construction-1.jpg",
    imageAlt: "Landscape construction work",
    imageLeft: true,
    title: "Building Beautiful Outdoor Spaces",
    description:
      "From initial grading to final planting, our construction team transforms raw land into polished, functional outdoor environments. With decades of experience and fully licensed crews, we handle projects of any scale across Santa Cruz County.",
    bullets: [
      "Site grading and earthwork",
      "Retaining walls (timber, concrete, stone)",
      "Hardscape design and installation",
      "Irrigation system design",
      "Outdoor lighting installation",
      "Drainage solutions",
      "Pathway and driveway construction",
      "New lawn installation",
    ],
  },
  {
    badge: "02 / MAINTENANCE",
    image: "/team-new-1.jpg",
    imageAlt: "Landscape maintenance crew pruning",
    imageLeft: false,
    title: "Year-Round Care for Every Season",
    description:
      "A thriving landscape requires consistent, expert care. Our maintenance crews are trained, uniformed, and dedicated to the long-term health and beauty of your property — every visit, every season.",
    bullets: [
      "Lawn mowing and edging",
      "Tree and shrub pruning",
      "Seasonal fertilization programs",
      "Weed control and pest management",
      "Irrigation system monitoring",
      "Outdoor lighting maintenance",
      "Clean-up and debris removal",
      "Water budget management",
    ],
  },
  {
    badge: "03 / IRRIGATION",
    image: "/irrigation-1.jpg",
    imageAlt: "Irrigation system installation",
    imageLeft: true,
    title: "Smart Water Solutions for California",
    description:
      "Water is precious on the Central Coast. Our certified water managers design and maintain systems that maximize efficiency, reduce waste, and keep your landscape thriving — even during drought conditions.",
    bullets: [
      "Water use analysis and audits",
      "Irrigation budget development",
      "Controller programming and scheduling",
      "Valve mapping and system documentation",
      "Drip system installation",
      "Smart controller upgrades",
      "Backflow testing and certification",
      "System repair and troubleshooting",
    ],
  },
];

export default function ServicesPage() {
  return (
    <div>
      {/* HERO */}
      <section className="relative flex items-center justify-center overflow-hidden" style={{ height: "70vh" }}>
        <Image
          src="/local-garden-1.jpg"
          alt="Lush California landscape garden"
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-[#2C3E50]/55" />
        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
          <h1
            className="font-bold text-white leading-tight mb-6"
            style={{
              fontFamily: "Outfit, sans-serif",
              fontSize: "clamp(2.2rem, 5vw, 4.5rem)",
            }}
          >
            <WordReveal text="Complete Landscape" />
            <br />
            <WordReveal text="Services" className="text-[#D4A843]" delay={0.3} />
          </h1>
          <p
            className="text-white/80 text-lg max-w-xl mx-auto"
            style={{ fontFamily: "Inter, sans-serif" }}
          >
            Construction, maintenance, and irrigation — everything your property needs.
          </p>
        </div>
      </section>

      {/* SERVICE SECTIONS */}
      {services.map((service, i) => (
        <section
          key={i}
          className={`py-24 px-8 ${i % 2 === 1 ? "bg-[#F5F5F0]" : "bg-white"}`}
        >
          <div className="max-w-7xl mx-auto">
            <SectionWrapper>
              <div
                className={`flex flex-col gap-12 ${
                  service.imageLeft ? "lg:flex-row" : "lg:flex-row-reverse"
                } items-center`}
              >
                {/* Image */}
                <div className="flex-1 w-full">
                  <div className="relative rounded-2xl overflow-hidden" style={{ aspectRatio: "4/3" }}>
                    <Image
                      src={service.image}
                      alt={service.imageAlt}
                      fill
                      className="object-cover"
                      sizes="(max-width: 1024px) 100vw, 50vw"
                    />
                  </div>
                </div>

                {/* Text */}
                <div className="flex-1">
                  <p
                    className="text-[#D4A843] text-xs tracking-[0.3em] uppercase mb-4"
                    style={{ fontFamily: "Outfit, sans-serif" }}
                  >
                    {service.badge}
                  </p>
                  <h2
                    className="font-bold text-[#2C3E50] mb-6"
                    style={{
                      fontFamily: "Outfit, sans-serif",
                      fontSize: "clamp(1.6rem, 3vw, 2.2rem)",
                    }}
                  >
                    {service.title}
                  </h2>
                  <p
                    className="text-gray-600 leading-relaxed mb-8"
                    style={{ fontFamily: "Inter, sans-serif" }}
                  >
                    {service.description}
                  </p>
                  <ul className="space-y-3">
                    {service.bullets.map((bullet, j) => (
                      <li key={j} className="flex items-start gap-3">
                        <span className="text-[#D4A843] font-bold mt-0.5 flex-shrink-0">✓</span>
                        <span
                          className="text-gray-700 text-sm"
                          style={{ fontFamily: "Inter, sans-serif" }}
                        >
                          {bullet}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </SectionWrapper>
          </div>
        </section>
      ))}

      {/* CTA BAND */}
      <section className="bg-[#2C3E50] py-20 px-8 text-center">
        <SectionWrapper>
          <h2
            className="font-bold text-white mb-4"
            style={{
              fontFamily: "Outfit, sans-serif",
              fontSize: "clamp(1.6rem, 3vw, 2.2rem)",
            }}
          >
            Ready to Transform Your Property?
          </h2>
          <p
            className="text-white/70 max-w-xl mx-auto mb-10 leading-relaxed"
            style={{ fontFamily: "Inter, sans-serif" }}
          >
            Our team serves Santa Cruz County and surrounding areas. Contact us today for a no-obligation consultation and free estimate.
          </p>
          <Link
            href="/contact"
            className="inline-block px-10 py-4 bg-[#D4A843] text-[#1a2d3e] text-lg font-bold tracking-wide hover:bg-[#c49535] transition-colors duration-300 rounded-sm"
            style={{ fontFamily: "Outfit, sans-serif" }}
          >
            Get a Free Estimate
          </Link>
        </SectionWrapper>
      </section>
    </div>
  );
}
