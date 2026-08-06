"use client";

import Image from "next/image";
import Link from "next/link";
import WordReveal from "@/components/WordReveal";
import SectionWrapper from "@/components/SectionWrapper";
import TiltCard from "@/components/TiltCard";

const values = [
  {
    icon: "🌿",
    title: "Deep Roots",
    description:
      "Four decades in Santa Cruz County means deep knowledge of local soils, climate patterns, microclimates, and plant communities that only time can teach.",
  },
  {
    icon: "🏆",
    title: "Certified Expertise",
    description:
      "Our team includes Certified Water Managers, licensed contractors, and irrigation specialists — bringing professional-grade expertise to every project.",
  },
  {
    icon: "🤝",
    title: "Personalized Service",
    description:
      "You'll work directly with our management team, not dispatched crews. Many of our client relationships span decades because we treat your property like our own.",
  },
];

const recognitionStats = [
  { value: "40+", label: "Years Serving the Central Coast" },
  { value: "Award Winning", label: "Landscape Design & Construction" },
  { value: "90+", label: "Years Combined Management Experience" },
];

export default function AboutPage() {
  return (
    <div>
      {/* HERO */}
      <section className="relative flex items-center justify-center overflow-hidden" style={{ height: "80vh" }}>
        <Image
          src="/coastal-succulent-1.jpg"
          alt="California coastal succulent garden"
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-[#2C3E50]/60" />
        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
          <h1
            className="font-bold text-white leading-tight mb-6"
            style={{
              fontFamily: "Outfit, sans-serif",
              fontSize: "clamp(2.2rem, 5vw, 4.5rem)",
            }}
          >
            <WordReveal text="40 Years of Craft," />
            <br />
            <WordReveal
              text="Community & California Land"
              className="text-[#D4A843]"
              delay={0.3}
            />
          </h1>
          <p
            className="text-white/80 text-lg max-w-2xl mx-auto"
            style={{ fontFamily: "Inter, sans-serif" }}
          >
            From a small Santa Cruz crew in 1982 to one of the county&apos;s most respected landscape companies.
          </p>
        </div>
      </section>

      {/* OUR STORY */}
      <section className="py-24 px-8">
        <div className="max-w-4xl mx-auto">
          <SectionWrapper>
            <p
              className="text-[#D4A843] text-xs tracking-[0.3em] uppercase mb-4"
              style={{ fontFamily: "Outfit, sans-serif" }}
            >
              Our Story
            </p>
            <h2
              className="font-bold text-[#2C3E50] mb-12"
              style={{
                fontFamily: "Outfit, sans-serif",
                fontSize: "clamp(1.8rem, 3vw, 2.5rem)",
              }}
            >
              Built from the ground up
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              <p
                className="text-gray-600 leading-relaxed"
                style={{ fontFamily: "Inter, sans-serif" }}
              >
                Central Coast Landscape and Maintenance, Inc. was founded in 1982 with a simple mission: to care for
                the land we love. What began as a small, dedicated crew working the hills and coastal gardens of
                Santa Cruz County has grown into one of the region&apos;s most trusted and comprehensive landscape
                companies. Over four decades, we&apos;ve planted roots just as deep as the trees we tend — building
                relationships with homeowners, commercial clients, and municipalities who return to us year after year.
              </p>
              <p
                className="text-gray-600 leading-relaxed"
                style={{ fontFamily: "Inter, sans-serif" }}
              >
                Our management team brings over 90 years of combined landscape expertise to every project. From the
                first site visit to the final walk-through, you&apos;ll work directly with experienced professionals
                who understand California&apos;s coastal climate, soils, and plant communities. We don&apos;t just
                maintain landscapes — we cultivate them, shape them, and watch them thrive.
              </p>
            </div>

            {/* Historic photo */}
            <div className="mt-14 relative rounded-xl overflow-hidden" style={{ height: "480px" }}>
              <Image
                src="/CCLM-since-1982.jpg"
                alt="Central Coast Landscape and Maintenance — Est. 1982"
                fill
                className="object-cover object-center"
                sizes="(max-width: 768px) 100vw, 896px"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-[#2C3E50]/75 px-8 py-5">
                <p
                  className="text-[#D4A843] text-xs tracking-[0.3em] uppercase mb-1"
                  style={{ fontFamily: "Outfit, sans-serif" }}
                >
                  Est. 1982
                </p>
                <p
                  className="text-white text-sm"
                  style={{ fontFamily: "Outfit, sans-serif" }}
                >
                  Central Coast Landscape &amp; Maintenance · Santa Cruz County
                </p>
              </div>
            </div>
          </SectionWrapper>
        </div>
      </section>

      {/* VALUES SECTION */}
      <section className="bg-[#E8F4F5] py-24 px-8">
        <div className="max-w-6xl mx-auto">
          <SectionWrapper>
            <h2
              className="font-bold text-[#2C3E50] text-center mb-16"
              style={{
                fontFamily: "Outfit, sans-serif",
                fontSize: "clamp(1.8rem, 3vw, 2.5rem)",
              }}
            >
              What Sets Us Apart
            </h2>
          </SectionWrapper>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((value, i) => (
              <SectionWrapper key={i} delay={i * 0.1}>
                <TiltCard className="h-full">
                  <div className="bg-white p-8 rounded-2xl shadow-sm h-full">
                    <div className="text-4xl mb-6">{value.icon}</div>
                    <h3
                      className="font-bold text-xl text-[#2C3E50] mb-4"
                      style={{ fontFamily: "Outfit, sans-serif" }}
                    >
                      {value.title}
                    </h3>
                    <p
                      className="text-gray-600 leading-relaxed text-sm"
                      style={{ fontFamily: "Inter, sans-serif" }}
                    >
                      {value.description}
                    </p>
                  </div>
                </TiltCard>
              </SectionWrapper>
            ))}
          </div>
        </div>
      </section>

      {/* AWARDS / RECOGNITION */}
      <section className="bg-[#2C3E50] py-24 px-8">
        <div className="max-w-5xl mx-auto text-center">
          <SectionWrapper>
            <h2
              className="font-bold text-white mb-4"
              style={{
                fontFamily: "Outfit, sans-serif",
                fontSize: "clamp(1.8rem, 3vw, 2.5rem)",
              }}
            >
              Recognized for Excellence
            </h2>
            <p
              className="text-white/70 max-w-2xl mx-auto mb-16 leading-relaxed"
              style={{ fontFamily: "Inter, sans-serif" }}
            >
              Central Coast Landscape and Maintenance has earned recognition across Santa Cruz County for
              outstanding landscape design, sustainable practices, and exceptional client service.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {recognitionStats.map((stat, i) => (
                <div
                  key={i}
                  className="bg-white/10 border border-white/20 rounded-xl p-8"
                >
                  <p
                    className="font-bold text-white text-4xl mb-3"
                    style={{ fontFamily: "Outfit, sans-serif" }}
                  >
                    {stat.value}
                  </p>
                  <p
                    className="text-white/60 text-sm"
                    style={{ fontFamily: "Inter, sans-serif" }}
                  >
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </SectionWrapper>
        </div>
      </section>

      {/* SPLIT IMAGE SECTION */}
      <section className="flex flex-col md:flex-row">
        <div className="relative flex-1 min-h-[400px]">
          <Image
            src="/hero-main.jpg"
            alt="Central Coast landscape aerial"
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
          <div className="absolute bottom-0 left-0 right-0 bg-[#2C3E50]/80 px-6 py-4">
            <p
              className="text-white text-sm tracking-wide"
              style={{ fontFamily: "Outfit, sans-serif" }}
            >
              Santa Cruz County · Landscape Construction
            </p>
          </div>
        </div>
        <div className="relative flex-1 min-h-[400px]">
          <Image
            src="/team-new-1.jpg"
            alt="Central Coast landscape team pruning"
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
          <div className="absolute bottom-0 left-0 right-0 bg-[#1B4F72]/80 px-6 py-4">
            <p
              className="text-white text-sm tracking-wide"
              style={{ fontFamily: "Outfit, sans-serif" }}
            >
              Our Team · 40+ Years of Combined Experience
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#FAFAFA] py-20 px-8 text-center">
        <SectionWrapper>
          <h2
            className="font-bold text-[#2C3E50] mb-6"
            style={{
              fontFamily: "Outfit, sans-serif",
              fontSize: "clamp(1.5rem, 3vw, 2rem)",
            }}
          >
            Ready to work with us?
          </h2>
          <p
            className="text-gray-600 max-w-xl mx-auto mb-8"
            style={{ fontFamily: "Inter, sans-serif" }}
          >
            Contact our team today for a free estimate on landscape construction, maintenance, or irrigation services.
          </p>
          <Link
            href="/contact"
            className="inline-block px-10 py-4 bg-[#2C3E50] text-white text-sm tracking-wide hover:bg-[#1a2d3e] transition-colors duration-300 rounded-sm"
            style={{ fontFamily: "Outfit, sans-serif" }}
          >
            Get a Free Estimate
          </Link>
        </SectionWrapper>
      </section>
    </div>
  );
}
