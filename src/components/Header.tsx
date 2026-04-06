"use client";

import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { Menu, X, Search } from "lucide-react";

const navLinks = [
  { href: "/", label: "HOME" },
  { href: "/tentang-kami", label: "TENTANG KAMI" },
  { href: "/layanan-kami", label: "LAYANAN KAMI" },
  { href: "/project", label: "PROJECT" },
  { href: "/peraturan", label: "PERATURAN" },
  { href: "/karir", label: "KARIR" },
  { href: "/info", label: "INFO" },
  { href: "/hubungi-kami", label: "HUBUNGI KAMI" },
];

const IconFacebook = () => (
  <svg width="14" height="14" fill="currentColor" viewBox="0 0 24 24">
    <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
  </svg>
);

const IconInstagram = () => (
  <svg width="14" height="14" fill="currentColor" viewBox="0 0 24 24">
    <path d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z" />
  </svg>
);

const IconLinkedin = () => (
  <svg width="14" height="14" fill="currentColor" viewBox="0 0 24 24">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
);

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  /* Active check: exact match for home, startsWith for sub-pages */
  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-50 shadow-md">
      {/* ── Top bar ── */}
      <div className="bg-[#0d1b3e] text-white py-3 px-6">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 shrink-0">
            <div className="w-10 h-10 relative">
              <svg viewBox="0 0 40 40" fill="none" className="w-full h-full">
                <rect width="40" height="40" rx="6" fill="#f59e0b" opacity="0.15" />
                <path d="M8 8h24a2 2 0 012 2v14a2 2 0 01-2 2H14l-6 6V10a2 2 0 012-2z" fill="#f59e0b" />
                <rect x="12" y="14" width="16" height="2.5" rx="1.25" fill="white" />
                <rect x="12" y="19" width="11" height="2.5" rx="1.25" fill="white" />
              </svg>
            </div>
            <div className="leading-tight">
              <div className="text-white font-bold text-base tracking-wide">PERIZINAN</div>
              <div className="text-[#f59e0b] font-bold text-base tracking-wide -mt-1">INDRAMAYU.COM</div>
            </div>
          </Link>

          {/* Center text */}
          <div className="hidden md:block text-center">
            <div className="text-gray-300 text-xs tracking-widest uppercase">
              JASA KONSULTAN PERIZINAN BANGUNAN
            </div>
            <div className="text-white font-bold text-base tracking-widest uppercase">INDRAMAYU</div>
          </div>

          {/* Social icons */}
          <div className="flex items-center gap-2 shrink-0">
            <a href="#" aria-label="Facebook"
              className="w-7 h-7 bg-[#1877f2] rounded-full flex items-center justify-center hover:opacity-80 transition-opacity">
              <IconFacebook />
            </a>
            <a href="#" aria-label="LinkedIn"
              className="w-7 h-7 bg-[#0a66c2] rounded-full flex items-center justify-center hover:opacity-80 transition-opacity">
              <IconLinkedin />
            </a>
            <a href="#" aria-label="Instagram"
              className="w-7 h-7 bg-[#e1306c] rounded-full flex items-center justify-center hover:opacity-80 transition-opacity">
              <IconInstagram />
            </a>
          </div>
        </div>
      </div>

      {/* ── Nav bar ── */}
      <nav className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between h-12">
          {/* Desktop links */}
          <ul className="hidden lg:flex items-center h-full">
            {navLinks.map((link) => {
              const active = isActive(link.href);
              return (
                <li key={link.href} className="h-full">
                  <Link
                    href={link.href}
                    className={`h-full flex items-center px-4 text-xs font-semibold tracking-wider transition-colors border-b-2 ${
                      active
                        ? "text-[#f59e0b] border-[#f59e0b]"
                        : "text-[#0d1b3e] border-transparent hover:text-[#f59e0b] hover:border-[#f59e0b]"
                    }`}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          {/* Search */}
          <div className="hidden lg:flex items-center gap-2 border-l border-gray-200 pl-4 ml-4">
            <input
              type="text"
              placeholder="SEARCH"
              className="text-xs text-gray-400 outline-none placeholder-gray-400 w-24 bg-transparent uppercase tracking-wider"
            />
            <Search size={16} className="text-gray-400" />
          </div>

          {/* Mobile burger */}
          <button
            className="lg:hidden p-2 text-[#0d1b3e] transition-transform active:scale-90"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
          >
            <span className={`block transition-all duration-200 ${menuOpen ? "rotate-90 opacity-0 absolute" : ""}`}>
              <Menu size={22} />
            </span>
            <span className={`block transition-all duration-200 ${menuOpen ? "" : "rotate-90 opacity-0 absolute"}`}>
              <X size={22} />
            </span>
          </button>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div className="lg:hidden border-t border-gray-100 px-4 pb-4 mobile-menu-open">
            <ul className="flex flex-col pt-2">
              {navLinks.map((link) => {
                const active = isActive(link.href);
                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className={`flex items-center gap-2 px-3 py-3 text-xs font-semibold tracking-wider border-b border-gray-50 transition-colors ${
                        active
                          ? "text-[#f59e0b]"
                          : "text-[#0d1b3e] hover:text-[#f59e0b]"
                      }`}
                      onClick={() => setMenuOpen(false)}
                    >
                      {active && (
                        <span className="w-1.5 h-1.5 rounded-full bg-[#f59e0b] shrink-0" />
                      )}
                      {link.label}
                    </Link>
                  </li>
                );
              })}
            </ul>

            {/* Mobile search */}
            <div className="mt-3 flex items-center gap-2 border border-gray-200 rounded-lg px-3 py-2">
              <Search size={14} className="text-gray-400 shrink-0" />
              <input
                type="text"
                placeholder="SEARCH"
                className="text-xs text-gray-400 outline-none placeholder-gray-400 w-full bg-transparent uppercase tracking-wider"
              />
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
