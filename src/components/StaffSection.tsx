import React from "react";
import { siteConfig } from "../config/site";
import { Crown, Wrench, Shield, UserCheck, ShieldCheck } from "lucide-react";
import { motion } from "motion/react";

export default function StaffSection() {
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.95, y: 20 },
    show: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
  };

  return (
    <section id="staf" className="relative py-24 bg-dark-velvet overflow-hidden border-t border-white/5">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-cyber-purple/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1 text-xs text-cyber-blue font-mono uppercase tracking-widest mb-3 px-3 py-1 bg-cyber-blue/10 border border-cyber-blue/20 rounded-full">
            <ShieldCheck className="w-3.5 h-3.5 text-cyber-blue" />
            <span>Server Management</span>
          </div>
          <h2 className="font-display font-extrabold text-3.5xl md:text-5xl text-white tracking-tight mb-4 uppercase">
            Struktur <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyber-blue to-cyber-purple">Tim Server</span>
          </h2>
          <p className="text-gray-400 text-sm md:text-base font-sans">
            Tim pengelola profesional yang berdedikasi menjaga kestabilan, keamanan, dan menghadirkan pembaruan terbaik di MAFR SMP.
          </p>
        </div>

        {/* Staff Layout: Grid of Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {/* Owner Card (1st item) */}
          <motion.div
            variants={itemVariants}
            whileHover={{ y: -6 }}
            className="glass-card rounded-2xl p-6 text-center border-cyber-purple/35 glow-purple flex flex-col justify-between relative overflow-hidden"
          >
            {/* Owner specific badge background glow */}
            <div className="absolute -top-16 -left-16 w-32 h-32 bg-cyber-purple/10 rounded-full blur-2xl" />

            <div className="relative z-10">
              {/* Owner Icon Container */}
              <div className="mx-auto w-16 h-16 rounded-full bg-gradient-to-tr from-cyber-purple to-cyber-blue flex items-center justify-center mb-4 border-2 border-cyber-purple">
                <Crown className="w-8 h-8 text-white animate-bounce duration-[3000ms]" />
              </div>

              {/* Tag/Role */}
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 bg-cyber-purple/20 text-cyber-purple border border-cyber-purple/30 rounded-full text-xs font-mono font-bold uppercase tracking-wider mb-3">
                👑 OWNER
              </span>

              {/* Title & IG Name */}
              <h3 className="font-display font-extrabold text-xl text-white leading-tight">
                {siteConfig.staff.owner.name}
              </h3>
              <p className="text-xs text-gray-400 font-mono mt-1">
                IGN: <span className="text-cyber-blue font-bold">{siteConfig.staff.owner.ingame}</span>
              </p>
            </div>

            {/* Divider and Pitch */}
            <div className="mt-6 pt-4 border-t border-white/5 text-xs font-sans text-gray-500 leading-relaxed">
              Pengembang utama server, pemilik resmi Fathur Store, dan pengambil keputusan tertinggi.
            </div>
          </motion.div>

          {/* Admin Cards (2nd to 4th item) */}
          {siteConfig.staff.admin.map((admin, idx) => (
            <motion.div
              key={admin.name}
              variants={itemVariants}
              whileHover={{ y: -6 }}
              className="glass-card rounded-2xl p-6 text-center hover:border-cyber-blue/35 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                {/* Admin Icon Container */}
                <div className="mx-auto w-16 h-16 rounded-full bg-black flex items-center justify-center mb-4 border border-white/10 group-hover:border-cyber-blue/30">
                  <Wrench className="w-6 h-6 text-cyber-blue" />
                </div>

                {/* Tag/Role */}
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 bg-cyber-blue/15 text-cyber-blue border border-cyber-blue/30 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider mb-3">
                  🛠️ {admin.role}
                </span>

                {/* Title */}
                <h3 className="font-display font-extrabold text-xl text-white leading-tight">
                  {admin.name}
                </h3>
                <p className="text-xs text-gray-500 font-mono mt-1 uppercase tracking-widest">
                  Official Admin
                </p>
              </div>

              {/* Divider and Pitch */}
              <div className="mt-6 pt-4 border-t border-white/5 text-xs font-sans text-gray-500 leading-relaxed">
                {admin.role === "Administrasi"
                  ? "Mengatur jalannya kelancaran administrasi server, komunitas grup, dan pelayanan komplain."
                  : "Mengurus sistem inti server Minecraft, perawatan database, dan memelihara kestabilan world."}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
