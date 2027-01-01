"use client";
import { useState } from "react";
import Link from "next/link";
import { Menu, X, Zap } from "lucide-react";

const links = [
  { href: "/", label: "Home" },
  { href: "/dashboard", label: "Dashboard" },
  { href: "/analysis", label: "AI Analysis" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-charcoal-800 border-b border-white/10 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 font-bold text-lg tracking-tight">
            <Zap size={20} className="text-lime-400" />
            <span className="text-white">STRIKE<span className="text-lime-400">-IQ</span></span>
            <span className="text-xs text-white/40 font-normal">2.0</span>
          </Link>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-8">
            {links.map((l) => (
              <Link key={l.href} href={l.href} className="text-sm text-white/70 hover:text-white transition-colors">
                {l.label}
              </Link>
            ))}
          </div>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-3">
            <Link href="/login" className="text-sm text-white/70 hover:text-white transition-colors">
              Log in
            </Link>
            <Link href="/login" className="text-sm bg-lime-400 text-charcoal-900 font-semibold px-4 py-2 rounded-lg hover:bg-lime-500 transition-colors">
              Get Started
            </Link>
          </div>

          {/* Mobile toggle */}
          <button className="md:hidden text-white/70 hover:text-white" onClick={() => setOpen(!open)} aria-label="Toggle menu">
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-charcoal-800 border-t border-white/10 px-4 pb-4 pt-2 flex flex-col gap-3">
          {links.map((l) => (
            <Link key={l.href} href={l.href} onClick={() => setOpen(false)} className="text-sm text-white/70 hover:text-white py-1 transition-colors">
              {l.label}
            </Link>
          ))}
          <Link href="/login" onClick={() => setOpen(false)} className="text-sm bg-lime-400 text-charcoal-900 font-semibold px-4 py-2 rounded-lg text-center hover:bg-lime-500 transition-colors mt-1">
            Get Started
          </Link>
        </div>
      )}
    </nav>
  );
}
