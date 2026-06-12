"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, Moon, Sun, ChevronDown } from "lucide-react";
import { useTheme } from "@/providers/theme-provider";
import Image from "next/image";
import { navigationData } from "@/app/constants/navigationData";

const { aboutSubmenu, programsSubmenu } = navigationData;

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [showSlogan, setShowSlogan] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
      setShowSlogan(window.scrollY < 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className="fixed top-0 w-full z-50">
      {/* Top Slogan Bar */}
      <div
        className={`bg-linear-to-r from-[#3eb249] via-[#293070] to-[#3eb249] text-white py-1 lg:py-2 transition-all duration-300 transform origin-top ${
          showSlogan
            ? "opacity-100 visible"
            : "opacity-0 invisible -translate-y-full"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4">
          {/* Mobile Layout */}
          <div className="flex flex-col items-center gap-1 md:hidden">
            <p className="text-xs font-semibold tracking-wide text-center">
              Kalyan Dhara Trust – Care, Protect, Serve
            </p>
            <span className="bg-white/15 backdrop-blur-sm border border-white/30 px-3 py-0 rounded-full text-xs font-bold tracking-wider">
              PAN:
              <span className="text-yellow-300 ml-1 text-xs">AAGTK3801P</span>
            </span>
          </div>

          {/* Desktop Layout */}
          <div className="hidden md:flex items-center">
            {/* Left Spacer */}
            <div className="flex-1" />

            {/* Center Slogan */}
            <p className="text-sm font-semibold tracking-wide text-center flex-none">
              Kalyan Dhara Trust – Care, Protect, Serve
            </p>

            {/* Right PAN */}
            <div className="flex-1 flex justify-end">
              <span className="bg-white/15 backdrop-blur-sm border border-white/30 px-3 py-1 rounded-full text-xs font-bold tracking-wider">
                PAN:
                <span className="text-yellow-300 ml-1">AAGTK3801P</span>
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <nav
        className={`bg-background border-b  transition-opacity duration-300 ease-in-out  ${
          isScrolled ? "shadow-lg -translate-y-11" : "shadow-none translate-y-0"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 font-bold text-xl">
            <Image
              src="/Trust_Logo.png"
              alt="Kalyan Dharan Trust Logo"
              width={80}
              height={80}
              className={`object-contain transition-all`}
            />
            {/* <span className="hidden sm:inline">Kalyan Dhara Trust</span> */}
          </Link>

          {/* Desktop Menu */}
          <nav className="hidden md:flex items-center gap-1">
            <NavLinks />
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg hover:bg-muted transition-colors cursor-pointer"
              aria-label="Toggle theme"
            >
              {theme === "light" ? (
                <Moon className="w-5 h-5" />
              ) : (
                <Sun className="w-5 h-5" />
              )}
            </button>
            <Link
              href="/donate"
              className="bg-[#3eb249] text-white px-6 py-2 rounded-lg hover:bg-[#35a042] transition-colors font-semibold ml-4"
            >
              Donate Now
            </Link>
          </nav>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center gap-4">
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg hover:bg-muted transition-colors cursor-pointer"
              aria-label="Toggle theme"
            >
              {theme === "light" ? (
                <Moon className="w-5 h-5" />
              ) : (
                <Sun className="w-5 h-5" />
              )}
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg hover:bg-muted transition-colors"
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t bg-card animate-slide-up max-h-[60vh] overflow-y-auto">
            <div className="px-4 py-4 space-y-2">
              <NavLinks mobile setMobileMenuOpen={setMobileMenuOpen} />
              <Link
                href="/donate"
                className="block w-full bg-[#3eb249] text-white px-4 py-2 rounded-lg hover:bg-[#35a042] transition-colors font-semibold text-center"
              >
                Donate Now
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}

function NavLinks({
  mobile = false,
  setMobileMenuOpen,
}: {
  mobile?: boolean;
  setMobileMenuOpen?: (open: boolean) => void;
}) {
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  if (mobile) {
    return (
      <>
        <Link
          href="/"
          className="block py-2 text-foreground hover:text-[#3eb249] transition-colors"
          onClick={() => setMobileMenuOpen?.(false)}
        >
          Home
        </Link>

        {/* Mobile About Dropdown */}
        <div>
          <Link
            href="/about"
            onClick={() =>
              setOpenDropdown(openDropdown === "about" ? null : "about")
            }
            className="w-full text-left py-2 text-foreground hover:text-[#3eb249] transition-colors flex items-center justify-between"
          >
            About Us
            <ChevronDown
              className={`w-4 h-4 transition-transform ${
                openDropdown === "about" ? "rotate-180" : ""
              }`}
            />
          </Link>
          {openDropdown === "about" && (
            <div className="pl-4 space-y-2 mt-2 border-l-2 border-[#3eb249]">
              {aboutSubmenu.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="block py-2 text-sm text-muted-foreground hover:text-[#3eb249] transition-colors"
                  onClick={() => setMobileMenuOpen?.(false)}
                >
                  {item.label}
                </Link>
              ))}
            </div>
          )}
        </div>

        <Link
          href="/gallery"
          className="block py-2 text-foreground hover:text-[#3eb249] transition-colors"
          onClick={() => setMobileMenuOpen?.(false)}
        >
          Gallery
        </Link>

        {/* Mobile Programs Dropdown */}
        <div>
          <button
            onClick={() =>
              setOpenDropdown(openDropdown === "programs" ? null : "programs")
            }
            className="w-full text-left py-2 text-foreground hover:text-[#3eb249] transition-colors flex items-center justify-between"
          >
            Our Programs
            <ChevronDown
              className={`w-4 h-4 transition-transform ${
                openDropdown === "programs" ? "rotate-180" : ""
              }`}
            />
          </button>
          {openDropdown === "programs" && (
            <div className="pl-4 space-y-2 mt-2 border-l-2 border-[#3eb249]">
              {programsSubmenu.map((item) =>
                item.status === "coming-soon" ? (
                  <div
                    key={item.label}
                    className="py-2 text-sm text-muted-foreground flex items-center justify-between cursor-not-allowed"
                  >
                    {item.label}
                    <span className="text-[10px] bg-gray-300 px-2 py-0.5 rounded-full">
                      Coming Soon
                    </span>
                  </div>
                ) : (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="block py-2 text-sm hover:text-[#3eb249]"
                    onClick={() => setMobileMenuOpen?.(false)}
                  >
                    {item.label}
                  </Link>
                ),
              )}
            </div>
          )}
        </div>

        <Link
          href="/live-cases"
          className="block py-2 text-foreground hover:text-[#3eb249] transition-colors"
          onClick={() => setMobileMenuOpen?.(false)}
        >
          Live Causes
        </Link>
        <Link
          href="/blog"
          className="block py-2 text-foreground hover:text-[#3eb249] transition-colors"
          onClick={() => setMobileMenuOpen?.(false)}
        >
          Blog
        </Link>
        <Link
          href="/contact"
          className="block py-2 text-foreground hover:text-[#3eb249] transition-colors"
          onClick={() => setMobileMenuOpen?.(false)}
        >
          Contact Us
        </Link>
      </>
    );
  }

  // Desktop Navigation
  return (
    <>
      <Link
        href="/"
        className="px-4 py-2 text-foreground hover:text-[#3eb249] transition-colors font-medium"
      >
        Home
      </Link>

      <DesktopDropdown
        label="About Us"
        submenu={aboutSubmenu}
        href={"/about"}
      />

      <Link
        href="/gallery"
        className="px-4 py-2 text-foreground hover:text-[#3eb249] transition-colors font-medium"
      >
        Gallery
      </Link>

      <DesktopDropdown
        label="Our Programs"
        submenu={programsSubmenu}
        href={"/programs"}
      />

      <Link
        href="/live-causes"
        className="px-4 py-2 text-foreground hover:text-[#3eb249] transition-colors font-medium"
      >
        Live Causes
      </Link>
      <Link
        href="/blog"
        className="px-4 py-2 text-foreground hover:text-[#3eb249] transition-colors font-medium"
      >
        Blog
      </Link>
      <Link
        href="/contact"
        className="px-4 py-2 text-foreground hover:text-[#3eb249] transition-colors font-medium"
      >
        Contact Us
      </Link>
    </>
  );
}

function DesktopDropdown({
  label,
  submenu,
  href,
}: {
  label: string;
  submenu: { label: string; href: string; status?: string }[];
  href: string;
}) {
  return (
    <div className="relative group">
      <Link
        href={href}
        className="px-4 py-2 text-foreground hover:text-[#3eb249] transition-colors font-medium flex items-center gap-1"
      >
        {label}
        <ChevronDown className="w-4 h-4" />
      </Link>

      {/* Dropdown Menu */}
      <div className="absolute left-0 mt-0 w-72 bg-card border border-border rounded-lg shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 py-2 z-50">
        {submenu.map((item) =>
          item.status === "coming-soon" ? (
            <div
              key={item.label}
              className="px-4 py-2 text-sm text-muted-foreground cursor-not-allowed flex items-center justify-between"
            >
              {item.label}
              <span className="text-[10px] bg-gray-300 px-2 py-0.5 rounded-full">
                Coming Soon
              </span>
            </div>
          ) : (
            <Link
              key={item.href}
              href={item.href}
              className="block px-4 py-2 text-sm hover:bg-muted hover:text-[#3eb249]"
            >
              {item.label}
            </Link>
          ),
        )}
      </div>
    </div>
  );
}
