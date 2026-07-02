import React, { useState, useEffect } from "react";
import { siteConfig } from "../config/site";
import { Copy, Check, Menu, X, Globe, Sparkles } from "lucide-react";
import Logo from "./Logo";
import { motion } from "motion/react";

interface HeaderProps {
  onCopyIP: (ip: string, type: string) => void;
  copiedIP: string | null;
}

export default function Header({ onCopyIP, copiedIP }: HeaderProps) {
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
        className="w-full bg-gradient-to-r from-cyber-purple via-black to-cyber-blue border-b border-cyber-purple/20 transition-all duration-300 px-4 text-center"
      >
        <div className={`max-w-7xl mx-auto flex items-center justify-center gap-2 text-white font-mono tracking-wide ${
          isScrolled ? "py-1 text-[10px]" : "py-2 text-xs md:text-sm"
        } transition-all duration-300`}>
          <Sparkles className="w-3.5 h-3.5 text-cyber-blue animate-pulse shrink-0" />
          <div className="flex flex-wrap items-center justify-center gap-1.5">
            <span>Developed by</span>
            <strong className="text-cyber-blue font-bold">{siteConfig.developer.name}</strong>
            <a
              href={`https://wa.me/${siteConfig.developer.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-cyber-blue hover:text-cyber-blue transition duration-200 font-bold"
            >
              (WhatsApp: {siteConfig.developer.whatsapp})
            </a>
            <span className="hidden sm:inline text-white/50">|</span>
            <span className="text-white/80 hidden md:inline">{siteConfig.developer.pitch}</span>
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
            <div>
              <div className="font-display font-bold text-lg md:text-xl text-white tracking-tight flex items-center gap-1.5">
                {siteConfig.name}
                <span className="inline-block w-2 h-2 rounded-full bg-green-500 animate-pulse" title="Server Online" />
              </div>
              <p className="text-[10px] text-cyber-blue font-mono uppercase tracking-widest leading-none">
                {siteConfig.server.type}
              </p>
            </div>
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
