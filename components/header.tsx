"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import Link from "next/link";                  // ← Like <Link> in React Router
import { usePathname } from "next/navigation"; // ← Like useLocation().pathname

export function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname(); // Current route

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Stats", href: "/stats" },
    { name: "Projects", href: "/projects" },
    { name: "Skills", href: "/skills" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <header className="sticky top-0 z-50 bg-background/95 backdrop-blur border-b border-border">
      <nav className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="text-xl font-bold hover:opacity-80 transition">
          Portfolio
        </Link>

        {/* Desktop */}
        <div className="hidden md:flex gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`font-medium transition ${pathname === link.href
                  ? "text-foreground"
                  : "text-foreground/60 hover:text-foreground"
                }`}
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* Mobile Toggle */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden"
          aria-label="Toggle menu"
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="absolute top-full left-0 right-0 bg-background border-b border-border p-6 flex flex-col gap-6 md:hidden shadow-lg">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)} // Close menu on click
                className={`text-lg font-medium transition text-left ${pathname === link.href
                    ? "text-foreground"
                    : "text-foreground/80 hover:text-foreground"
                  }`}
              >
                {link.name}
              </Link>
            ))}
          </div>
        )}
      </nav>
    </header>
  );
}