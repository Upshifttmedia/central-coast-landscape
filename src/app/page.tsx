"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";

import WordReveal from "@/components/WordReveal";
import Ticker from "@/components/Ticker";
import SectionWrapper from "@/components/SectionWrapper";
import CountUp from "@/components/CountUp";
import TiltCard from "@/components/TiltCard";

const tickerItems = [
  "Est. 1982",
  "Santa Cruz County",
  "Landscape Construction",
  "Maintenance",
  "Irrigation",
  "40+ Years",
  "Certified Water Managers",
  "Award Winning",
];

const services = [
  {
    image: "/construction-1.jpg",
    title: "Landscape Construction",
    description:
      "Grading, retaining walls, hardscape, irrigation design, and lighting installation for residential and commercial properties.",
    href: "/services",
  },
  {
    image: "/outdoor-living-2.jpg",
    title: "Landscape Maintenance",
    description:
      "Comprehensive maintenance including pruning, fertilization, mowing, lighting upkeep, and year-round water management.",
    href: "/services",
  },
  {
    image: "/irrigation-1.jpg",
    title: "Landscape Irrigation",
    description:
      "Expert water analysis, budgeting, valve mapping, system repair and full irrigation installation services.",
    href: "/services",
  },
];

const stats = [
  { end: 40, suffix: "+", label: "Years in Business" },
  { end: 90, suffix: "+", label: "Years Combined Exp." },
  { end: 1000, suffix: "+", label: "Projects Completed" },
  { end: 3, suffix: "", label: "Core Services" },
];

export default function HomePage() {
  const heroRef = useRef(null);
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 900], ["0%", "40%"]);

  return (
    <div>
      {/* HERO SECTION */}
      <section ref={heroRef} className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Parallax Image */}
        <motion.div className="absolute inset-0" style={{ y }}>
          <Image
            src="/coastal-santa-cruz.jpg"
            alt="Central Coast landscape aerial view"
            fill
            priority
            className="object-cover object-center"
            sizes="100vw"
          />
        </motion.div>

        {/* Overlay */}
        <div className="absolute inset-0 bg-[#2C3E50]/60" />

        {/* Content */}
        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-[#D4A843] text-sm tracking-[0.3em] uppercase mb-6"
            style={{ fontFamily: "Outfit, sans-serif" }}
          >
            Santa Cruz County &nbsp;·&nbsp; Est. 1982
          </motion.p>

          <h1
            className="font-bold text-white leading-tight mb-6"
            style={{
              fontFamily: "Outfit, sans-serif",
              fontSize: "clamp(2.5rem, 6vw, 5rem)",
            }}
          >
            <WordReveal text="Where Land Meets" />
            <br />
            <WordReveal text="The California Coast" className="text-[#D4A843]" delay={0.3} />
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.7 }}
            className="text-white/80 text-lg max-w-2xl mx-auto mb-10 leading-relaxed"
            style={{ fontFamily: "Inter, sans-serif" }}
          >
            Landscape construction, maintenance &amp; irrigation — serving Santa Cruz County since 1982.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.9 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link
              href="/projects"
              className="px-8 py-4 bg-[#2C3E50] text-white text-sm tracking-wide hover:bg-[#1a2d3e] transition-colors duration-300 rounded-sm"
              style={{ fontFamily: "Outfit, sans-serif" }}
            >
              Explore Our Work
            </Link>
            <Link
              href="/contact"
              className="px-8 py-4 border-2 border-white text-white text-sm tracking-wide hover:bg-white hover:text-[#2C3E50] transition-all duration-300 rounded-sm"
              style={{ fontFamily: "Outfit, sans-serif" }}
            >
              Get a Free Estimate
            </Link>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <div className="w-6 h-10 border-2 border-white/40 rounded-full flex items-start justify-center p-2">
            <div className="w-1 h-2 bg-white/60 rounded-full" />
          </div>
        </motion.div>
      </section>

      {/* TICKER STRIP */}
      <Ticker items={tickerItems} speed={25} />

      {/* STATS SECTION */}
      <section className="bg-white py-24 px-8">
        <SectionWrapper>
          <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
            {stats.map((stat, i) => (
              <div key={i} className="flex flex-col items-center">
                <div
                  className="font-bold text-[#2C3E50]"
                  style={{
                    fontFamily: "Outfit, sans-serif",
                    fontSize: "clamp(3rem, 5vw, 4.5rem)",
                    lineHeight: 1,
                  }}
                >
                  <CountUp end={stat.end} suffix={stat.suffix} />
                </div>
                <div
                  className="mt-3 text-gray-500 text-xs tracking-widest uppercase"
                  style={{ fontFamily: "Inter, sans-serif" }}
                >
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </SectionWrapper>
      </section>

      {/* SERVICES PREVIEW */}
      <section className="bg-[#FAFAFA] py-24 px-8">
        <div className="max-w-7xl mx-auto">
          <SectionWrapper>
            <div className="text-center mb-16">
              <p
                className="text-[#1A7A8A] text-sm tracking-widest uppercase mb-4"
                style={{ fontFamily: "Outfit, sans-serif" }}
              >
                Our Expertise
              </p>
              <h2
                className="font-bold text-[#1a1a1a]"
                style={{
                  fontFamily: "Outfit, sans-serif",
                  fontSize: "clamp(2rem, 4vw, 3rem)",
                }}
              >
                What We{" "}
                <span className="text-[#1A7A8A]">Do</span>
              </h2>
            </div>
          </SectionWrapper>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.map((service, i) => (
              <SectionWrapper key={i} delay={i * 0.1}>
                <TiltCard className="h-full">
                  <div className="rounded-2xl overflow-hidden shadow-lg bg-white h-full flex flex-col group">
                    <div className="relative h-64 overflow-hidden">
                      <Image
                        src={service.image}
                        alt={service.title}
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                        sizes="(max-width: 768px) 100vw, 33vw"
                      />
                      <div className="absolute inset-0 bg-[#2C3E50]/0 group-hover:bg-[#2C3E50]/20 transition-all duration-300" />
                    </div>
                    <div className="p-8 flex flex-col flex-1">
                      <h3
                        className="font-bold text-xl text-[#2C3E50] mb-3"
                        style={{ fontFamily: "Outfit, sans-serif" }}
                      >
                        {service.title}
                      </h3>
                      <p className="text-gray-600 text-sm leading-relaxed flex-1" style={{ fontFamily: "Inter, sans-serif" }}>
                        {service.description}
                      </p>
                      <Link
                        href={service.href}
                        className="inline-block mt-6 text-[#1A7A8A] text-sm font-medium hover:text-[#2C3E50] transition-colors duration-200"
                        style={{ fontFamily: "Inter, sans-serif" }}
                      >
                        Learn more →
                      </Link>
                    </div>
                  </div>
                </TiltCard>
              </SectionWrapper>
            ))}
          </div>

          <SectionWrapper delay={0.3}>
            <div className="text-center mt-12">
              <Link
                href="/services"
                className="text-[#2C3E50] text-sm font-semibold tracking-wide hover:text-[#1A7A8A] transition-colors duration-200 border-b border-[#2C3E50] pb-0.5 hover:border-[#1A7A8A]"
                style={{ fontFamily: "Outfit, sans-serif" }}
              >
                View All Services →
              </Link>
            </div>
          </SectionWrapper>
        </div>
      </section>

      {/* FEATURED PROJECTS — BENTO GRID */}
      <section className="bg-[#FAFAFA] py-24">
        <div className="max-w-6xl mx-auto px-8">
          <SectionWrapper>
            <div className="text-center mb-16">
              <p
                className="text-[#1A7A8A] text-sm tracking-widest uppercase mb-4"
                style={{ fontFamily: "Outfit, sans-serif" }}
              >
                Portfolio
              </p>
              <h2
                className="font-bold"
                style={{
                  fontFamily: "Outfit, sans-serif",
                  fontSize: "clamp(2rem, 4vw, 3rem)",
                  color: "#2C3E50",
                }}
              >
                Our Work Speaks{" "}
                <span className="text-[#1A7A8A]">For Itself</span>
              </h2>
            </div>
          </SectionWrapper>

          {/* Bento Grid */}
          <div className="flex flex-col gap-4">
            {/* Row 1 */}
            <div className="flex flex-col md:flex-row gap-4">
              {/* Large left */}
              <SectionWrapper className="flex-[3]" delay={0.1}>
                <div className="relative rounded-xl overflow-hidden group" style={{ aspectRatio: "4/3" }}>
                  <Image
                    src="/coastal-garden-1.jpg"
                    alt="Coastal garden landscape"
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 60vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                    <div>
                      <p className="text-[#D4A843] text-xs uppercase tracking-widest mb-1" style={{ fontFamily: "Outfit, sans-serif" }}>
                        Construction
                      </p>
                      <p className="text-white font-semibold text-lg" style={{ fontFamily: "Outfit, sans-serif" }}>
                        Coastal Bluff Garden
                      </p>
                    </div>
                  </div>
                </div>
              </SectionWrapper>

              {/* Right stack */}
              <div className="flex-[2] flex flex-col gap-4">
                <SectionWrapper delay={0.2}>
                  <div className="relative rounded-xl overflow-hidden group" style={{ aspectRatio: "3/2" }}>
                    <Image
                      src="/coastal-garden-2.jpg"
                      alt="California coastal garden in bloom"
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, 40vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-5">
                      <div>
                        <p className="text-[#D4A843] text-xs uppercase tracking-widest mb-1" style={{ fontFamily: "Outfit, sans-serif" }}>
                          Maintenance
                        </p>
                        <p className="text-white font-semibold" style={{ fontFamily: "Outfit, sans-serif" }}>
                          Carlsbad Coastal Garden
                        </p>
                      </div>
                    </div>
                  </div>
                </SectionWrapper>
                <SectionWrapper delay={0.25}>
                  <div className="relative rounded-xl overflow-hidden group" style={{ aspectRatio: "3/2" }}>
                    <Image
                      src="/hardscape-1.jpg"
                      alt="Stone patio installation"
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, 40vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-5">
                      <div>
                        <p className="text-[#D4A843] text-xs uppercase tracking-widest mb-1" style={{ fontFamily: "Outfit, sans-serif" }}>
                          Hardscape
                        </p>
                        <p className="text-white font-semibold" style={{ fontFamily: "Outfit, sans-serif" }}>
                          Stone Patio Installation
                        </p>
                      </div>
                    </div>
                  </div>
                </SectionWrapper>
              </div>
            </div>

            {/* Row 2 */}
            <div className="flex flex-col md:flex-row gap-4">
              <SectionWrapper className="flex-1" delay={0.15}>
                <div className="relative rounded-xl overflow-hidden group" style={{ aspectRatio: "16/9" }}>
                  <Image
                    src="/native-garden-1.jpg"
                    alt="Native coastal plantings"
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-5">
                    <div>
                      <p className="text-[#D4A843] text-xs uppercase tracking-widest mb-1" style={{ fontFamily: "Outfit, sans-serif" }}>
                        Construction
                      </p>
                      <p className="text-white font-semibold" style={{ fontFamily: "Outfit, sans-serif" }}>
                        Native Coastal Plantings
                      </p>
                    </div>
                  </div>
                </div>
              </SectionWrapper>
              <SectionWrapper className="flex-1" delay={0.2}>
                <div className="relative rounded-xl overflow-hidden group" style={{ aspectRatio: "16/9" }}>
                  <Image
                    src="/construction-1.jpg"
                    alt="Terraced hillside walls"
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-5">
                    <div>
                      <p className="text-[#D4A843] text-xs uppercase tracking-widest mb-1" style={{ fontFamily: "Outfit, sans-serif" }}>
                        Hardscape
                      </p>
                      <p className="text-white font-semibold" style={{ fontFamily: "Outfit, sans-serif" }}>
                        Terraced Hillside Walls
                      </p>
                    </div>
                  </div>
                </div>
              </SectionWrapper>
            </div>
          </div>

          <SectionWrapper delay={0.3}>
            <div className="text-center mt-12">
              <Link
                href="/projects"
                className="text-[#2C3E50] text-sm font-semibold tracking-wide hover:text-[#1A7A8A] transition-colors duration-200 border-b border-[#2C3E50] pb-0.5 hover:border-[#1A7A8A]"
                style={{ fontFamily: "Outfit, sans-serif" }}
              >
                View All Projects →
              </Link>
            </div>
          </SectionWrapper>
        </div>
      </section>

      {/* ABOUT STRIP */}
      <section className="flex flex-col md:flex-row min-h-[500px]">
        {/* Left: Image */}
        <div className="relative flex-1 min-h-[400px] md:min-h-[500px]">
          <Image
            src="/coastal-view-1.jpg"
            alt="California coastal landscape"
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        </div>

        {/* Right: Content */}
        <div className="flex-1 bg-[#1B4F72] p-12 md:p-16 flex flex-col justify-center">
          <SectionWrapper>
            <p
              className="text-[#D4A843] text-xs tracking-[0.3em] uppercase mb-4"
              style={{ fontFamily: "Outfit, sans-serif" }}
            >
              Since 1982
            </p>
            <h2
              className="font-bold text-white leading-tight mb-2"
              style={{
                fontFamily: "Outfit, sans-serif",
                fontSize: "clamp(1.8rem, 3vw, 2.5rem)",
              }}
            >
              Rooted in Santa Cruz
            </h2>
            <p
              className="font-bold mb-6"
              style={{
                fontFamily: "Outfit, sans-serif",
                fontSize: "clamp(1.8rem, 3vw, 2.5rem)",
                color: "#D4A843",
              }}
            >
              Since 1982
            </p>
            <p
              className="text-white/75 text-base leading-relaxed mb-8"
              style={{ fontFamily: "Inter, sans-serif" }}
            >
              Many of our clients have been with us since our humble beginnings — growing together into one of the
              largest landscape companies in Santa Cruz County. With over 90 years of cumulative management
              experience, we offer personalized service built on trust, craft, and an unwavering love for this land.
            </p>
            <Link
              href="/about"
              className="inline-block px-8 py-3 border-2 border-white text-white text-sm tracking-wide hover:bg-white hover:text-[#1B4F72] transition-all duration-300 rounded-sm self-start"
              style={{ fontFamily: "Outfit, sans-serif" }}
            >
              Our Story
            </Link>
          </SectionWrapper>
        </div>
      </section>
    </div>
  );
}
