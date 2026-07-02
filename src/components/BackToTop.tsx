import React from "react";
import { ArrowUp } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface BackToTopProps {
  show: boolean;
  onClick: () => void;
}

export default function BackToTop({ show, onClick }: BackToTopProps) {
  return (
    <AnimatePresence>
      {show && (
        <motion.button
          initial={{ opacity: 0, scale: 0.8, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.8, y: 20 }}
          onClick={onClick}
          className="fixed bottom-6 right-6 z-40 p-3.5 bg-gradient-to-tr from-cyber-purple to-cyber-blue hover:from-cyber-purple hover:to-cyber-blue text-white rounded-xl shadow-lg border border-cyber-purple/30 hover:border-cyber-blue transition duration-300 hover:scale-110 active:scale-95 cursor-pointer glow-purple"
          title="Kembali Ke Atas"
        >
          <ArrowUp className="w-5 h-5" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
