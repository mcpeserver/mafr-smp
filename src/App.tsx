import React, { useState, useEffect } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import ServerInfo from "./components/ServerInfo";
import WorldSection from "./components/WorldSection";
import RulesSection from "./components/RulesSection";
import StaffSection from "./components/StaffSection";
import StoreSection from "./components/StoreSection";
import SocialSection from "./components/SocialSection";
import Footer from "./components/Footer";
import ScrollProgress from "./components/ScrollProgress";
import BackToTop from "./components/BackToTop";
import { Check } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export interface DevConfig {
  name: string;
  contact: {
    phone: string;
    whatsapp: string;
  };
  community: {
    name: string;
    website: string;
    discord: string;
  };
  website: {
    portfolio: string;
  };
}

export default function App() {
  const [copiedIP, setCopiedIP] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [devConfig, setDevConfig] = useState<DevConfig>({
    name: "Ran Dev",
    contact: {
      phone: "0895602592430",
      whatsapp: "0895602592430"
    },
    community: {
      name: "Ran Dev Community",
      website: "https://community.randev.com",
      discord: "https://discord.gg/9KUN2byKRM"
    },
    website: {
      portfolio: "https://sfl.gl/x2ic"
    }
  });

  // Fetch Developer configuration from API endpoint
  useEffect(() => {
    fetch("https://raw.githubusercontent.com/mcpeserver/MyAPI/main/config.json")
      .then((res) => {
        if (!res.ok) throw new Error("Network response error");
        return res.json();
      })
      .then((data) => {
        if (data && data.name) {
          setDevConfig(data);
        }
      })
      .catch((err) => {
        console.warn("Using default static developer config fallback:", err);
      });
  }, []);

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
      <ScrollProgress progress={scrollProgress} />

      {/* Header component */}
      <Header onCopyIP={handleCopyIP} copiedIP={copiedIP} devConfig={devConfig} />

      {/* Main content sections */}
      <main className="flex-grow">
        <Hero onCopyIP={handleCopyIP} copiedIP={copiedIP} />
        <ServerInfo onCopyIP={handleCopyIP} copiedIP={copiedIP} />
        <WorldSection />
        <RulesSection />
        <StaffSection />
        <StoreSection />
        <SocialSection />
      </main>

      {/* Footer component */}
      <Footer devConfig={devConfig} />

      {/* Floating Action: Scroll Back To Top Button */}
      <BackToTop show={showScrollTop} onClick={handleScrollToTop} />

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
