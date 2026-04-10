"use client";

import { useState } from "react";
import Image from "next/image";
import WordReveal from "@/components/WordReveal";
import SectionWrapper from "@/components/SectionWrapper";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    service: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const inputClass =
    "w-full border-b-2 border-gray-200 focus:border-[#2C3E50] outline-none py-3 text-gray-800 bg-transparent transition-colors duration-200";

  return (
    <div>
      {/* HERO */}
      <section className="relative flex items-center justify-center overflow-hidden" style={{ height: "50vh" }}>
        <Image
          src="/coastal-view-1.jpg"
          alt="Contact Central Coast Landscape"
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-[#1B4F72]/70" />
        <div className="relative z-10 text-center px-6">
          <h1
            className="font-bold text-white"
            style={{
              fontFamily: "Outfit, sans-serif",
              fontSize: "clamp(2.2rem, 5vw, 4rem)",
            }}
          >
            <WordReveal text="Get in Touch" />
          </h1>
        </div>
      </section>

      {/* MAIN CONTENT */}
      <section className="flex flex-col lg:flex-row min-h-screen">
        {/* LEFT PANEL — Contact Info */}
        <div className="bg-[#1B4F72] p-12 lg:p-16 flex-1">
          <SectionWrapper>
            <h2
              className="font-bold text-white text-2xl mb-6"
              style={{ fontFamily: "Outfit, sans-serif" }}
            >
              Contact Information
            </h2>
            <div className="h-0.5 w-12 bg-[#D4A843] mb-8" />

            <div className="space-y-6 mb-10">
              <div className="flex items-start gap-4">
                <span className="text-xl mt-0.5">📍</span>
                <div>
                  <p
                    className="text-white font-medium mb-1"
                    style={{ fontFamily: "Outfit, sans-serif" }}
                  >
                    Address
                  </p>
                  <p
                    className="text-white/70 text-sm leading-relaxed"
                    style={{ fontFamily: "Inter, sans-serif" }}
                  >
                    3145 Porter St<br />
                    Soquel, CA 95073
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <span className="text-xl mt-0.5">📞</span>
                <div>
                  <p
                    className="text-white font-medium mb-1"
                    style={{ fontFamily: "Outfit, sans-serif" }}
                  >
                    Phone
                  </p>
                  <a
                    href="tel:+18314623726"
                    className="text-white/70 text-sm hover:text-[#D4A843] transition-colors duration-200"
                    style={{ fontFamily: "Inter, sans-serif" }}
                  >
                    (831) 462-3726
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <span className="text-xl mt-0.5">✉️</span>
                <div>
                  <p
                    className="text-white font-medium mb-1"
                    style={{ fontFamily: "Outfit, sans-serif" }}
                  >
                    Email
                  </p>
                  <a
                    href="mailto:info@centralcoastlandscape.com"
                    className="text-white/70 text-sm hover:text-[#D4A843] transition-colors duration-200 break-all"
                    style={{ fontFamily: "Inter, sans-serif" }}
                  >
                    info@centralcoastlandscape.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <span className="text-xl mt-0.5">🕐</span>
                <div>
                  <p
                    className="text-white font-medium mb-1"
                    style={{ fontFamily: "Outfit, sans-serif" }}
                  >
                    Hours
                  </p>
                  <p
                    className="text-white/70 text-sm"
                    style={{ fontFamily: "Inter, sans-serif" }}
                  >
                    Monday – Friday<br />
                    7:00am – 5:00pm
                  </p>
                </div>
              </div>
            </div>

            <div className="h-px bg-white/20 mb-8" />

            <div>
              <p
                className="text-white font-medium mb-3"
                style={{ fontFamily: "Outfit, sans-serif" }}
              >
                Service Areas
              </p>
              <p
                className="text-white/60 text-sm leading-relaxed"
                style={{ fontFamily: "Inter, sans-serif" }}
              >
                Santa Cruz County · Soquel · Capitola · Aptos · Scotts Valley · Santa Cruz · Watsonville
              </p>
            </div>
          </SectionWrapper>
        </div>

        {/* RIGHT PANEL — Form */}
        <div className="bg-white p-12 lg:p-16 flex-1">
          <SectionWrapper>
            <h2
              className="font-bold text-[#2C3E50] text-2xl mb-8"
              style={{ fontFamily: "Outfit, sans-serif" }}
            >
              Request a Free Estimate
            </h2>

            {submitted ? (
              <div className="py-16 text-center">
                <div className="text-5xl mb-6">✅</div>
                <h3
                  className="font-bold text-[#2C3E50] text-xl mb-3"
                  style={{ fontFamily: "Outfit, sans-serif" }}
                >
                  Thank You!
                </h3>
                <p
                  className="text-gray-600 max-w-sm mx-auto"
                  style={{ fontFamily: "Inter, sans-serif" }}
                >
                  We&apos;ve received your request and will be in touch within 1–2 business days.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-8">
                <div>
                  <label
                    className="block text-xs text-gray-500 uppercase tracking-widest mb-2"
                    style={{ fontFamily: "Outfit, sans-serif" }}
                  >
                    Full Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your full name"
                    className={inputClass}
                    style={{ fontFamily: "Inter, sans-serif" }}
                  />
                </div>

                <div>
                  <label
                    className="block text-xs text-gray-500 uppercase tracking-widest mb-2"
                    style={{ fontFamily: "Outfit, sans-serif" }}
                  >
                    Phone
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="(831) 000-0000"
                    className={inputClass}
                    style={{ fontFamily: "Inter, sans-serif" }}
                  />
                </div>

                <div>
                  <label
                    className="block text-xs text-gray-500 uppercase tracking-widest mb-2"
                    style={{ fontFamily: "Outfit, sans-serif" }}
                  >
                    Email Address *
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="your@email.com"
                    className={inputClass}
                    style={{ fontFamily: "Inter, sans-serif" }}
                  />
                </div>

                <div>
                  <label
                    className="block text-xs text-gray-500 uppercase tracking-widest mb-2"
                    style={{ fontFamily: "Outfit, sans-serif" }}
                  >
                    Service Interest
                  </label>
                  <select
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    className={`${inputClass} cursor-pointer`}
                    style={{ fontFamily: "Inter, sans-serif" }}
                  >
                    <option value="">— Select a Service —</option>
                    <option value="construction">Construction</option>
                    <option value="maintenance">Maintenance</option>
                    <option value="irrigation">Irrigation</option>
                    <option value="general">General Inquiry</option>
                  </select>
                </div>

                <div>
                  <label
                    className="block text-xs text-gray-500 uppercase tracking-widest mb-2"
                    style={{ fontFamily: "Outfit, sans-serif" }}
                  >
                    Message
                  </label>
                  <textarea
                    name="message"
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell us about your project..."
                    className={`${inputClass} resize-none`}
                    style={{ fontFamily: "Inter, sans-serif" }}
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-4 bg-[#2C3E50] text-white font-bold tracking-wide hover:bg-[#1a2d3e] transition-colors duration-300"
                  style={{ fontFamily: "Outfit, sans-serif" }}
                >
                  Send My Request
                </button>
              </form>
            )}
          </SectionWrapper>
        </div>
      </section>

      {/* MAP */}
      <section className="relative overflow-hidden" style={{ height: "400px" }}>
        <iframe
          src="https://maps.google.com/maps?q=3145+Porter+St,+Soquel,+CA+95073&output=embed"
          width="100%"
          height="400"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Central Coast Landscape location"
        />
      </section>

      {/* BOTTOM STRIP */}
      <section className="bg-[#2C3E50] py-8 px-8 text-center">
        <p
          className="text-white text-base"
          style={{ fontFamily: "Inter, sans-serif" }}
        >
          Prefer to call?{" "}
          <a
            href="tel:+18314623726"
            className="text-[#D4A843] font-bold text-xl"
            style={{ fontFamily: "Outfit, sans-serif" }}
          >
            (831) 462-3726
          </a>
        </p>
      </section>
    </div>
  );
}
