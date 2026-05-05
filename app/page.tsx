"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";

// Page advances to /vendors on any click, logo does not animate
export default function Home() {
  const router = useRouter();
  const [fadeOut, setFadeOut] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleAnyClick = () => {
    if (!fadeOut) {
      setFadeOut(true);
      setTimeout(() => {
        router.push("/vendors");
      }, 500); // Match fade out
    }
  };

  return (
    <div
      ref={containerRef}
      onClick={handleAnyClick}
      className={`flex flex-col flex-1 items-center justify-center bg-black font-sans min-h-screen transition-opacity duration-500 relative overflow-hidden ${
        fadeOut ? "opacity-0" : "opacity-100"
      } cursor-pointer`}
      tabIndex={0}
      role="button"
      aria-label="Tap anywhere to start"
      onKeyDown={e => {
        if (e.key === "Enter" || e.key === " ") handleAnyClick();
      }}
    >
      {/* Soft wavy purple background animation */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-0 animate-waves"
        style={{
          background:
            "radial-gradient(ellipse 65% 55% at 50% 12%, rgba(168,85,247,0.18) 0%, rgba(120,63,255,0.11) 48%, rgba(63,16,116,0.04) 100%)",
          mixBlendMode: "lighten",
        }}
      />
      <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-center py-32 px-4 bg-black z-10">
        <Image
          className="mb-14"
          src="/elevationlogo.png"
          alt="Elevation Logo"
          width={350}
          height={75}
          priority
        />
        <h1 className="text-5xl font-bold text-purple-500 mb-10 text-center select-none drop-shadow-md animate-pulse-smooth">
          Tap to Start
        </h1>
      </main>
      {/* Extra: Add keyframes for animation with a style jsx global block */}
      <style jsx global>{`
        @keyframes pulse-smooth {
          0%, 100% { text-shadow: 0 0 12px #a855f7, 0 0 0px #fff;}
          50% { text-shadow: 0 0 32px #a855f7, 0 0 4px #fff;}
        }
        @keyframes waves {
          0% { filter: blur(0px) brightness(1) hue-rotate(0deg);}
          50% { filter: blur(8px) brightness(1.04) hue-rotate(-12deg);}
          100% { filter: blur(0px) brightness(1) hue-rotate(0deg);}
        }
        .animate-pulse-smooth { animation: pulse-smooth 2.5s ease-in-out infinite; }
        .animate-waves { animation: waves 12s ease-in-out infinite; }
      `}</style>
    </div>
  );
}
