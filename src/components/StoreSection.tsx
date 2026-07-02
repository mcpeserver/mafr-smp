import React from "react";
import { siteConfig } from "../config/site";
import { ShoppingBag, ChevronRight, Phone, MessageSquare, ShieldCheck, Sparkles } from "lucide-react";
import { motion } from "motion/react";

export default function StoreSection() {
  const getRankStyle = (name: string, index: number) => {
    const styles = [
      { color: "from-blue-500 to-indigo-600", border: "border-blue-500/30", text: "text-blue-400" },
      { color: "from-cyan-500 to-teal-500", border: "border-cyan-500/30", text: "text-cyan-400" },
      { color: "from-amber-500 to-orange-500", border: "border-amber-500/30", text: "text-amber-400" },
      { color: "from-cyber-purple to-pink-500", border: "border-cyber-purple/35", text: "text-cyber-purple" },
      { color: "from-yellow-400 to-amber-600", border: "border-yellow-400/35", text: "text-yellow-400", glow: true }
    ];
    // fallback or loop back if indices exceed
    return styles[index % styles.length];
  };

  const formatWhatsAppLink = (number: string) => {
    // Clean string to get only digits, and replace starting + with country code
    let cleaned = number.replace(/[^\d+]/g, "");
    if (cleaned.startsWith("+")) {
      cleaned = cleaned.substring(1);
    } else if (cleaned.startsWith("0")) {
      cleaned = "62" + cleaned.substring(1);
    }
    return `https://wa.me/${cleaned}?text=Halo%20Admin%20FATHUR%20STORE%2C%20saya%20tertarik%20untuk%20tanya-tanya%20dan%20order%20Rank%20di%20server%20MAFR%20SMP.`;
  };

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
    hidden: { opacity: 0, y: 15 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
  };

  return (
    <section id="toko" className="relative py-24 bg-black overflow-hidden border-t border-white/5">
      {/* Background glow filters */}
      <div className="absolute top-1/4 right-0 w-80 h-80 bg-cyber-blue/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 left-0 w-80 h-80 bg-cyber-purple/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 md:px-8 relative z-10">
        
        {/* Header Title */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1 text-xs text-cyber-purple tracking-widest uppercase font-mono mb-3 px-3 py-1 bg-cyber-purple/10 border border-cyber-purple/20 rounded-full">
            <ShoppingBag className="w-3.5 h-3.5 text-cyber-purple" />
            <span>Official Rank Store</span>
          </div>
          <h2 className="font-display font-extrabold text-3.5xl md:text-5xl text-white tracking-tight mb-4 uppercase">
            {siteConfig.store.name}
          </h2>
          <p className="text-gray-400 text-sm md:text-base font-sans">
            Dukung server MAFR SMP tetap hidup dengan meng-upgrade akun kamu ke tingkatan Rank Premium resmi yang eksklusif di bawah ini.
          </p>
        </div>

        {/* Central Display */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Rank Showcase */}
          <div className="lg:col-span-7 space-y-4">
            <h3 className="font-display font-bold text-lg text-white mb-2 tracking-wide uppercase flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-cyber-blue" />
              <span>Tingkatan Rank Resmi</span>
            </h3>

            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-100px" }}
              className="space-y-4"
            >
              {siteConfig.ranks.map((rank, idx) => {
                const style = getRankStyle(rank.name, idx);
                return (
                  <motion.div
                    key={rank.name}
                    variants={itemVariants}
                    whileHover={{ x: 6 }}
                    className={`p-6 rounded-2xl bg-dark-obsidian border flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-all duration-300 relative overflow-hidden ${style.border} ${
                      style.glow ? "glow-purple" : ""
                    }`}
                  >
                    {/* Glowing background stripes */}
                    <div className={`absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l ${style.color} opacity-5 -skew-x-12`} />

                    <div className="space-y-3 relative z-10">
                      <div className="flex items-center gap-3">
                        {/* Circle rank accent */}
                        <div className={`w-3 h-3 rounded-full bg-gradient-to-r ${style.color} shrink-0`} />
                        <span className={`font-display font-extrabold text-xl tracking-wider ${style.text}`}>
                          {rank.name}
                        </span>
                        <span className="text-xs font-mono font-bold bg-white/5 border border-white/10 px-2.5 py-0.5 rounded-md text-gray-300">
                          {rank.price}
                        </span>
                      </div>

                      {/* Features bullets */}
                      <div className="flex flex-wrap gap-1.5">
                        {rank.features.map((feature, fIdx) => (
                          <span key={fIdx} className="text-[10px] font-mono bg-black/40 text-gray-400 border border-white/5 px-2 py-0.5 rounded-md">
                            ✓ {feature}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Right hand pill indicator */}
                    <div className="flex items-center gap-2 self-end sm:self-center relative z-10">
                      <span className="text-[10px] font-mono text-gray-500 uppercase tracking-widest">
                        Official Tier
                      </span>
                      <ChevronRight className="w-4 h-4 text-gray-600" />
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>
          </div>

          {/* Right Column: Contact Purchase Card */}
          <div className="lg:col-span-5 h-full">
            <div className="glass-card rounded-3xl p-6 md:p-8 border-cyber-blue/30 shadow-2xl glow-blue flex flex-col justify-between h-full relative overflow-hidden">
              {/* Top background accent glow */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-cyber-blue/10 rounded-full blur-3xl pointer-events-none" />

              <div>
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-xl bg-cyber-blue/15 flex items-center justify-center border border-cyber-blue/30">
                    <Phone className="w-5 h-5 text-cyber-blue animate-pulse" />
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-base md:text-lg text-white">HUBUNGI FATHUR STORE</h4>
                    <p className="text-[10px] text-gray-500 font-mono tracking-widest uppercase">Direct Order Hub</p>
                  </div>
                </div>

                <p className="font-sans text-sm text-gray-400 leading-relaxed mb-6">
                  Untuk konsultasi mengenai benefit detail, sistem pendaftaran rank, ataupun proses upgrade akun, silakan hubungi kontak admin resmi kami secara langsung melalui tautan WhatsApp di bawah ini:
                </p>

                {/* Contacts Buttons */}
                <div className="space-y-3">
                  {siteConfig.store.contacts.map((contact, index) => (
                    <a
                      key={index}
                      href={formatWhatsAppLink(contact)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between p-4 bg-black hover:bg-cyber-blue/5 border border-white/5 hover:border-cyber-blue/40 rounded-xl transition-all duration-300 group cursor-pointer"
                    >
                      <div className="flex items-center gap-3">
                        <MessageSquare className="w-4 h-4 text-cyber-blue group-hover:scale-110 transition duration-200" />
                        <div>
                          <p className="text-xs text-gray-500 font-mono">ADMIN HUB #{index + 1}</p>
                          <p className="text-sm font-mono text-white font-bold">{contact}</p>
                        </div>
                      </div>
                      <div className="text-xs font-semibold text-cyber-blue flex items-center gap-1 opacity-80 group-hover:opacity-100 group-hover:translate-x-1 transition duration-200">
                        <span>Hubungi</span>
                        <ChevronRight className="w-3 h-3" />
                      </div>
                    </a>
                  ))}
                </div>
              </div>

              {/* End Store Note */}
              <div className="mt-8 p-4 rounded-xl bg-black/60 border border-cyber-purple/20 text-center">
                <span className="font-sans text-xs font-semibold text-purple-300 italic tracking-wide">
                  😹 {siteConfig.store.note}
                </span>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
