import React from "react";
import { siteConfig } from "../config/site";
import { Pickaxe, Gem, Swords, Sparkles, Compass } from "lucide-react";
import { motion } from "motion/react";

export default function WorldSection() {
  const getIcon = (name: string) => {
    switch (name) {
      case "Survival":
        return <Pickaxe className="w-8 h-8 text-cyber-blue" />;
      case "AFK Coins":
        return <Gem className="w-8 h-8 text-cyber-purple" />;
      case "PVP Arena":
        return <Swords className="w-8 h-8 text-rose-500" />;
      default:
        return <Compass className="w-8 h-8 text-white" />;
    }
  };

  const getDescriptions = (name: string) => {
    switch (name) {
      case "Survival":
        return "Tempat bertahan hidup bersama teman-teman, mengumpulkan sumber daya alam, berdagang, dan membangun kerajaan atau kastil megah impianmu.";
      case "AFK Coins":
        return "Area khusus yang didesain untuk bersantai sambil mengumpulkan AFK Coins secara otomatis tanpa perlu repot, yang nantinya bisa ditukarkan dengan item keren.";
      case "PVP Arena":
        return "Tempat bertarung dan membuktikan kekuatan tempurmu melawan pemain lain. Tunjukkan ketangkasan bertarung, taktik, dan kuasai papan peringkat.";
      default:
        return "";
    }
  };

  const getGlowStyle = (name: string) => {
    switch (name) {
      case "Survival":
        return "hover:border-cyber-blue/50 hover:shadow-[0_0_30px_rgba(0,240,255,0.15)]";
      case "AFK Coins":
        return "hover:border-cyber-purple/50 hover:shadow-[0_0_30px_rgba(189,0,255,0.15)]";
      case "PVP Arena":
        return "hover:border-rose-500/50 hover:shadow-[0_0_30px_rgba(244,63,94,0.15)]";
      default:
        return "";
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
  };

  return (
    <section id="dunia" className="relative py-24 bg-dark-velvet overflow-hidden border-t border-white/5">
      {/* Background soft glowing highlights */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-80 h-80 bg-cyber-blue/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-80 h-80 bg-cyber-purple/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
        
        {/* Header Title */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1 text-xs text-cyber-blue font-mono uppercase tracking-widest mb-3 px-3 py-1 bg-cyber-blue/10 border border-cyber-blue/20 rounded-full">
            <Compass className="w-3.5 h-3.5" />
            <span>Worlds Explorer</span>
          </div>
          <h2 className="font-display font-extrabold text-3.5xl md:text-5xl text-white tracking-tight mb-4 uppercase">
            Dunia <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyber-blue to-cyber-purple">Tersedia</span>
          </h2>
          <p className="text-gray-400 text-sm md:text-base font-sans">
            Jelajahi berbagai dunia dan area interaktif menarik yang dirancang khusus untuk memaksimalkan petualanganmu di MAFR SMP.
          </p>
        </div>

        {/* Worlds Grid List */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8"
        >
          {siteConfig.server.worlds.map((world, idx) => (
            <motion.div
              key={world.name}
              variants={itemVariants}
              whileHover={{ y: -6 }}
              className={`glass-card rounded-2xl p-8 text-left transition-all duration-300 relative group flex flex-col justify-between overflow-hidden ${getGlowStyle(
                world.name
              )}`}
            >
              {/* Corner soft accent gradient */}
              <div className="absolute -top-12 -right-12 w-24 h-24 bg-white/5 rounded-full blur-2xl group-hover:bg-white/10 transition duration-300" />

              <div>
                {/* Icon Container */}
                <div className="w-16 h-16 rounded-xl bg-black border border-white/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  {getIcon(world.name)}
                </div>

                {/* World Title */}
                <h3 className="font-display font-bold text-2xl text-white mb-4 flex items-center gap-2">
                  <span>World {world.name}</span>
                  {world.name === "Survival" && (
                    <span className="text-xs font-mono font-bold bg-cyber-blue/10 text-cyber-blue px-2 py-0.5 rounded uppercase">Main</span>
                  )}
                </h3>

                {/* World Description */}
                <p className="text-gray-400 text-sm font-sans leading-relaxed mb-6">
                  {getDescriptions(world.name)}
                </p>
              </div>

              {/* Bottom Feature Pill/Badge */}
              <div className="pt-4 border-t border-white/5 flex items-center justify-between text-xs font-mono">
                <span className="text-gray-500">Status Dunia:</span>
                <span className="text-green-400 font-bold flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-ping" />
                  ONLINE & SIAP
                </span>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
