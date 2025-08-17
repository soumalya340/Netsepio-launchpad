"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { WalletMultiButton } from "@solana/wallet-adapter-react-ui";
import { usePathname } from "next/navigation";
import StarBorder from "./StarBorder";

export default function Navbar() {
  const [isClient, setIsClient] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => setIsClient(true), []);

  // Handle scroll effect for navbar background
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    {
      href: "/pool-launch",
      label: "Pool Launch",
      icon: "🏊",
      description: "Create bonding curve pools",
    },
    {
      href: "/pool-progress",
      label: "Pool Progress",
      icon: "📊",
      description: "Monitor pool progress",
    },
    {
      href: "/swap",
      label: "Swap",
      icon: "💱",
      description: "Trade tokens",
    },
  ];

  const isActivePath = (path: string) => {
    if (path === "/" && pathname === "/") return true;
    if (path !== "/" && pathname.startsWith(path)) return true;
    return false;
  };

  return (
    <>
      <nav
        className={`w-full px-6 py-3 flex items-center fixed top-0 left-0 z-50 transition-all duration-500 ${
          isScrolled
            ? "bg-gray-800/95 backdrop-blur-xl shadow-2xl border-b border-gray-600/50"
            : "bg-gray-900/90 backdrop-blur-md border-b border-gray-700/30"
        }`}
      >
        {/* Logo / Title */}
        <Link
          href="/"
          className="flex items-center px-3 py-2 transition-all duration-300 hover:scale-105"
        >
          <span className="text-lg font-bold bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500 bg-clip-text text-transparent transition-all duration-300">
            Netsepio Launchpad
          </span>
        </Link>

        {/* Center the nav items and add flex-grow for spacing */}
        <div className="flex-grow flex justify-center">
          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-2">
            {navLinks.map((link) => (
              <StarBorder
                key={link.href}
                as="div"
                color={isActivePath(link.href) ? "#ec4899" : "#a855f7"}
                speed={isActivePath(link.href) ? "3s" : "6s"}
                className="transition-all duration-300 hover:scale-105"
              >
                <Link
                  href={link.href}
                  className={`flex items-center gap-1 px-3 py-1.5 transition-all duration-300 ${
                    isActivePath(link.href)
                      ? "text-pink-300"
                      : "text-gray-300 hover:text-white"
                  }`}
                >
                  <span
                    className={`text-sm transition-transform duration-300 ${
                      isActivePath(link.href)
                        ? "animate-bounce"
                        : "group-hover:scale-110"
                    }`}
                  >
                    {link.icon}
                  </span>
                  <span className="font-medium text-sm">{link.label}</span>
                </Link>
              </StarBorder>
            ))}
          </div>
        </div>

        {/* Wallet Connect Button */}
        <div className="flex items-center">
          {isClient && <WalletMultiButton />}

          {/* Mobile menu button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {isMobileMenuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>
      </nav>

      {/* Mobile Navigation Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden fixed top-20 left-0 right-0 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700 z-40">
          <div className="px-4 py-2 space-y-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className={`block px-4 py-3 rounded-lg transition-colors ${
                  isActivePath(link.href)
                    ? "bg-purple-100 dark:bg-purple-900/50 text-purple-700 dark:text-purple-300"
                    : "text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800"
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className="text-lg">{link.icon}</span>
                  <div>
                    <div className="font-medium">{link.label}</div>
                    <div className="text-sm text-gray-500 dark:text-gray-400">
                      {link.description}
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}
    </>
  );
}
