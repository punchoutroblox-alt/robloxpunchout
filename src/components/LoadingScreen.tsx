import { useState, useEffect } from "react";
import { motion } from "motion/react";
import Logo from "./Logo";

interface LoadingScreenProps {
  onLoadingComplete: () => void;
}

export default function LoadingScreen({ onLoadingComplete }: LoadingScreenProps) {
  const [progress, setProgress] = useState(0);
  const [isZooming, setIsZooming] = useState(false);

  useEffect(() => {
    // Lock body-level scroll to ensure absolute focus during entry
    document.body.style.overflow = "hidden";
    document.body.style.height = "100%";
    document.documentElement.style.overflow = "hidden";
    document.documentElement.style.height = "100%";
    
    const startTime = Date.now();
    const duration = 2200; // 2.2 Seconds duration to reach 100% (Guaranteed at least 2 seconds)

    const timer = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const pct = Math.min(Math.floor((elapsed / duration) * 100), 100);
      setProgress(pct);

      if (pct >= 100) {
        clearInterval(timer);
        // Post 100% completion: Wait 250 milliseconds for impact, then start the zoom-out/fade-out transitions
        setTimeout(() => {
          setIsZooming(true);
        }, 250);
      }
    }, 30);

    return () => {
      clearInterval(timer);
      document.body.style.overflow = "auto";
      document.body.style.height = "auto";
      document.documentElement.style.overflow = "auto";
      document.documentElement.style.height = "auto";
    };
  }, []);

  return (
    <motion.div
      id="loading-screen"
      initial={{ opacity: 1 }}
      animate={{ 
        opacity: isZooming ? 0 : 1 
      }}
      transition={{ 
        duration: 0.8, 
        ease: [0.16, 1, 0.3, 1] // Beautiful cinematic cubic cubic-bezier
      }}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        zIndex: 999999,
        pointerEvents: isZooming ? "none" : "auto",
      }}
      className="bg-[#000000] flex flex-col items-center justify-center p-4 select-none"
      onAnimationComplete={() => {
        // Only trigger completion once the exit animation ends
        if (isZooming) {
          // Explicitly restore document accessibility styles
          document.body.style.overflow = "auto";
          document.body.style.height = "auto";
          document.documentElement.style.overflow = "auto";
          document.documentElement.style.height = "auto";
          
          onLoadingComplete();
          
          // Physically remove this loading screen from the viewport DOM
          const el = document.getElementById("loading-screen");
          if (el) {
            el.remove();
          }
          console.log("Site Ready");
        }
      }}
    >
      <div className="flex flex-col items-center max-w-md w-full text-center">
        {/* Logo with scaling-up zoom-out animation post-completion */}
        <motion.div
          animate={{ 
            scale: isZooming ? 6.5 : 1,
            opacity: isZooming ? 0 : 1,
            filter: isZooming ? "blur(4px)" : "blur(0px)"
          }}
          transition={{ 
            duration: 0.8,
            ease: [0.7, 0, 0.84, 0] // Accelerates quickly on escape
          }}
          className="mb-8"
        >
          <Logo className="h-24 sm:h-32" />
        </motion.div>

        {/* Loading details wrapped in distinct typography */}
        <motion.div
          animate={{ 
            opacity: isZooming ? 0 : 1,
            y: isZooming ? 20 : 0
          }}
          transition={{ duration: 0.5 }}
          className="space-y-4"
        >
          <span className="font-mono text-[9px] tracking-[0.4em] text-zinc-500 block uppercase font-bold">
            ESTABLISHING COGNITIVE CONNECTIVITY...
          </span>

          <div className="font-bebas text-3xl tracking-[0.25em] italic text-white animate-pulse">
            LOADING...
          </div>

          {/* Smooth custom-styled progress strip */}
          <div className="w-56 h-[4px] bg-zinc-900 mx-auto mt-4 rounded-full overflow-hidden relative border border-white/5">
            <motion.div
              className="h-full bg-white rounded-full shadow-[0_0_12px_#fff]"
              style={{ width: `${progress}%` }}
              transition={{ ease: "easeOut" }}
            />
          </div>

          {/* Clean numeric progress indicator */}
          <div className="text-sm font-mono tracking-widest text-[#999999] mt-2 font-black">
            {progress}%
          </div>
        </motion.div>
      </div>

      {/* Persistent immersive watermark branding aligned with the main workspace rules */}
      <div className="absolute bottom-8 font-mono text-[9px] tracking-[0.3em] text-zinc-700 uppercase">
        © 2027 PUNCH OUT | EARLY ACCESS PROGRAM
      </div>
    </motion.div>
  );
}
