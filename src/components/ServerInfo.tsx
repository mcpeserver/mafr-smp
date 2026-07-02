import React, { useState } from "react";
import { siteConfig } from "../config/site";
import { Copy, Check, Monitor, Smartphone, Terminal, Sparkles } from "lucide-react";
import { motion } from "motion/react";

interface ServerInfoProps {
  onCopyIP: (ip: string, type: string) => void;
  copiedIP: string | null;
}

export default function ServerInfo({ onCopyIP, copiedIP }: ServerInfoProps) {
  return (
    <section id="informasi-server" className="relative py-24 px-4 md:px-8 bg-black overflow-hidden select-none">
      {/* Background Decorative Glow Layers */}
      <div className="absolute top-1/4 left-1/12 w-96 h-96 bg-cyber-purple/10 rounded-full blur-[120px]" />
      <div className="absolute bottom-1/4 right-1/12 w-96 h-96 bg-cyber-blue/10 rounded-full blur-[120px]" />

      <div className="max-w-6xl mx-auto relative z-10">
        
        {/* Header Title with Subtitle */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-cyber-purple/10 border border-cyber-purple/30 rounded-full text-xs font-mono text-cyber-purple tracking-widest uppercase mb-4 shadow-[0_0_15px_rgba(189,0,255,0.15)]">
            <Sparkles className="w-3.5 h-3.5 animate-pulse" />
            <span>Koneksi Resmi</span>
          </div>
          <h2 className="font-display font-bold text-3xl md:text-5xl text-white tracking-tight mb-4">
            Akses Masuk <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyber-purple to-cyber-blue drop-shadow-[0_0_15px_rgba(0,240,255,0.3)]">Server Resmi</span>
          </h2>
          <p className="text-gray-400 max-w-lg mx-auto text-sm md:text-base">
            Gunakan alamat IP di bawah ini untuk bergabung ke dalam dunia {siteConfig.server.type} kami yang seru dan menantang.
          </p>
        </div>

        {/* Server Cards Grid */}
        <div className="grid md:grid-cols-2 gap-8 items-stretch">
          
          {/* Java Edition Card */}
          <motion.div
            initial={{ opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="group relative flex flex-col justify-between p-8 bg-dark-obsidian/40 backdrop-blur-xl rounded-3xl border border-white/5 hover:border-cyber-purple/40 transition-all duration-500 overflow-hidden shadow-2xl"
          >
            {/* Corner Decorative Hover Light */}
            <div className="absolute -top-12 -left-12 w-24 h-24 bg-cyber-purple/20 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-700" />
            <div className="absolute inset-0 bg-gradient-to-br from-cyber-purple/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

            <div className="relative z-10 space-y-6">
              {/* Card Header */}
              <div className="flex items-center justify-between">
                <div className="p-3.5 bg-cyber-purple/10 border border-cyber-purple/20 rounded-2xl text-cyber-purple shadow-[0_0_15px_rgba(189,0,255,0.1)]">
                  <Monitor className="w-7 h-7" />
                </div>
                <span className="text-[10px] font-mono font-bold tracking-widest text-cyber-purple bg-cyber-purple/10 px-3 py-1 rounded-full uppercase border border-cyber-purple/20 shadow-inner">
                  Java Edition
                </span>
              </div>

              {/* Card Title & Desc */}
              <div>
                <h3 className="font-display font-bold text-2xl text-white mb-2 tracking-tight">Koneksi PC & Laptop</h3>
                <p className="text-gray-400 text-sm leading-relaxed">
                  Versi Java disarankan menggunakan versi Minecraft terbaru untuk performa grafis, kestabilan, dan pengalaman bermain terbaik.
                </p>
              </div>

              {/* IP Information Box */}
              <div className="p-5 bg-black/60 rounded-2xl border border-white/5 space-y-1.5 shadow-inner">
                <p className="text-[10px] font-mono text-gray-500 uppercase tracking-widest leading-none">Alamat Server (IP)</p>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-base md:text-lg text-white font-semibold tracking-wide">
                    {siteConfig.server.java.ip}
                  </span>
                </div>
              </div>
            </div>

            {/* Copy Button */}
            <div className="relative z-10 mt-8">
              <button
                onClick={() => onCopyIP(siteConfig.server.java.ip, "Java")}
                className="w-full flex items-center justify-center gap-2.5 py-4 px-6 bg-gradient-to-r from-cyber-purple/20 to-cyber-purple/5 border border-cyber-purple/30 rounded-2xl font-mono text-xs text-white font-bold tracking-wider hover:from-cyber-purple hover:to-cyber-purple hover:shadow-[0_0_25px_rgba(189,0,255,0.4)] transition-all duration-300 hover:scale-[1.02] active:scale-95 cursor-pointer"
              >
                {copiedIP === "Java" ? (
                  <>
                    <Check className="w-4 h-4 text-green-400" />
                    <span className="text-green-400">IP JAVA DISALIN!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" />
                    <span>SALIN ALAMAT IP JAVA</span>
                  </>
                )}
              </button>
            </div>
          </motion.div>

          {/* Bedrock Edition Card */}
          <motion.div
            initial={{ opacity: 0, x: 25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="group relative flex flex-col justify-between p-8 bg-dark-obsidian/40 backdrop-blur-xl rounded-3xl border border-white/5 hover:border-cyber-blue/40 transition-all duration-500 overflow-hidden shadow-2xl"
          >
            {/* Corner Decorative Hover Light */}
            <div className="absolute -top-12 -left-12 w-24 h-24 bg-cyber-blue/20 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-700" />
            <div className="absolute inset-0 bg-gradient-to-br from-cyber-blue/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

            <div className="relative z-10 space-y-6">
              {/* Card Header */}
              <div className="flex items-center justify-between">
                <div className="p-3.5 bg-cyber-blue/10 border border-cyber-blue/20 rounded-2xl text-cyber-blue shadow-[0_0_15px_rgba(0,240,255,0.1)]">
                  <Smartphone className="w-7 h-7" />
                </div>
                <span className="text-[10px] font-mono font-bold tracking-widest text-cyber-blue bg-cyber-blue/10 px-3 py-1 rounded-full uppercase border border-cyber-blue/20 shadow-inner">
                  Bedrock Edition
                </span>
              </div>

              {/* Card Title & Desc */}
              <div>
                <h3 className="font-display font-bold text-2xl text-white mb-2 tracking-tight">Koneksi HP, iPad & Console</h3>
                <p className="text-gray-400 text-sm leading-relaxed">
                  Bermain dari HP Android, iOS, Nintendo Switch, PS4/PS5, atau Xbox dengan lancar melalui koneksi IP Bedrock khusus.
                </p>
              </div>

              {/* IP Information Box */}
              <div className="grid grid-cols-5 gap-3">
                <div className="col-span-3 p-5 bg-black/60 rounded-2xl border border-white/5 space-y-1.5 shadow-inner">
                  <p className="text-[10px] font-mono text-gray-500 uppercase tracking-widest leading-none">Alamat IP</p>
                  <span className="font-mono text-sm md:text-base text-white font-semibold tracking-wide block truncate">
                    {siteConfig.server.bedrock.ip}
                  </span>
                </div>
                <div className="col-span-2 p-5 bg-black/60 rounded-2xl border border-white/5 space-y-1.5 shadow-inner text-center">
                  <p className="text-[10px] font-mono text-gray-500 uppercase tracking-widest leading-none">Port</p>
                  <span className="font-mono text-sm md:text-base text-cyber-blue font-bold tracking-wide block">
                    {siteConfig.server.bedrock.port}
                  </span>
                </div>
              </div>
            </div>

            {/* Copy Button */}
            <div className="relative z-10 mt-8">
              <button
                onClick={() => onCopyIP(`${siteConfig.server.bedrock.ip}:${siteConfig.server.bedrock.port}`, "Bedrock")}
                className="w-full flex items-center justify-center gap-2.5 py-4 px-6 bg-gradient-to-r from-cyber-blue/20 to-cyber-blue/5 border border-cyber-blue/30 rounded-2xl font-mono text-xs text-white font-bold tracking-wider hover:from-cyber-blue hover:to-cyber-blue hover:shadow-[0_0_25px_rgba(0,240,255,0.4)] transition-all duration-300 hover:scale-[1.02] active:scale-95 cursor-pointer"
              >
                {copiedIP === "Bedrock" ? (
                  <>
                    <Check className="w-4 h-4 text-green-400" />
                    <span className="text-green-400">IP BEDROCK DISALIN!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" />
                    <span>SALIN IP & PORT BEDROCK</span>
                  </>
                )}
              </button>
            </div>
          </motion.div>

        </div>

        {/* Extra Information Notice */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-12 p-6 bg-dark-obsidian/30 border border-white/5 rounded-2xl flex flex-col md:flex-row items-center gap-4 text-center md:text-left justify-center md:justify-start"
        >
          <div className="p-2.5 bg-cyber-blue/10 border border-cyber-blue/20 rounded-xl text-cyber-blue shrink-0">
            <Terminal className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xs text-gray-300 leading-relaxed">
              <span className="font-semibold text-white font-mono uppercase tracking-wider mr-1 text-cyber-blue">Catatan Koneksi:</span>
              Server ini mendukung teknologi multi-platform, yang memungkinkan pemain Minecraft Java (PC) dan Minecraft Bedrock (HP/PE) bermain bersama secara real-time di satu dunia survival.
            </p>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
