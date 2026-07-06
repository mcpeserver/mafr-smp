import React from "react";
import { siteConfig } from "../config/site";
import { ArrowUp, Sparkles, Phone, MessageCircle, ExternalLink, ShieldCheck } from "lucide-react";
import Logo from "./Logo";
import { DevConfig } from "../App";

interface FooterProps {
  devConfig?: DevConfig;
}

export default function Footer({ devConfig }: FooterProps) {
  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative bg-black border-t border-white/5 pt-16 pb-8 overflow-hidden">
      {/* Background radial highlight */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-40 bg-cyber-purple/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-12 gap-8 mb-12">
          {/* Logo & Description Column */}
          <div className="md:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <Logo className="w-12 h-12" />
              <div>
                <span className="font-display font-bold text-xl text-white tracking-tight">{siteConfig.name}</span>
                <p className="text-[10px] text-cyber-blue font-mono tracking-widest uppercase leading-none mt-1">
                  {siteConfig.server.type}
                </p>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed max-w-sm font-sans">
              Server Minecraft Survival Economy Java & Bedrock resmi milik komunitas MAFR SMP. Rasakan petualangan bertahan hidup dengan gameplay seru dan stabil.
            </p>
          </div>

          {/* Quick Links Column */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="text-sm font-display font-bold text-white uppercase tracking-widest">Akses Cepat</h4>
            <ul className="space-y-2.5 text-sm text-gray-400 font-sans">
              <li>
                <a href="#beranda" className="hover:text-cyber-blue transition duration-200">
                  Beranda Utama
                </a>
              </li>
              <li>
                <a href="#dunia" className="hover:text-cyber-blue transition duration-200">
                  Dunia Survival
                </a>
              </li>
              <li>
                <a href="#peraturan" className="hover:text-cyber-blue transition duration-200">
                  Aturan Resmi
                </a>
              </li>
              <li>
                <a href="#toko" className="hover:text-cyber-blue transition duration-200">
                  Fathur Store (Beli Rank)
                </a>
              </li>
            </ul>
          </div>

          {/* Developer Hub Column */}
          <div className="md:col-span-2 space-y-4">
            <h4 className="text-sm font-display font-bold text-white uppercase tracking-widest flex items-center gap-1.5">
              <span>Dev Hub</span>
            </h4>
            <ul className="space-y-2.5 text-sm text-gray-400 font-sans">
              <li>
                <a
                  href={devConfig?.community.website || "https://community.randev.com"}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-pink-400 transition duration-200 flex items-center gap-1"
                >
                  <span>{devConfig?.community.name || "Ran Dev Community"}</span>
                  <ExternalLink className="w-3 h-3 text-gray-600 shrink-0" />
                </a>
              </li>
              {devConfig?.community.discord && (
                <li>
                  <a
                    href={devConfig.community.discord}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-indigo-400 transition duration-200 flex items-center gap-1"
                  >
                    <span>Discord Dev</span>
                    <ExternalLink className="w-3 h-3 text-gray-600 shrink-0" />
                  </a>
                </li>
              )}
              <li>
                <a
                  href={devConfig?.website.portfolio || "https://sfl.gl/x2ic"}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-cyber-blue transition duration-200 flex items-center gap-1"
                  title="Portfolio Web Server Lain"
                >
                  <span>Website Lain</span>
                  <ExternalLink className="w-3 h-3 text-gray-600 shrink-0" />
                </a>
              </li>
            </ul>
          </div>

          {/* Developer Promo Contact Column */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="text-sm font-display font-bold text-white uppercase tracking-widest flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-cyber-blue" />
              <span>Jasa Pembuatan Web</span>
            </h4>
            <p className="text-xs text-gray-400 leading-relaxed font-sans">
              {siteConfig.developer.pitch} Hubungi pengembang untuk website interaktif, modern, dan high-performance.
            </p>
            <a
              href={`https://wa.me/${devConfig?.contact.whatsapp || "0895602592430"}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-cyber-blue/10 hover:bg-cyber-blue/20 text-xs font-mono text-cyber-blue rounded-lg border border-cyber-blue/20 transition duration-300"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>WhatsApp Dev: {devConfig?.contact.whatsapp || "0895602592430"}</span>
            </a>
          </div>
        </div>

        {/* Divider and Developer Watermark Block */}
        <div className="pt-8 mt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4 text-xs font-sans text-gray-500">
          
          {/* Main Developer Watermark as requested */}
          <div className="text-center md:text-left py-2 px-4 rounded bg-dark-obsidian border border-cyber-purple/20">
            <span className="text-gray-400 font-mono text-[11px]">
              Website dikembangkan oleh <a href={`https://wa.me/${devConfig?.contact.whatsapp || "0895602592430"}`} target="_blank" rel="noopener noreferrer" className="text-cyber-purple font-bold hover:underline">{devConfig?.name || "RAN DEV"} (WhatsApp: {devConfig?.contact.whatsapp || "0895602592430"})</a>
            </span>
          </div>

          {/* Copyright Section */}
          <div className="text-center md:text-right font-sans">
            <p>© {new Date().getFullYear()} MAFR SMP. All Rights Reserved.</p>
            <p className="text-[10px] text-gray-600 mt-0.5">Not an official Minecraft product. Not approved by or associated with Mojang or Microsoft.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
