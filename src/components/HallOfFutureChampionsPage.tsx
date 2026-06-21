import React from "react";
import { motion } from "motion/react";
import { Award, Trophy, Sparkles } from "lucide-react";

interface PageProps {
  lang: "KO" | "EN";
  t: (ko: string, en: string) => string;
}

export default function HallOfFutureChampionsPage({ lang, t }: PageProps) {
  return (
    <div className="py-12 max-w-4xl mx-auto px-4 select-none animate-fadeIn">
      {/* Page Header */}
      <div className="mb-12 text-center">
        <span className="font-mono text-xs text-zinc-500 tracking-[0.4em] block uppercase mb-2">
          {t("07 / 미래 파이터 명예 축적고", "07 / FUTURE HALL OF GLORY")}
        </span>
        <h1 className="font-bebas text-5xl sm:text-6xl tracking-widest text-white uppercase italic">
          HALL OF FUTURE CHAMPIONS
        </h1>
        <div className="w-16 h-1 bg-white mx-auto mt-4" />
        <p className="text-zinc-400 font-poppins text-xs sm:text-sm max-w-lg mx-auto mt-4 leading-relaxed">
          {t(
            "2027년 출시 이후 아레나 링 위의 역전 파이트에서 압도적인 주먹으로 전조를 장식할 최강위 랭커들의 요람이 될 공간입니다.",
            "A sanctuary dedicated to the legendary rankers who will dominate the canvas with pure knuckles after our 2027 launch."
          )}
        </p>
      </div>

      {/* Esports frame container card */}
      <div className="bg-[#050505] border border-white/5 rounded-lg p-10 py-16 text-center relative overflow-hidden flex flex-col items-center justify-center">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.01)_0%,transparent_70%)] pointer-events-none" />
        
        {/* Frame borders for tech esports look */}
        <div className="absolute top-0 left-0 w-8 h-8 border-t border-l border-white/10" />
        <div className="absolute top-0 right-0 w-8 h-8 border-t border-r border-white/10" />
        <div className="absolute bottom-0 left-0 w-8 h-8 border-b border-l border-white/10" />
        <div className="absolute bottom-0 right-0 w-8 h-8 border-b border-r border-white/10" />

        <motion.div
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="relative z-10"
        >
          {/* Trophy element */}
          <div className="relative w-24 h-24 bg-[#0a0a0a] border border-white/10 flex items-center justify-center mb-8 mx-auto rounded-full group hover:border-amber-500/50 transition-colors">
            <Trophy size={48} className="text-zinc-650 group-hover:text-amber-500 transition-colors animate-pulse" />
            <div className="absolute -top-1 -right-1">
              <Sparkles size={20} className="text-amber-500/20" />
            </div>
          </div>

          <h2 className="font-bebas text-4xl sm:text-6xl text-white tracking-widest italic mb-2 animate-pulse leading-none">
            COULD YOUR NAME BE HERE?
          </h2>

          <div className="font-bebas text-3xl text-amber-500 tracking-[0.25em] uppercase mb-8">
            COMING 2027
          </div>

          <p className="max-w-md mx-auto text-zinc-500 text-xs sm:text-sm font-poppins leading-relaxed">
            {t(
              "체급별 래더 랭킹 보드 완비를 통해 진정한 1위 파이터가 명시됩니다. 과금 편법 없이, 오직 타격 디코드 프레임과 매너 대응 주먹 하나로 2027년 영광의 이름을 새기십시오.",
              "Our unified rating database parses timing analytics to map the ultimate combatant. No pay-to-win modifiers. Secure your legacy in 2027 on merit."
            )}
          </p>
        </motion.div>
      </div>
    </div>
  );
}
