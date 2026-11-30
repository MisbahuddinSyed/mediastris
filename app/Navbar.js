'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Cormorant_Garamond, Plus_Jakarta_Sans } from 'next/font/google';
import { Menu, X } from 'lucide-react';

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '600', '700'],
  display: 'swap',
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  display: 'swap',
});

const serif = cormorant.className;
const sans = jakarta.className;

/* Refined champagne gold focus ring */
const focus =
  'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B8924A]';

const navLinks = [
  { href: '/why-choose-us', label: 'Why Choose Us?' },
  { href: '/services', label: 'Our Services' },
  { href: '/#how-it-works', label: 'How It Works' },
  { href: '/about', label: 'About Us' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed top-4 md:top-6 left-0 right-0 z-50 px-4 sm:px-6 flex flex-col items-center pointer-events-none">
      <nav
        aria-label="Main Navigation"
        className={`${sans} pointer-events-auto w-full max-w-6xl bg-[#FAF8F4]/95 backdrop-blur-md text-[#0D1B2A] py-2 md:py-3.5 px-5 sm:px-8 rounded-full border border-white/10 shadow-[0_16px_40px_-10px_rgba(13,27,42,0.35)] flex items-center justify-between gap-6 transition-all duration-300`}
      >
        {/* Brand Logo / Title */}
        <Link
          href="/"
          onClick={() => setIsOpen(false)}
          className={`flex items-center gap-2.5 group ${focus}`}
        >
          <img
            src="/comp-logo-new.png"
            className="h-11 w-auto md:h-20 md:w-36 object-contain transition-all duration-300"
            alt="Company Logo"
          />
        </Link>

        {/* Desktop Navigation Links */}
        <div className="hidden md:flex items-center gap-8 text-lg font-medium text-[#0D1B2A]">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`hover:text-[#D4AF6A] transition-colors tracking-wide ${focus}`}
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Desktop Action Button */}
        <div className="hidden md:flex items-center">
          <Link
            href="/contact"
            className={`inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#0D1B2A] bg-[#B8924A] hover:bg-[#C9A35B] rounded-full shadow-sm transition-all duration-300 ${focus}`}
          >
            Get in Touch
          </Link>
        </div>

        {/* Mobile Hamburger Button */}
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          aria-expanded={isOpen}
          aria-label="Toggle navigation menu"
          className={`md:hidden p-2 rounded-full text-[#0D1B2A] hover:text-[#B8924A] transition-colors ${focus}`}
        >
          {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      {/* Mobile Dropdown Menu */}
      {isOpen && (
        <div
          className={`${sans} md:hidden pointer-events-auto mt-3 w-full max-w-6xl bg-[#FAF8F4]/95 backdrop-blur-md text-[#0D1B2A] p-6 rounded-3xl border border-white/10 shadow-[0_16px_40px_-10px_rgba(13,27,42,0.35)] flex flex-col gap-4 transition-all duration-300`}
        >
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className={`text-base font-medium py-1 hover:text-[#D4AF6A] transition-colors tracking-wide ${focus}`}
            >
              {link.label}
            </Link>
          ))}
          <div className="pt-2 border-t border-[#0D1B2A]/10">
            <Link
              href="/contact"
              onClick={() => setIsOpen(false)}
              className={`w-full inline-flex justify-center items-center gap-2 px-5 py-3 text-sm font-semibold text-[#0D1B2A] bg-[#B8924A] hover:bg-[#C9A35B] rounded-full shadow-sm transition-all duration-300 ${focus}`}
            >
              Get in Touch
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}