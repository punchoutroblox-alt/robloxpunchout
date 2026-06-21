import React, { useState } from "react";
import { motion } from "motion/react";
import { Shield } from "lucide-react";

interface PageProps {
  lang: "KO" | "EN";
  t: (ko: string, en: string) => string;
}

export default function PunchCounterPage({ lang, t }: PageProps) {
  const [punches, setPunches] = useState(0);

  const handlePunch = () => {
    setPunches(punches + 1);
  };

  return (
    <div className="py-12 max-w-4xl mx-auto px-4 select-none animate-fadeIn">
      {/* Page Header */}
      <div className="mb-12 text-center">
        <span className="font-mono text-xs text-zinc-500 tracking-[0.4em] block uppercase mb-2">
          {t("13 / 아레나 누적 타격 계수 통계", "13 / GLOBAL STATISTICS TRANSMISSIONS")}
        </span>
        <h1 className="font-bebas text-5xl sm:text-6xl tracking-widest text-white uppercase italic font-black">
          PUNCH COUNTER
        </h1>
        <div className="w-16 h-1 bg-white mx-auto mt-4" />
        <p className="text-zinc-400 font-poppins text-xs sm:text-sm max-w-lg mx-auto mt-4 leading-relaxed">
          {t(
            "출공 아레나 서버의 실시간 물리 판정 타율 누적 기점입니다. 출시 후 실제 전지 구리 전조가 활성화되어 전 세계 파이터들의 통합 통계가 수렴됩니다.",
            "Visual telemetric dashboard displaying global punch strikes captured across live server instances."
          )}
        </p>
      </div>

      <div className="bg-[#050505] border border-white/5 rounded-lg p-10 text-center max-w-md mx-auto flex flex-col items-center justify-center">
        <span className="font-mono text-[9px] text-zinc-500 tracking-[0.25em] uppercase block mb-4">
          GLOBAL ACCUMULATION STATUS
        </span>

        {punches === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="py-12"
          >
            <div className="text-zinc-600 font-mono text-xs tracking-widest uppercase mb-6 animate-pulse">
              Awaiting First Punch...
            </div>
            
            <button
              onClick={handlePunch}
              className="size-20 rounded-full bg-white/5 border border-white/10 hover:border-white/30 text-2xl flex items-center justify-center cursor-pointer transition-colors hover:bg-white/10"
            >
              🥊
            </button>
            <span className="text-[10px] text-zinc-500 font-mono block mt-4 uppercase">
              {t("마우스로 샌드백을 치면 집계가 개시됩니다.", "Tap the glove above to init prototype local logs")}
            </span>
          </motion.div>
        ) : (
          <motion.div
            initial={{ scale: 0.95 }}
            animate={{ scale: 1 }}
            className="py-10"
          >
            <span className="font-bebas text-6xl text-white block tracking-normal tabular-nums animate-pulse leading-none mb-3">
              {punches.toLocaleString()}
            </span>
            <span className="font-mono text-[9px] text-amber-500 tracking-[0.3em] uppercase block mb-8">
              LOCAL STRIKES DISPATCHED
            </span>

            <button
              onClick={handlePunch}
              className="size-24 rounded-full bg-[#111] border border-zinc-700 hover:border-amber-500 hover:scale-105 active:scale-95 text-3xl flex items-center justify-center cursor-pointer transition-all duration-100 shadow-[0_0_20px_rgba(245,158,11,0.05)] mx-auto font-poppins"
            >
              🤜💥
            </button>
            <span className="text-[10px] text-zinc-550 font-mono block mt-6 uppercase">
              {t("강력한 콤프 타격 가속 중", "Accellerating kinetic energy vectors")}
            </span>
          </motion.div>
        )}
      </div>
    </div>
  );
}
