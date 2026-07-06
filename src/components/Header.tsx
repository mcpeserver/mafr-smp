import React, { useState, useEffect } from "react";
import { siteConfig } from "../config/site";
import { Copy, Check, Menu, X, Globe, Sparkles } from "lucide-react";
import Logo from "./Logo";
import { motion } from "motion/react";
import { DevConfig } from "../App";

interface HeaderProps {
  onCopyIP: (ip: string, type: string) => void;
  copiedIP: string | null;
  devConfig?: DevConfig;
}

export default function Header({ onCopyIP, copiedIP, devConfig }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { name: "Beranda", href: "#beranda" },
    { name: "Dunia", href: "#dunia" },
    { name: "Peraturan", href: "#peraturan" },
    { name: "Staf", href: "#staf" },
    { name: "Toko Rank", href: "#toko" },
    { name: "Komunitas", href: "#komunitas" },
  ];

  return (
    <header className="fixed top-0 left-0 w-full z-50 transition-all duration-300">
      {/* Top Banner Watermark (RAN DEV) */}
      <motion.div
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="w-full bg-gradient-to-r from-cyber-purple via-black to-cyber-blue border-b border-cyber-purple/20 transition-all duration-300 px-4 py-1.5 md:py-1 text-center"
      >
        <div className={`max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-1 text-white font-mono tracking-wide ${
          isScrolled ? "text-[10px]" : "text-[11px] md:text-xs"
        } transition-all duration-300`}>
          {/* Developer Contact Info */}
          <div className="flex items-center gap-1.5 justify-center flex-wrap">
            <Sparkles className="w-3 h-3 text-cyber-blue animate-pulse shrink-0" />
            <span>Developed by <strong className="text-cyber-blue font-bold">{devConfig?.name || "Ran Dev"}</strong></span>
            <a
              href={`https://wa.me/${devConfig?.contact.whatsapp || "0895602592430"}`}
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-cyber-blue hover:text-cyber-blue transition duration-200 font-bold"
            >
              (WA: {devConfig?.contact.whatsapp || "0895602592430"})
            </a>
          </div>

          {/* Developer Community Name & Website */}
          <div className="flex items-center gap-1.5 justify-center flex-wrap">
            <span className="text-white/30 hidden md:inline">|</span>
            <span className="text-gray-400">Komunitas:</span>
            <a
              href={devConfig?.community.website || "https://community.randev.com"}
              target="_blank"
              rel="noopener noreferrer"
              className="text-pink-400 font-bold hover:text-pink-300 hover:underline transition duration-200"
            >
              {devConfig?.community.name || "Ran Dev Community"}
            </a>
            {devConfig?.community.discord && (
              <a
                href={devConfig.community.discord}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[9px] bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 px-1.5 py-0.2 rounded hover:bg-indigo-500/40"
              >
                Join Discord
              </a>
            )}
          </div>

          {/* Portfolio Website (View Other Server Websites) */}
          <div className="flex items-center gap-1.5 justify-center">
            <span className="text-white/30 hidden md:inline">|</span>
            <a
              href={devConfig?.website.portfolio || "https://sfl.gl/x2ic"}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 px-2 py-0.5 bg-white/10 hover:bg-white/20 rounded border border-white/15 text-cyber-blue font-bold text-[9px] md:text-[10px] tracking-tight transition duration-200"
              title="Lihat Website Server Lain"
            >
              <span>🔗 Lihat Website Lain</span>
            </a>
          </div>
        </div>
      </motion.div>

      {/* Main Header / Navbar */}
      <nav
        className={`w-full transition-all duration-300 border-b ${
          isScrolled
            ? "bg-black/95 border-cyber-purple/35 shadow-lg shadow-cyber-purple/10 py-2.5"
            : "bg-black/40 border-transparent py-4.5"
        } backdrop-blur-md`}
      >
        <div className="max-w-7xl mx-auto px-4 md:px-8 flex items-center justify-between">
          {/* Logo & Branding */}
          <a href="#beranda" className="flex items-center gap-3 group">
            <Logo className="w-10 h-10 transition duration-300 group-hover:scale-110" />
            <span className="font-display font-bold text-lg md:text-xl text-white tracking-wider">
              {siteConfig.name}
            </span>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8">
            <div className="flex items-center gap-6">
              {navItems.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className="font-sans text-sm font-medium text-gray-300 hover:text-cyber-blue transition duration-200 relative group py-1"
                >
                  {item.name}
                  <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-cyber-blue transition-all duration-300 group-hover:w-full" />
                </a>
              ))}
            </div>

            {/* Copy IP CTA Button */}
            <div className="flex items-center gap-3 pl-4 border-l border-white/10">
              <button
                onClick={() => onCopyIP(siteConfig.server.bedrock.ip, "Bedrock")}
                className="inline-flex items-center gap-1.5 px-4 py-2 bg-gradient-to-r from-cyber-purple/20 to-cyber-blue/20 hover:from-cyber-purple/40 hover:to-cyber-blue/40 text-xs text-white font-mono rounded-lg border border-cyber-blue/30 hover:border-cyber-blue transition duration-300 cursor-pointer"
              >
                <Globe className="w-3.5 h-3.5 text-cyber-blue" />
                <span>Copy IP Bedrock</span>
                {copiedIP === "Bedrock" ? (
                  <Check className="w-3.5 h-3.5 text-green-400" />
                ) : (
                  <Copy className="w-3.5 h-3.5 text-gray-400" />
                )}
              </button>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              onClick={() => onCopyIP(siteConfig.server.bedrock.ip, "Bedrock")}
              className="p-2 bg-cyber-purple/10 rounded-lg border border-cyber-purple/30 text-white"
              title="Copy IP"
            >
              {copiedIP === "Bedrock" ? <Check className="w-4 h-4 text-green-400" /> : <Copy className="w-4 h-4 text-gray-400" />}
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 bg-white/5 hover:bg-white/10 rounded-lg text-white transition cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="lg:hidden absolute top-[calc(100%)] left-0 w-full bg-black/95 border-b border-cyber-purple/20 backdrop-blur-lg animate-fade-in">
          <div className="flex flex-col gap-4 p-6">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="font-sans text-base font-medium text-gray-300 hover:text-cyber-blue transition py-2 border-b border-white/5"
              >
                {item.name}
              </a>
            ))}
            <div className="grid grid-cols-2 gap-3 pt-2">
              <button
                onClick={() => {
                  onCopyIP(siteConfig.server.bedrock.ip, "Bedrock");
                  setMobileMenuOpen(false);
                }}
                className="flex items-center justify-center gap-1.5 py-2.5 bg-cyber-blue/10 rounded-lg border border-cyber-blue/30 text-xs font-mono text-white"
              >
                <span>IP Bedrock</span>
                {copiedIP === "Bedrock" ? <Check className="w-3.5 h-3.5 text-green-400" /> : <Copy className="w-3.5 h-3.5 text-gray-400" />}
              </button>
              <button
                onClick={() => {
                  onCopyIP(siteConfig.server.java.ip, "Java");
                  setMobileMenuOpen(false);
                }}
                className="flex items-center justify-center gap-1.5 py-2.5 bg-cyber-purple/10 rounded-lg border border-cyber-purple/30 text-xs font-mono text-white"
              >
                <span>IP Java</span>
                {copiedIP === "Java" ? <Check className="w-3.5 h-3.5 text-green-400" /> : <Copy className="w-3.5 h-3.5 text-gray-400" />}
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
