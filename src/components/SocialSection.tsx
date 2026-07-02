import React from "react";
import { siteConfig } from "../config/site";
import { MessageSquare, Users, Video, ExternalLink, ArrowRight } from "lucide-react";
import { motion } from "motion/react";

export default function SocialSection() {
  const socials = [
    {
      name: "Discord Server",
      desc: "Gabung ke server Discord resmi kami untuk mengobrol santai bersama komunitas, mendapatkan update berita terkini, dan mengajukan tiket bantuan.",
      icon: <MessageSquare className="w-8 h-8 text-[#5865F2]" />,
      link: siteConfig.links.discord,
      btnText: "Join Discord Server",
      color: "hover:border-[#5865F2]/40 hover:shadow-[0_0_30px_rgba(88,101,242,0.15)]",
      badge: "Discord Community",
      badgeColor: "bg-[#5865F2]/10 text-[#5865F2] border-[#5865F2]/20"
    },
    {
      name: "Grup WhatsApp Resmi",
      desc: "Masuk ke grup WhatsApp utama MAFR SMP untuk bertukar informasi server secara instan, berdiskusi dengan sesama player, serta mengobrol dengan admin.",
      icon: <Users className="w-8 h-8 text-[#25D366]" />,
      link: siteConfig.links.whatsappGroup,
      btnText: "Join WhatsApp Group",
      color: "hover:border-[#25D366]/40 hover:shadow-[0_0_30px_rgba(37,211,102,0.15)]",
      badge: "WhatsApp Group",
      badgeColor: "bg-[#25D366]/10 text-[#25D366] border-[#25D366]/20"
    },
    {
      name: "Tiktok Official",
      desc: "Follow akun TikTok resmi kami untuk melihat cuplikan video seru gameplay, cuplikan konten event menarik, dan video tutorial seputar MAFR SMP.",
      icon: <Video className="w-8 h-8 text-[#FE2C55]" />,
      link: siteConfig.links.tiktok,
      btnText: "Follow @mafrsmpid",
      color: "hover:border-[#FE2C55]/40 hover:shadow-[0_0_30px_rgba(254,44,85,0.15)]",
      badge: "TikTok Server",
      badgeColor: "bg-[#FE2C55]/10 text-[#FE2C55] border-[#FE2C55]/20"
    }
  ];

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
    hidden: { opacity: 0, y: 25 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
  };

  return (
    <section id="komunitas" className="relative py-24 bg-dark-velvet overflow-hidden border-t border-white/5">
      {/* Background radial effects */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-72 h-72 bg-cyber-blue/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-72 h-72 bg-cyber-purple/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1 text-xs text-cyber-blue font-mono uppercase tracking-widest mb-3 px-3 py-1 bg-cyber-blue/10 border border-cyber-blue/20 rounded-full">
            <Users className="w-3.5 h-3.5 text-cyber-blue" />
            <span>Community Center</span>
          </div>
          <h2 className="font-display font-extrabold text-3.5xl md:text-5xl text-white tracking-tight mb-4 uppercase">
            Hub <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyber-blue to-cyber-purple">Komunitas</span>
          </h2>
          <p className="text-gray-400 text-sm md:text-base font-sans">
            Mari bergabung dalam kemeriahan dan kekompakan komunitas kami di berbagai platform sosial media resmi MAFR SMP.
          </p>
        </div>

        {/* Communities Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8"
        >
          {socials.map((social) => (
            <motion.div
              key={social.name}
              variants={itemVariants}
              whileHover={{ y: -6 }}
              className={`glass-card rounded-2xl p-7 flex flex-col justify-between overflow-hidden transition-all duration-300 relative group ${social.color}`}
            >
              {/* Top corner highlight */}
              <div className="absolute -top-12 -right-12 w-24 h-24 bg-white/5 rounded-full blur-2xl pointer-events-none" />

              <div>
                {/* Header Badge */}
                <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-mono font-bold uppercase border mb-5 ${social.badgeColor}`}>
                  {social.badge}
                </span>

                {/* Icon & Name */}
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-14 h-14 rounded-xl bg-black border border-white/5 flex items-center justify-center group-hover:scale-115 transition duration-300">
                    {social.icon}
                  </div>
                  <h3 className="font-display font-bold text-xl text-white group-hover:text-cyber-blue transition duration-200">
                    {social.name}
                  </h3>
                </div>

                {/* Description */}
                <p className="text-gray-400 text-sm font-sans leading-relaxed mb-8">
                  {social.desc}
                </p>
              </div>

              {/* Action Button */}
              <a
                href={social.link}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 w-full py-3 bg-black hover:bg-white/5 border border-white/10 hover:border-white/20 text-white text-sm font-sans font-semibold rounded-xl transition duration-200 group-hover:translate-y-0 cursor-pointer"
              >
                <span>{social.btnText}</span>
                <ExternalLink className="w-4 h-4 text-gray-500 group-hover:text-white transition duration-200" />
              </a>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
