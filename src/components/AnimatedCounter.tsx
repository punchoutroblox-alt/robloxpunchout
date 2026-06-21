import { useState, useEffect } from "react";

interface AnimatedCounterProps {
  target: number;
  suffix?: string;
  duration?: number;
}

export default function AnimatedCounter({ target, suffix = "", duration = 1500 }: AnimatedCounterProps) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    let startTimestamp: number | null = null;
    
    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const elapsed = timestamp - startTimestamp;
      const progress = Math.min(elapsed / duration, 1); // Clamp progression to 1
      
      // Easing out quadratic curves for professional slow downs
      const easeProgress = progress * (2 - progress);
      
      setValue(Math.floor(easeProgress * target));
      
      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        setValue(target); // Force precision target clamp
      }
    };
    
    requestAnimationFrame(step);
  }, [target, duration]);

  return (
    <span>
      {value.toLocaleString()}
      {suffix}
    </span>
  );
}
