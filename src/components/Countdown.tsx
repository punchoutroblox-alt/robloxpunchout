import { useState, useEffect } from "react";
import { motion } from "motion/react";

export default function Countdown() {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });

  useEffect(() => {
    // Define exact release day target (January 1, 2027)
    const targetDate = new Date("2027-01-01T00:00:00Z").getTime();

    const calculateTime = () => {
      const difference = targetDate - Date.now();
      
      if (difference <= 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        return;
      }

      const days = Math.floor(difference / (1000 * 60 * 60 * 24));
      const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((difference % (1000 * 60)) / 1000);

      setTimeLeft({ days, hours, minutes, seconds });
    };

    calculateTime();
    const interval = setInterval(calculateTime, 1000);

    return () => clearInterval(interval);
  }, []);

  const timeBlocks = [
    { label: "DAYS", value: timeLeft.days },
    { label: "HOURS", value: timeLeft.hours },
    { label: "MINUTES", value: timeLeft.minutes },
    { label: "SECONDS", value: timeLeft.seconds }
  ];

  return (
    <div className="flex flex-col items-center justify-center p-6 bg-[#030303] border-y border-white/5 relative overflow-hidden">
      {/* Background Grid Accent */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#080808_1px,transparent_1px),linear-gradient(to_bottom,#080808_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-30 select-nonepointer-events-none"></div>

      <div className="relative z-10 text-center max-w-4xl mx-auto py-10">
        <span className="font-mono text-xs text-[#8a8a8a] tracking-[0.4em] uppercase block mb-3">
          GLOBAL COMPETITIVE LAUNCH
        </span>
        <h2 className="font-bebas text-4xl sm:text-5xl md:text-6xl tracking-widest text-white mb-8">
          COMING 2027
        </h2>

        {/* Countdown Grid Container */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 px-4 w-full max-w-3xl mx-auto">
          {timeBlocks.map((block, index) => (
            <div
              key={block.label}
              className="relative bg-[#0c0c0c] border border-white/10 rounded-sm p-4 sm:p-6 flex flex-col items-center justify-center overflow-hidden shadow-2xl group transition-all duration-300 hover:border-white/30"
            >
              {/* Card Divider Line (Sports flip-style card) */}
              <div className="absolute left-0 right-0 top-1/2 h-[1px] bg-black/40 z-10 w-full"></div>

              {/* Shimmer metallic reflection */}
              <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-transparent transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>

              <span className="font-bebas text-4xl sm:text-5xl md:text-6xl text-white font-bold tracking-wider leading-none select-none relative z-10">
                {String(block.value).padStart(2, "0")}
              </span>
              
              <span className="font-mono text-[9px] sm:text-xs text-[#666] tracking-[0.2em] font-semibold mt-3 select-none relative z-10">
                {block.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
