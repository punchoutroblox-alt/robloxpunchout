import React from "react";
import { motion } from "motion/react";
import { Award, Mail, Quote, ShieldAlert, Heart } from "lucide-react";

interface PageProps {
  lang: "KO" | "EN";
  t: (ko: string, en: string) => string;
}

export default function FounderMessagePage({ lang, t }: PageProps) {
  return (
    <div className="py-12 max-w-3xl mx-auto px-4 select-none animate-fadeIn">
      {/* Page Title */}
      <div className="mb-12 text-center">
        <span className="font-mono text-xs text-amber-500/80 tracking-[0.4em] block uppercase mb-2 font-black">
          {t("특별 수신 일류 통제관의 편지", "SPECIAL CORRESPONDENCE / 2027")}
        </span>
        <h1 className="font-bebas text-5xl sm:text-6xl tracking-widest text-white uppercase italic">
          MESSAGE FROM THE FOUNDER
        </h1>
        <div className="w-16 h-1 bg-amber-500/50 mx-auto mt-4" />
      </div>

      {/* Luxury Msg Card Container with Gold Accents */}
      <motion.div
        initial={{ opacity: 0, scale: 0.98, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="relative bg-gradient-to-b from-[#0e0e0e] to-[#040404] border border-amber-900/30 rounded-lg p-8 sm:p-12 shadow-[0_12px_40px_rgba(0,0,0,0.6)] overflow-hidden"
      >
        {/* Subtle radial golden glow styling in the top right corner */}
        <div className="absolute -top-24 -right-24 w-48 h-48 bg-amber-500/[0.04] rounded-full blur-3xl pointer-events-none" />
        
        {/* Decorative corner borders */}
        <div className="absolute top-4 left-4 w-4 h-4 border-t-2 border-l-2 border-amber-500/15" />
        <div className="absolute top-4 right-4 w-4 h-4 border-t-2 border-r-2 border-amber-500/15" />
        <div className="absolute bottom-4 left-4 w-4 h-4 border-b-2 border-l-2 border-amber-500/15" />
        <div className="absolute bottom-4 right-4 w-4 h-4 border-b-2 border-r-2 border-amber-500/15" />

        {/* Outer Brand Letterhead Header */}
        <div className="flex justify-between items-center border-b border-amber-900/15 pb-6 mb-8 text-[9px] font-mono tracking-widest text-zinc-550 uppercase">
          <span>SENDER: PARK GON YAG</span>
          <span className="text-amber-500/80 font-black">PUNCH OUT CORE STAGE</span>
        </div>

        {/* Letter Contents */}
        <div className="space-y-6 text-zinc-300 font-poppins text-[15px] sm:text-[17px] leading-relaxed max-w-2xl mx-auto italic text-left">
          <p className="not-italic font-bebas text-2xl sm:text-3xl text-white tracking-widest leading-none mb-4">
            Hello,
          </p>

          <p className="not-italic font-bebas text-xl sm:text-2xl text-amber-500/90 tracking-widest leading-none mb-6">
            I'm PARK GON YAG.
          </p>

          <p>
            {t(
              "PUNCH OUT의 공식 홈페이지에 방문해 주셔서 진심으로 고개 숙여 감사드립니다.",
              "Thank you for visiting the official website of Punch Out."
            )}
          </p>

          <p>
            {t(
              "저희가 품은 원대한 제작 목표는 단 한 가지뿐입니다.",
              "Our goal is simple."
            )}
          </p>

          <p className="text-white font-semibold font-sans not-italic">
            {t(
              "누구나 아무런 억지 없이 순수하게 게임 자체의 참된 맛과 콤보 격타를 누릴 수 있는, 극도로 재미난 맨주먹 액션 전장을 완성해 내는 것입니다.",
              "Create a fun fighting game that anyone can enjoy."
            )}
          </p>

          {/* Core high-contrast highlighted list matching request */}
          <div className="py-4 my-4 border-y border-amber-900/10 space-y-2 text-center not-italic">
            <span className="font-bebas text-2xl sm:text-3xl block text-white tracking-[0.25em] skew-x-[-6deg]">
              NO GUNS
            </span>
            <span className="font-bebas text-2xl sm:text-3xl block text-amber-500/90 tracking-[0.25em] skew-x-[-6deg]">
              NO POWERS
            </span>
            <span className="font-bebas text-2xl sm:text-3xl block text-white tracking-[0.25em] skew-x-[-6deg]">
              JUST FISTS
            </span>
          </div>

          <p className="text-amber-500/80 font-bold not-italic font-bebas text-xl sm:text-2xl tracking-[0.15em] text-center mt-6">
            See you in 2027.
          </p>

          <div className="pt-8 border-t border-amber-900/15 flex items-center justify-between not-italic">
            <div className="flex items-center gap-2">
              <Heart size={14} className="text-amber-500/40" />
              <span className="text-[10px] font-mono text-zinc-550 uppercase tracking-wider">
                Founder, Owner & Game Producer
              </span>
            </div>
            <span className="font-bebas text-xl text-white tracking-widest italic scale-y-95">
              GON YAG PARK
            </span>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
