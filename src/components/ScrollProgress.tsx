import React from "react";

interface ScrollProgressProps {
  progress: number;
}

export default function ScrollProgress({ progress }: ScrollProgressProps) {
  return (
    <div 
      className="fixed top-0 left-0 h-1 bg-gradient-to-r from-cyber-blue via-cyber-purple to-pink-500 z-[100] transition-all duration-100"
      style={{ width: `${progress}%` }}
    />
  );
}
