import React from "react";
import { siteConfig } from "../config/site";
import { Copy, Check, Sparkles, ShoppingBag, Terminal, Globe, ChevronDown } from "lucide-react";
import { motion } from "motion/react";
import Logo from "./Logo";

interface HeroProps {
  onCopyIP: (ip: string, type: string) => void;
  copiedIP: string | null;
}

export default function Hero({ onCopyIP, copiedIP }: HeroProps) {
  return (
    <section
      id="beranda"
      className="relative min-h-screen flex items-center justify-center pt-32 pb-20 overflow-hidden bg-black"
    >
      {/* Background Image with Cinematic Overlays */}
      <div className="absolute inset-0 z-0">
        <img
          src="/hero-bg.jpg"
          alt="Minecraft World Background"
          className="w-full h-full object-cover opacity-35 filter brightness-50"
          onError={(e) => {
            const img = e.currentTarget;
            if (!img.src.endsWith("/hero-bg.webp")) {
              img.src = "/hero-bg.webp";
            }
          }}
          referrerPolicy="no-referrer"
        />
        {/* Gradients to blend background into pure black */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-transparent to-black" />
        <div className="absolute inset-0 bg-radial-gradient from-transparent via-black/40 to-black" />
        
        {/* Soft Neon Electric Glowing Orbs */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyber-purple/10 rounded-full blur-3xl animate-pulse duration-[6000ms]" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyber-blue/10 rounded-full blur-3xl animate-pulse duration-[8000ms]" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 md:px-8 text-center flex flex-col items-center">
        {/* Floating Logo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative mb-6"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-cyber-purple to-cyber-blue rounded-full blur-2xl opacity-40 animate-pulse" />
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
            className="relative"
          >
            <Logo className="w-36 h-36 md:w-44 md:h-44" />
          </motion.div>
        </motion.div>

        {/* Server Creation Info */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="inline-flex items-center gap-2 px-3 py-1 bg-cyber-purple/15 border border-cyber-purple/30 rounded-full text-xs font-mono text-cyber-violet/90 mb-4 tracking-wider"
        >
          <Sparkles className="w-3.5 h-3.5 text-cyber-blue" />
          <span>Server Dibuat: {siteConfig.createdAt}</span>
        </motion.div>

        {/* Title */}
        <motion.h1
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="font-display font-extrabold text-5xl md:text-7xl text-white tracking-tight leading-tight mb-2 uppercase"
        >
          MAFR <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyber-blue via-cyber-violet to-cyber-purple text-glow-purple">SMP</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-lg md:text-2xl text-gray-300 font-sans tracking-wide max-w-2xl mb-8"
        >
          {siteConfig.server.type} <span className="text-green-400 animate-pulse">🟢 ONLINE</span>
        </motion.p>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-sm md:text-base text-gray-400 max-w-xl mb-10 leading-relaxed font-sans"
        >
          {siteConfig.description} Server Minecraft premium yang menggabungkan keseruan bertahan hidup (survival) dengan fitur ekonomi yang dinamis, arena PvP, dan area AFK modern.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="flex flex-col sm:flex-row gap-4 mb-14 w-full sm:w-auto"
        >
          {/* Scroll to Store button */}
          <a
            href="#toko"
            className="flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-cyber-purple via-cyber-violet to-cyber-blue hover:from-cyber-purple hover:to-cyber-blue text-white font-sans font-semibold rounded-xl text-sm transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer glow-purple"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>Hubungi Fathur Store</span>
          </a>

          {/* Quick Copy IP Action */}
          <button
            onClick={() => onCopyIP(siteConfig.server.bedrock.ip, "Bedrock")}
            className="flex items-center justify-center gap-2 px-8 py-4 bg-black border border-cyber-blue/30 hover:border-cyber-blue text-white font-sans font-semibold rounded-xl text-sm transition-all duration-300 hover:bg-cyber-blue/5 active:scale-95 cursor-pointer"
          >
            <Globe className="w-4 h-4 text-cyber-blue" />
            <span>Salin IP Bedrock (HP)</span>
            {copiedIP === "Bedrock" ? <Check className="w-4 h-4 text-green-400" /> : <Copy className="w-4 h-4 text-gray-400" />}
          </button>
        </motion.div>

        {/* Server IP Info Cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.7 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full max-w-3xl"
        >
          {/* Bedrock Card */}
          <div className="glass-card-blue glow-blue rounded-xl p-5 text-left flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-[10px] uppercase tracking-widest font-mono text-cyber-blue font-bold px-2 py-0.5 bg-cyber-blue/10 rounded">
                  Bedrock (HP / Win10)
                </span>
                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              </div>
              <div className="space-y-1">
                <div className="text-xs text-gray-500 font-mono">SERVER IP:</div>
                <div className="text-base font-mono text-white select-all font-bold">{siteConfig.server.bedrock.ip}</div>
              </div>
              <div className="mt-3 space-y-1">
                <div className="text-xs text-gray-500 font-mono">PORT:</div>
                <div className="text-base font-mono text-white select-all font-bold">{siteConfig.server.bedrock.port}</div>
              </div>
            </div>
            <button
              onClick={() => onCopyIP(siteConfig.server.bedrock.ip, "Bedrock")}
              className="mt-4 flex items-center justify-center gap-1.5 w-full py-2 bg-cyber-blue/5 hover:bg-cyber-blue/10 border border-cyber-blue/20 hover:border-cyber-blue/40 rounded-lg text-xs font-mono text-cyber-blue transition cursor-pointer"
            >
              <Copy className="w-3.5 h-3.5" />
              <span>{copiedIP === "Bedrock" ? "Tersalin!" : "Salin IP & Port Bedrock"}</span>
            </button>
          </div>

          {/* Java Card */}
          <div className="glass-card glow-purple rounded-xl p-5 text-left flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-[10px] uppercase tracking-widest font-mono text-cyber-purple font-bold px-2 py-0.5 bg-cyber-purple/10 rounded">
                  Java Edition (PC)
                </span>
                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              </div>
              <div className="space-y-1">
                <div className="text-xs text-gray-500 font-mono">SERVER IP / ADDRESS:</div>
                <div className="text-base font-mono text-white select-all font-bold">{siteConfig.server.java.ip}</div>
              </div>
              <div className="mt-3 text-xs text-gray-500 font-sans leading-tight">
                Gunakan IP di atas langsung pada multiplayer server list di Minecraft Java Edition Anda.
              </div>
            </div>
            <button
              onClick={() => onCopyIP(siteConfig.server.java.ip, "Java")}
              className="mt-4 flex items-center justify-center gap-1.5 w-full py-2 bg-cyber-purple/5 hover:bg-cyber-purple/10 border border-cyber-purple/20 hover:border-cyber-purple/40 rounded-lg text-xs font-mono text-cyber-purple transition cursor-pointer"
            >
              <Copy className="w-3.5 h-3.5" />
              <span>{copiedIP === "Java" ? "Tersalin!" : "Salin IP Java"}</span>
            </button>
          </div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          className="mt-16 text-gray-500 flex flex-col items-center gap-1.5 cursor-pointer text-xs uppercase font-mono tracking-widest hover:text-cyber-blue transition"
          onClick={() => {
            document.getElementById("dunia")?.scrollIntoView({ behavior: "smooth" });
          }}
        >
          <span>Scroll ke Bawah</span>
          <ChevronDown className="w-4 h-4 text-cyber-blue" />
        </motion.div>
      </div>
    </section>
  );
}
