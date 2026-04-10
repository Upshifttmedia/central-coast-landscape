"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import WordReveal from "@/components/WordReveal";
import SectionWrapper from "@/components/SectionWrapper";
import TiltCard from "@/components/TiltCard";

const filterTabs = ["All", "Construction", "Maintenance", "Irrigation", "Hardscape"];

const projects = [
  { image: "/coastal-estate-1.jpg",    category: "Construction",  title: "Coastal Estate Renovation" },
  { image: "/coastal-garden-1.jpg",    category: "Maintenance",   title: "Coastal Bluff Garden" },
  { image: "/coastal-garden-2.jpg",    category: "Construction",  title: "Carlsbad Coastal Plantings" },
  { image: "/coastal-view-1.jpg",      category: "Maintenance",   title: "Pacific View Garden" },
  { image: "/coastal-succulent-1.jpg", category: "Construction",  title: "Calabasas Succulent Garden" },
  { image: "/local-garden-1.jpg",      category: "Maintenance",   title: "Tropical Garden Install" },
  { image: "/hero-main.jpg",           category: "Construction",  title: "Santa Cruz Estate Grounds" },
  { image: "/hero-secondary.jpg",      category: "Maintenance",   title: "Native Hillside Garden" },
  { image: "/backyard-1.jpg",          category: "Hardscape",     title: "Backyard Transformation" },
  { image: "/backyard-2.jpg",          category: "Construction",  title: "Residential Backyard Build" },
  { image: "/outdoor-living-1.jpg",    category: "Hardscape",     title: "Outdoor Living Space" },
  { image: "/outdoor-living-2.jpg",    category: "Hardscape",     title: "Patio & Garden Design" },
  { image: "/outdoor-living-3.jpg",    category: "Hardscape",     title: "Covered Outdoor Room" },
  { image: "/top-down-1.jpg",          category: "Construction",  title: "Full Property Renovation" },
  { image: "/top-down-2.jpg",          category: "Maintenance",   title: "Estate Grounds Maintenance" },
  { image: "/fountain-pavers.jpg",     category: "Hardscape",     title: "Fountain & Paver Feature" },
  { image: "/pavers-pool.jpg",         category: "Hardscape",     title: "Pool Deck Pavers" },
  { image: "/pavers-patio.jpg",        category: "Hardscape",     title: "Paver Patio Installation" },
  { image: "/pavers-walkway.jpg",      category: "Hardscape",     title: "Garden Walkway Pavers" },
  { image: "/outdoor-kitchen.jpg",     category: "Construction",  title: "Outdoor Kitchen Build" },
  { image: "/native-garden-1.jpg",     category: "Construction",  title: "Native Coastal Plantings" },
  { image: "/garden-1.jpg",            category: "Maintenance",   title: "California Garden Care" },
  { image: "/hardscape-1.jpg",         category: "Hardscape",     title: "Stone Retaining Terraces" },
  { image: "/drought-1.jpg",           category: "Irrigation",    title: "Drought-Tolerant Conversion" },
  { image: "/construction-1.jpg",      category: "Construction",  title: "Terraced Hillside Walls" },
  { image: "/irrigation-1.jpg",        category: "Irrigation",    title: "Smart Irrigation System" },
];

export default function ProjectsPage() {
  const [activeFilter, setActiveFilter] = useState("All");

  const filtered =
    activeFilter === "All"
      ? projects
      : projects.filter((p) => p.category === activeFilter);

  return (
    <div>
      {/* HERO */}
      <section className="relative flex items-center justify-center overflow-hidden" style={{ height: "70vh" }}>
        <Image
          src="/coastal-garden-2.jpg"
          alt="Central Coast landscape projects"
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
            <WordReveal text="Work We're" />
            <br />
            <WordReveal text="Proud Of" className="text-[#D4A843]" delay={0.3} />
          </h1>
          <p
            className="text-white/80 text-lg max-w-2xl mx-auto"
            style={{ fontFamily: "Inter, sans-serif" }}
          >
            Decades of landscape construction, maintenance, and irrigation across Santa Cruz County.
          </p>
        </div>
      </section>

      {/* FILTER TABS */}
      <section className="bg-[#FAFAFA] py-8 px-8 border-b border-gray-100">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-wrap gap-3 justify-center">
            {filterTabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveFilter(tab)}
                className="relative px-6 py-2.5 rounded-full text-sm transition-colors duration-200 overflow-hidden"
                style={{
                  fontFamily: "Outfit, sans-serif",
                  color: activeFilter === tab ? "white" : "#4b5563",
                  border: activeFilter === tab ? "none" : "1px solid #d1d5db",
                }}
              >
                {activeFilter === tab && (
                  <motion.span
                    layoutId="activePill"
                    className="absolute inset-0 rounded-full bg-[#2C3E50]"
                    style={{ zIndex: 0 }}
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
                <span className="relative" style={{ zIndex: 1 }}>{tab}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* MASONRY GRID */}
      <section className="py-12 px-8">
        <div className="max-w-7xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeFilter}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="columns-1 md:columns-2 lg:columns-3 gap-6"
            >
              {filtered.map((project, i) => (
                <SectionWrapper key={`${project.title}-${i}`} delay={Math.min(i * 0.04, 0.2)} className="break-inside-avoid mb-6">
                  <TiltCard>
                    <div className="relative rounded-2xl overflow-hidden group cursor-pointer">
                      <Image
                        src={project.image}
                        alt={project.title}
                        width={800}
                        height={600}
                        className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-105"
                        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      />
                      {/* Hover overlay */}
                      <div className="absolute inset-0 bg-[#2C3E50]/70 opacity-0 group-hover:opacity-100 transition-all duration-300 flex flex-col items-start justify-end p-6">
                        <p
                          className="text-[#D4A843] text-xs uppercase tracking-widest mb-2"
                          style={{ fontFamily: "Outfit, sans-serif" }}
                        >
                          {project.category}
                        </p>
                        <p
                          className="text-white font-semibold text-lg"
                          style={{ fontFamily: "Outfit, sans-serif" }}
                        >
                          {project.title}
                        </p>
                      </div>
                    </div>
                  </TiltCard>
                </SectionWrapper>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#2C3E50] py-16 px-8 text-center">
        <SectionWrapper>
          <h2
            className="font-bold text-white mb-4"
            style={{
              fontFamily: "Outfit, sans-serif",
              fontSize: "clamp(1.4rem, 3vw, 2rem)",
            }}
          >
            Ready to Start Your Project?
          </h2>
          <p
            className="text-white/70 max-w-lg mx-auto mb-8"
            style={{ fontFamily: "Inter, sans-serif" }}
          >
            Join the hundreds of Santa Cruz County homeowners and businesses who trust Central Coast Landscape.
          </p>
          <a
            href="/contact"
            className="inline-block px-10 py-4 bg-[#D4A843] text-[#1a2d3e] font-bold tracking-wide hover:bg-[#c49535] transition-colors duration-300 rounded-sm"
            style={{ fontFamily: "Outfit, sans-serif" }}
          >
            Get a Free Estimate
          </a>
        </SectionWrapper>
      </section>
    </div>
  );
}
