import Link from "next/link";
import { Zap, Github, Twitter, Linkedin } from "lucide-react";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/dashboard", label: "Dashboard" },
  { href: "/analysis", label: "AI Analysis" },
  { href: "/login", label: "Login" },
];

const socials = [
  { icon: Github, label: "GitHub", href: "#" },
  { icon: Twitter, label: "Twitter", href: "#" },
  { icon: Linkedin, label: "LinkedIn", href: "#" },
];

export default function Footer() {
  return (
    <footer className="bg-charcoal-800 border-t border-white/10 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          {/* Brand */}
          <div>
            <Link href="/" className="flex items-center gap-2 font-bold text-base mb-2">
              <Zap size={16} className="text-lime-400" />
              <span>STRIKE<span className="text-lime-400">-IQ</span> <span className="text-white/30 font-normal text-sm">2.0</span></span>
            </Link>
            <p className="text-xs text-white/40 max-w-xs">AI-powered cricket intelligence and performance analytics.</p>
          </div>

          {/* Nav */}
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            {navLinks.map((l) => (
              <Link key={l.href} href={l.href} className="text-sm text-white/50 hover:text-white transition-colors">
                {l.label}
              </Link>
            ))}
          </div>

          {/* Socials */}
          <div className="flex items-center gap-3">
            {socials.map(({ icon: Icon, label, href }) => (
              <a key={label} href={href} aria-label={label} className="text-white/40 hover:text-lime-400 transition-colors">
                <Icon size={18} />
              </a>
            ))}
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-white/10 text-xs text-white/30 text-center">
          © {new Date().getFullYear()} STRIKE-IQ 2.0. Built for AI-powered cricket intelligence.
        </div>
      </div>
    </footer>
  );
}
