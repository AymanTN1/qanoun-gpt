"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowRight } from "lucide-react";
import { Logo } from "@/components/shared/Logo";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger, SheetClose, SheetTitle } from "@/components/ui/sheet";

const navLinks = [
  { href: "/", label: "Accueil" },
  { href: "/pricing", label: "Tarifs" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isLanding = pathname === "/";
  const navBg = scrolled || !isLanding
    ? "bg-white/90 backdrop-blur-xl border-b border-cream-200 shadow-sm"
    : "bg-transparent";
  const textColor = scrolled || !isLanding ? "text-navy-900" : "text-white";

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${navBg}`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Logo */}
        <Logo variant={scrolled || !isLanding ? "dark" : "light"} />

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200 
                ${pathname === link.href
                  ? "text-gold-500 bg-gold-500/10"
                  : `${textColor} hover:text-gold-500 hover:bg-gold-500/5`
                }`}
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Desktop CTA */}
        <div className="hidden md:flex items-center gap-3">
          <Link href="/login">
            <Button
              variant="ghost"
              className={`${textColor} hover:text-gold-500 hover:bg-gold-500/5 font-medium`}
            >
              Se connecter
            </Button>
          </Link>
          <Link href="/register">
            <Button className="bg-gold-500 hover:bg-gold-600 text-navy-900 font-semibold shadow-lg shadow-gold-500/20 hover:shadow-gold-500/30 transition-all duration-300">
              Commencer gratuitement
              <ArrowRight className="ml-1 h-4 w-4" />
            </Button>
          </Link>
        </div>

        {/* Mobile Menu */}
        <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
          <SheetTrigger
            render={
              <Button variant="ghost" size="icon" className={`md:hidden ${textColor}`}>
                <Menu className="h-6 w-6" />
                <span className="sr-only">Menu</span>
              </Button>
            }
          />
          <SheetContent side="right" className="w-80 bg-navy-900 border-navy-700 p-0">
            <SheetTitle className="sr-only">Menu de navigation</SheetTitle>
            <div className="flex flex-col h-full">
              {/* Mobile Header */}
              <div className="flex items-center justify-between p-6 border-b border-navy-700">
                <Logo variant="light" size="sm" />
                <SheetClose
                  render={
                    <Button variant="ghost" size="icon" className="text-white hover:bg-navy-700">
                      <X className="h-5 w-5" />
                    </Button>
                  }
                />
              </div>

              {/* Mobile Links */}
              <div className="flex-1 px-4 py-6 space-y-1">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className={`block px-4 py-3 rounded-xl text-base font-medium transition-colors
                      ${pathname === link.href
                        ? "text-gold-500 bg-gold-500/10"
                        : "text-white/80 hover:text-gold-500 hover:bg-navy-800"
                      }`}
                  >
                    {link.label}
                  </Link>
                ))}
              </div>

              {/* Mobile CTA */}
              <div className="p-6 space-y-3 border-t border-navy-700">
                <Link href="/login" onClick={() => setMobileOpen(false)}>
                  <Button
                    variant="outline"
                    className="w-full border-gold-500/30 text-gold-500 hover:bg-gold-500/10 hover:text-gold-400"
                  >
                    Se connecter
                  </Button>
                </Link>
                <Link href="/register" onClick={() => setMobileOpen(false)}>
                  <Button className="w-full bg-gold-500 hover:bg-gold-600 text-navy-900 font-semibold">
                    Commencer gratuitement
                    <ArrowRight className="ml-1 h-4 w-4" />
                  </Button>
                </Link>
              </div>
            </div>
          </SheetContent>
        </Sheet>
      </nav>
    </header>
  );
}
