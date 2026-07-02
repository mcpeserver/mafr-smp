import React, { useState } from "react";

interface LogoProps {
  className?: string;
}

export default function Logo({ className = "w-10 h-10" }: LogoProps) {
  const [imageError, setImageError] = useState(false);

  // Fallback high-fidelity glowing SVG representation of 'MS'
  const fallbackSvg = (
    <svg
      viewBox="0 0 100 100"
      className={`${className} filter drop-shadow-[0_0_8px_rgba(189,0,255,0.6)]`}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="ms-gradient" x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#bd00ff" /> {/* Cyber Purple */}
          <stop offset="50%" stopColor="#8b5cf6" /> {/* Violet */}
          <stop offset="100%" stopColor="#00f0ff" /> {/* Electric Blue */}
        </linearGradient>
        <filter id="glow-filter" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="4" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Futuristic Orbit/Tech Lines */}
      <circle
        cx="50"
        cy="50"
        r="44"
        stroke="url(#ms-gradient)"
        strokeWidth="1.5"
        strokeDasharray="5 10 15 5"
        opacity="0.2"
        className="animate-spin"
        style={{ transformOrigin: "50% 50%", animationDuration: "15s" }}
      />
      <circle
        cx="50"
        cy="50"
        r="40"
        stroke="url(#ms-gradient)"
        strokeWidth="1"
        strokeDasharray="4 8"
        opacity="0.15"
        className="animate-spin"
        style={{ transformOrigin: "50% 50%", animationDuration: "8s", animationDirection: "reverse" }}
      />

      {/* Cybernetic background hexagon points */}
      <polygon
        points="50,14 81,32 81,68 50,86 19,68 19,32"
        stroke="url(#ms-gradient)"
        strokeWidth="1"
        opacity="0.1"
      />

      {/* Sharp Dynamic 'M' element */}
      <path
        d="M22,70 L34,26 L48,55 L42,67 L34,48 L28,70 Z"
        fill="url(#ms-gradient)"
        filter="url(#glow-filter)"
        opacity="0.95"
      />

      {/* Sharp Dynamic 'S' element (overlapping symmetrically) */}
      <path
        d="M44,32 C44,25 50,20 58,20 C66,20 72,25 72,32 C72,38 67,41 62,43 L54,46 C48,48 44,52 44,58 C44,65 50,70 58,70 C68,70 74,64 74,56 L64,56 C64,60 61,62 58,62 C54,62 52,60 52,57 C52,53 56,51 61,49 L69,46 C75,44 79,39 79,32 C79,22 71,14 59,14 C48,14 42,22 42,32 Z"
        fill="url(#ms-gradient)"
        filter="url(#glow-filter)"
        opacity="0.95"
      />

      {/* Center energy core dot */}
      <circle
        cx="50"
        cy="50"
        r="2.5"
        fill="#00f0ff"
        filter="url(#glow-filter)"
        className="animate-ping"
        style={{ animationDuration: "2s" }}
      />
    </svg>
  );

  if (imageError) {
    return fallbackSvg;
  }

  return (
    <div className="relative inline-block">
      {/* Dual source logo checking */}
      <img
        src="/logo.jpg"
        alt="MAFR SMP"
        className={`${className} object-contain select-none transition-transform duration-300`}
        onError={() => {
          // If logo.jpg fails, let's try logo.png as last resort, then switch to SVG
          const imgElement = document.getElementById("main-logo") as HTMLImageElement;
          if (imgElement && !imgElement.src.endsWith("/logo.png")) {
            imgElement.src = "/logo.png";
          } else {
            setImageError(true);
          }
        }}
        id="main-logo"
        referrerPolicy="no-referrer"
      />
    </div>
  );
}
