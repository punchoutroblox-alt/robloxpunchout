import React from "react";
import { motion } from "motion/react";
import { Award, Flame } from "lucide-react";

interface PageProps {
  lang: "KO" | "EN";
  t: (ko: string, en: string) => string;
}

export default function PunchOutLorePage({ lang, t }: PageProps) {
  return (
    <div className="py-20 max-w-4xl mx-auto px-4 select-none flex flex-col items-center justify-center min-h-[70vh] text-center relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.015)_0%,transparent_60%)] pointer-events-none" />

      {/* Top small header */}
      <span className="font-mono text-zinc-550 text-xs tracking-[0.54em] uppercase mb-10 flex items-center gap-1.5 justify-center">
        <Flame size={12} className="text-amber-500 animate-pulse" />
        {t("세계관 원론 가치관", "ARENA WORLD-BUILDING DECREE")}
      </span>

      {/* Central Super Massive text */}
      <div className="space-y-4 mb-12">
        <motion.h2
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2 }}
          className="font-bebas text-3xl sm:text-4xl text-zinc-500 tracking-[0.15em] italic uppercase"
        >
          THERE IS ONLY ONE RULE.
        </motion.h2>

        <motion.h1
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5, delay: 0.3 }}
          className="font-anton text-7xl sm:text-9xl text-white tracking-widest italic leading-none font-extrabold shadow-[0_0_80px_rgba(255,255,255,0.02)] uppercase"
        >
          PUNCH.
        </motion.h1>
      </div>

      {/* Narrative detail paragraph block */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.9 }}
        className="max-w-xl mx-auto space-y-6"
      >
        <p className="text-zinc-400 font-poppins text-xs sm:text-sm leading-relaxed">
          {t(
            "어떠한 비열한 무기류도, 마법적인 힘들도 이 아레나에 들어설 수 없습니다. 오직 파이터와 파이터의 심장 대지, 그리고 링 위의 타격 타이밍 주먹만이 유일한 질서이자 법칙입니다. 패배 시 뒤 공간으로 무너지는 넉백의 물리 수프만이 남을 뿐입니다.",
            "No guns. No swords. No super-powers. No artificial status buffs. Your gloved fists are the alpha and the omega. Step in with your timing reflexes, or prepare to be knocked back out of bounds."
          )}
        </p>
        <div className="w-12 h-px bg-zinc-800 mx-auto" />
      </motion.div>
    </div>
  );
}
