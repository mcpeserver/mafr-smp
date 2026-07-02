import React from "react";
import { ShieldAlert, AlertTriangle, HelpCircle } from "lucide-react";
import { motion } from "motion/react";

export default function RulesSection() {
  const rules = [
    { text: "No 4no maupun yang berbau 4no", badge: "Keras" },
    { text: "No rusuh", badge: "Tertib" },
    { text: "No promosi server lain", badge: "Keras" },
    { text: "No spam chat", badge: "Tertib" },
    { text: "No cheat (jangan jadi pengecut 😹)", badge: "Penting", highlight: true },
    { text: "No sebar link kecuali grup resmi", badge: "Tertib" },
    { text: "No toxic", badge: "Tertib" },
    { text: "No sebar jasa apapun", badge: "Tertib" },
    { text: "No ngemis-ngemis minta gak dikasih marah-marah 😹", badge: "Moral" },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    show: { opacity: 1, x: 0, transition: { duration: 0.5, ease: "easeOut" } },
  };

  return (
    <section id="peraturan" className="relative py-24 bg-black overflow-hidden border-t border-white/5">
      {/* Background neon soft purple/violet glows */}
      <div className="absolute top-10 right-1/4 w-72 h-72 bg-cyber-purple/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 left-1/4 w-72 h-72 bg-cyber-blue/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 md:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-1 text-xs text-cyber-purple font-mono uppercase tracking-widest mb-3 px-3 py-1 bg-cyber-purple/10 border border-cyber-purple/20 rounded-full">
            <ShieldAlert className="w-3.5 h-3.5 text-cyber-purple" />
            <span>Server Regulations</span>
          </div>
          <h2 className="font-display font-extrabold text-3.5xl md:text-5xl text-white tracking-tight mb-4 uppercase">
            Peraturan <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyber-purple to-cyber-blue">Server</span>
          </h2>
          <p className="text-gray-400 text-sm md:text-base font-sans max-w-lg mx-auto">
            Demi kenyamanan bermain seluruh player di MAFR SMP, mohon patuhi seluruh aturan server resmi berikut secara tertib.
          </p>
        </div>

        {/* Security Rules Card */}
        <div className="bg-dark-obsidian/90 border border-cyber-purple/30 rounded-3xl p-6 md:p-10 shadow-2xl glow-purple relative overflow-hidden">
          {/* Subtle decoration lines representing cyber locks */}
          <div className="absolute top-0 left-0 w-1.5 h-full bg-gradient-to-b from-cyber-purple to-cyber-blue" />
          
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 rounded-lg bg-cyber-purple/15 flex items-center justify-center border border-cyber-purple/30">
              <ShieldAlert className="w-5 h-5 text-cyber-purple" />
            </div>
            <div>
              <h3 className="font-display font-bold text-lg md:text-xl text-white">PROKES BERMAIN DI SERVER</h3>
              <p className="text-xs text-gray-500 font-mono">BERLAKU UNTUK SEMUA PLAYER & STAFF</p>
            </div>
          </div>

          {/* Rules Grid List */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-1 md:grid-cols-2 gap-4"
          >
            {rules.map((rule, idx) => (
              <motion.div
                key={idx}
                variants={itemVariants}
                className={`p-3.5 rounded-xl border flex items-start gap-3 transition-all duration-200 ${
                  rule.highlight
                    ? "bg-cyber-purple/10 border-cyber-purple/50 text-cyber-purple"
                    : "bg-black/40 border-white/5 hover:border-cyber-purple/20 text-gray-300 hover:bg-black/60"
                }`}
              >
                <div className={`mt-0.5 w-5 h-5 rounded flex items-center justify-center text-xs font-bold font-mono shrink-0 ${
                  rule.highlight ? "bg-cyber-purple text-white" : "bg-white/5 text-gray-400"
                }`}>
                  ➔
                </div>
                <div className="font-sans text-sm md:text-sm font-medium leading-relaxed">
                  {rule.text}
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Rules Note */}
          <div className="mt-8 pt-6 border-t border-white/5 grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Note Xray */}
            <div className="p-4 rounded-2xl bg-black/50 border border-cyber-blue/20 flex flex-col justify-between">
              <div className="flex items-center gap-2 mb-2">
                <AlertTriangle className="w-4 h-4 text-cyber-blue shrink-0" />
                <span className="text-xs uppercase font-mono text-cyber-blue font-bold tracking-wider">Catatan Tambahan (Note)</span>
              </div>
              <p className="font-sans text-xs md:text-sm text-gray-300 leading-relaxed font-semibold italic">
                — boleh xray asal tidak ketahuan 😹
              </p>
            </div>

            {/* Note Group Chat */}
            <div className="p-4 rounded-2xl bg-black/50 border border-cyber-purple/20 flex flex-col justify-between">
              <div className="flex items-center gap-2 mb-2">
                <HelpCircle className="w-4 h-4 text-cyber-purple shrink-0" />
                <span className="text-xs uppercase font-mono text-cyber-purple font-bold tracking-wider">Metode Komunikasi</span>
              </div>
              <p className="font-sans text-xs md:text-sm text-gray-300 leading-relaxed font-semibold italic">
                — hanya grup chat
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
