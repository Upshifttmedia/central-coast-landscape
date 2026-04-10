import Link from "next/link";

const quickLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/projects", label: "Projects" },
  { href: "/contact", label: "Contact" },
];

export default function Footer() {
  return (
    <footer className="bg-[#2C3E50] text-white">
      <div className="max-w-7xl mx-auto px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Column 1: Logo + Tagline */}
          <div>
            <div className="mb-6">
              <div
                className="text-white font-bold tracking-wide text-lg"
                style={{ fontFamily: "Outfit, sans-serif" }}
              >
                CENTRAL COAST
              </div>
              <div
                className="text-white/70 tracking-widest text-xs mt-0.5"
                style={{ fontFamily: "Outfit, sans-serif" }}
              >
                LANDSCAPE
              </div>
            </div>
            <p className="text-white/60 text-sm leading-relaxed" style={{ fontFamily: "Inter, sans-serif" }}>
              Landscape construction, maintenance & irrigation serving Santa Cruz County since 1982. Built on trust,
              craft, and an unwavering love for this land.
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3
              className="text-white font-semibold text-sm tracking-widest uppercase mb-6"
              style={{ fontFamily: "Outfit, sans-serif" }}
            >
              Quick Links
            </h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-white/60 hover:text-[#D4A843] text-sm transition-colors duration-200"
                    style={{ fontFamily: "Inter, sans-serif" }}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Contact Info */}
          <div>
            <h3
              className="text-white font-semibold text-sm tracking-widest uppercase mb-6"
              style={{ fontFamily: "Outfit, sans-serif" }}
            >
              Contact
            </h3>
            <ul className="space-y-3 text-sm" style={{ fontFamily: "Inter, sans-serif" }}>
              <li className="text-white/60">
                3145 Porter St<br />
                Soquel, CA 95073
              </li>
              <li>
                <a href="tel:+18314623726" className="text-white/60 hover:text-[#D4A843] transition-colors duration-200">
                  (831) 462-3726
                </a>
              </li>
              <li>
                <a
                  href="mailto:info@centralcoastlandscape.com"
                  className="text-white/60 hover:text-[#D4A843] transition-colors duration-200"
                >
                  info@centralcoastlandscape.com
                </a>
              </li>
              <li className="text-white/60">Mon–Fri: 7:00am – 5:00pm</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Gold Divider */}
      <div className="max-w-7xl mx-auto px-8">
        <hr className="border-0 h-px bg-[#D4A843] opacity-40" />
      </div>

      {/* Bottom Bar */}
      <div className="max-w-7xl mx-auto px-8 py-6">
        <p
          className="text-white/40 text-xs text-center"
          style={{ fontFamily: "Inter, sans-serif" }}
        >
          Central Coast Landscape and Maintenance, Inc. &copy; 2025 &nbsp;·&nbsp; Soquel, CA &nbsp;·&nbsp; Lic. #604868
        </p>
      </div>
    </footer>
  );
}
