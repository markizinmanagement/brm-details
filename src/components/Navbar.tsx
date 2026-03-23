import { useState, useEffect } from "react";
import { NavLink, Link } from "react-router-dom";
import { Menu, X, Phone, Star } from "lucide-react";
import data from "../data/portfolio.json";

const p = data;

const NAV = [
  { label: "Home", to: "/" },
  { label: "Services", to: "/services" },
  { label: "Gallery", to: "/gallery" },
  { label: "Reviews", to: "/reviews" },
  { label: "Contact", to: "/contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? "nav-bg-scrolled" : "nav-bg-top"}`}>
      <div className="container">
        <div
          className={`flex items-center justify-between ${scrolled ? "nav-height-scrolled" : "nav-height-normal"}`}>
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group no-underline">
            <img
              src="/logo.jpg"
              alt={`${p.name} Logo`}
              className="h-10 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
            />
            <div>
              <div className="font-display text-chrome text-xl">{p.name}</div>
              <div className="font-ui text-mist text-xs tracking-widest uppercase">
                Mobile Detailing
              </div>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-8">
            {NAV.map(({ label, to }) => (
              <NavLink
                key={to}
                to={to}
                end={to === "/"}
                className={({ isActive }) =>
                  `nav-link${isActive ? " active" : ""}`
                }>
                {label}
              </NavLink>
            ))}
          </nav>

          {/* Desktop right */}
          <div className="hidden lg:flex items-center gap-5">
            <div className="flex items-center gap-1.5 text-mist text-sm">
              <Star size={13} fill="#fbbf24" color="#fbbf24" />
              <span className="text-chrome font-semibold">{p.rating}</span>
              <span>({p.reviewCount})</span>
            </div>
            <a
              href={p.website}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-red text-xs px-6 py-2.5">
              <Phone size={13} />
              <span>Book Now</span>
            </a>
          </div>

          {/* Hamburger */}
          <button
            className={`lg:hidden p-2 transition-colors duration-200 bg-transparent border-0 cursor-pointer ${open ? "hamburger-open" : "hamburger-closed"}`}
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu">
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="lg:hidden menu-open mobile-menu-bg">
          <div className="container pt-4 pb-5">
            <div className="flex flex-col gap-1 mb-4">
              {NAV.map(({ label, to }) => (
                <NavLink
                  key={to}
                  to={to}
                  end={to === "/"}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    `font-ui text-sm uppercase tracking-widest py-3 px-4 transition-colors duration-200 no-underline ${isActive ? "mobile-nav-link-active" : "mobile-nav-link-inactive"}`
                  }>
                  {label}
                </NavLink>
              ))}
            </div>
            <div className="flex flex-col gap-3 border-subtle-t pt-4">
              <div className="flex items-center gap-2 px-4 text-sm text-mist">
                <Star size={13} fill="#fbbf24" color="#fbbf24" />
                <span className="text-chrome font-semibold">{p.rating}</span>
                <span>({p.reviewCount} reviews)</span>
              </div>
              <a
                href={`tel:${p.phone}`}
                className="btn-red clip-none mx-4 justify-center">
                <Phone size={16} />
                <span>Call Now</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
