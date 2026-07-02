import React, { useState, useEffect } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import WorldSection from "./components/WorldSection";
import RulesSection from "./components/RulesSection";
import StaffSection from "./components/StaffSection";
import StoreSection from "./components/StoreSection";
import SocialSection from "./components/SocialSection";
import Footer from "./components/Footer";
import { ArrowUp, Check, Info } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function App() {
  const [copiedIP, setCopiedIP] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  // Monitor scroll for Scroll Progress and Back-to-Top visibility
  useEffect(() => {
    const handleScroll = () => {
      // Back to top button visibility threshold
      setShowScrollTop(window.scrollY > 400);

      // Scroll progress percentage calculation
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        setScrollProgress((window.scrollY / totalHeight) * 100);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Handle IP copy to clipboard action with toast
  const handleCopyIP = (ip: string, type: string) => {
    navigator.clipboard.writeText(ip).then(
      () => {
        setCopiedIP(type);
        setToastMessage(`IP Server ${type} (${ip}) berhasil disalin ke clipboard! 🎮`);

        // Reset after 3 seconds
        setTimeout(() => {
          setCopiedIP(null);
        }, 3000);

        setTimeout(() => {
          setToastMessage(null);
        }, 4000);
      },
      (err) => {
        console.error("Gagal menyalin IP: ", err);
      }
    );
  };

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-black text-gray-100 flex flex-col font-sans">
      
      {/* Scroll Progress Bar at the very top */}
      <div 
        className="fixed top-0 left-0 h-1 bg-gradient-to-r from-cyber-blue via-cyber-purple to-pink-500 z-[100] transition-all duration-100"
        style={{ width: `${scrollProgress}%` }}
      />

      {/* Header component */}
      <Header onCopyIP={handleCopyIP} copiedIP={copiedIP} />

      {/* Main content sections */}
      <main className="flex-grow">
        <Hero onCopyIP={handleCopyIP} copiedIP={copiedIP} />
        <WorldSection />
        <RulesSection />
        <StaffSection />
        <StoreSection />
        <SocialSection />
      </main>

      {/* Footer component */}
      <Footer />

      {/* Floating Action: Scroll Back To Top Button */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            onClick={handleScrollToTop}
            className="fixed bottom-6 right-6 z-40 p-3.5 bg-gradient-to-tr from-cyber-purple to-cyber-blue hover:from-cyber-purple hover:to-cyber-blue text-white rounded-xl shadow-lg border border-cyber-purple/30 hover:border-cyber-blue transition duration-300 hover:scale-110 active:scale-95 cursor-pointer glow-purple"
            title="Kembali Ke Atas"
          >
            <ArrowUp className="w-5 h-5" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Toast Notification for Success Copied IP */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 50, x: "-50%" }}
            animate={{ opacity: 1, y: 0, x: "-50%" }}
            exit={{ opacity: 0, y: 20, x: "-50%" }}
            className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 px-6 py-4 bg-dark-obsidian border border-green-500/30 rounded-2xl shadow-[0_0_30px_rgba(34,197,94,0.15)] flex items-center gap-3.5 max-w-md w-[90%] md:w-auto"
          >
            <div className="w-8 h-8 rounded-full bg-green-500/20 flex items-center justify-center shrink-0 border border-green-500/40">
              <Check className="w-4 h-4 text-green-400" />
            </div>
            <div className="flex-grow text-left">
              <p className="text-xs text-gray-400 font-mono font-bold uppercase tracking-wider leading-none mb-0.5">Berhasil Menyalin</p>
              <p className="text-sm font-semibold text-white font-sans leading-tight">{toastMessage}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
