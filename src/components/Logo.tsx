import React from "react";

interface LogoProps {
  className?: string;
  subTextClassName?: string;
  showSubText?: boolean;
}

export default function Logo({ className = "h-16", subTextClassName = "text-xs", showSubText = false }: LogoProps) {
  return (
    <div className="flex flex-col items-center justify-center select-none cursor-default">
      {/* 
        PRECISE VECTOR TRANSLATION OF THE UPLOADED LOGO:
        - Italicized/skewed sports-style lettering.
        - "PUNCH" prominent on the top row.
        - "OUT" offset on the bottom row.
        - Horizontal high-speed racing wind streaks cutting to the left of P and OUT.
        - Crisp pure white branding.
      */}
      <div className={`relative flex items-center justify-center ${className} aspect-[450/180]`}>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 450 180"
          className="w-full h-full text-white fill-current"
          style={{ overflow: "visible" }}
        >
          <g transform="skewX(-15) translate(15, 0)">
            {/* Speed Lines for PUNCH (y range roughly 25 to 80) */}
            <line x1="5" y1="35" x2="80" y2="35" stroke="currentColor" strokeWidth="2" opacity="0.65" />
            <line x1="45" y1="44" x2="90" y2="44" stroke="currentColor" strokeWidth="1.2" opacity="0.4" />
            <line x1="-15" y1="52" x2="75" y2="52" stroke="currentColor" strokeWidth="3" opacity="0.85" />
            <line x1="20" y1="60" x2="85" y2="60" stroke="currentColor" strokeWidth="1.5" opacity="0.5" />
            <line x1="35" y1="69" x2="95" y2="69" stroke="currentColor" strokeWidth="2.5" opacity="0.7" />
            <line x1="10" y1="77" x2="82" y2="77" stroke="currentColor" strokeWidth="1" opacity="0.4" />

            {/* Main "PUNCH" Text */}
            <text
              x="105"
              y="78"
              fontFamily="'Anton', 'Bebas Neue', sans-serif"
              fontSize="85"
              fontWeight="900"
              fill="currentColor"
              letterSpacing="3"
            >
              PUNCH
            </text>

            {/* Speed Lines for OUT (y range roughly 95 to 155) */}
            <line x1="120" y1="110" x2="230" y2="110" stroke="currentColor" strokeWidth="2" opacity="0.6" />
            <line x1="160" y1="120" x2="238" y2="120" stroke="currentColor" strokeWidth="1" opacity="0.4" />
            <line x1="95" y1="129" x2="225" y2="129" stroke="currentColor" strokeWidth="3" opacity="0.8" />
            <line x1="135" y1="138" x2="242" y2="138" stroke="currentColor" strokeWidth="1.2" opacity="0.5" />
            <line x1="175" y1="147" x2="248" y2="147" stroke="currentColor" strokeWidth="2" opacity="0.7" />
            <line x1="145" y1="155" x2="235" y2="155" stroke="currentColor" strokeWidth="0.8" opacity="0.4" />

            {/* Main "OUT" Text */}
            <text
              x="260"
              y="155"
              fontFamily="'Anton', 'Bebas Neue', sans-serif"
              fontSize="75"
              fontWeight="900"
              fill="currentColor"
              letterSpacing="3"
            >
              OUT
            </text>
          </g>
        </svg>
      </div>
      
      {showSubText && (
        <div className={`mt-3 font-mono tracking-[0.4em] text-[#8a8a8a] text-center uppercase font-bold ${subTextClassName}`}>
          PUNCH HARD, PUNCH OUT.
        </div>
      )}
    </div>
  );
}
