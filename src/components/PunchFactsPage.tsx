import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Award, Zap, Shuffle, Sparkles, BookOpen } from "lucide-react";

interface PageProps {
  lang: "KO" | "EN";
  t: (ko: string, en: string) => string;
}

export default function PunchFactsPage({ lang, t }: PageProps) {
  const facts = [
    {
      num: "01",
      en: "Timing beats power.",
      ko: "정교한 타이밍은 단순한 완력을 제압합니다."
    },
    {
      num: "02",
      en: "A missed punch can change everything.",
      ko: "주먹 하나가 헛나가는 찰나, 모든 전세의 주도권이 전복됩니다."
    },
    {
      num: "03",
      en: "Every champion started with one punch.",
      ko: "링 위의 모든 챔피언은 오직 첫 주먹 한 번을 허공에 뻗는 것에서 시작했습니다."
    },
    {
      num: "04",
      en: "Distance is safety. Spacing is survival.",
      ko: "상대와의 거리 유지는 기본 안전망이며, 완벽한 공간 인지력은 격투에서의 생존율 자체입니다."
    },
    {
      num: "05",
      en: "Keep your guard up, or watch yourself float.",
      ko: "가드를 철저히 세우십시오. 빈틈이 격발되는 즉시 공중 위로 넉백 낙사할 것입니다."
    },
    {
      num: "06",
      en: "The fastest reaction starts with a calm eye.",
      ko: "가장 신속한 반격 리액션은 오직 흐트러짐 없는 침착한 시선에서 기인합니다."
    }
  ];

  const [currentIdx, setCurrentIdx] = useState(0);
  const [isRotating, setIsRotating] = useState(false);

  // Randomize on mount
  useEffect(() => {
    const randomIdx = Math.floor(Math.random() * facts.length);
    setCurrentIdx(randomIdx);
  }, []);

  const selectRandomFact = () => {
    setIsRotating(true);
    // Fake tick animation for esports styling feel
    setTimeout(() => {
      let nextIdx;
      do {
        nextIdx = Math.floor(Math.random() * facts.length);
      } while (nextIdx === currentIdx && facts.length > 1);
      
      setCurrentIdx(nextIdx);
      setIsRotating(false);
    }, 250);
  };

  const activeFact = facts[currentIdx];

  return (
    <div className="py-12 max-w-4xl mx-auto px-4 select-none animate-fadeIn">
      {/* Title block */}
      <div className="mb-12 text-center">
        <span className="font-mono text-xs text-zinc-500 tracking-[0.4em] block uppercase mb-2">
          {t("08 / 전장 진통 상식 보존", "08 / BRAWLER ENCYCLOPEDIA LOGS")}
        </span>
        <h1 className="font-bebas text-5xl sm:text-6xl tracking-widest text-white uppercase italic">
          PUNCH FACTS
        </h1>
        <div className="w-16 h-1 bg-white mx-auto mt-4" />
      </div>

      {/* Main interactive random cards platform */}
      <div className="max-w-xl mx-auto mb-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIdx}
            initial={{ opacity: 0, scale: 0.96, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -10 }}
            transition={{ duration: 0.25 }}
            className="p-8 sm:p-10 bg-neutral-905 border border-zinc-800 rounded-lg text-center relative overflow-hidden shadow-2xl flex flex-col items-center justify-center min-h-[220px]"
          >
            {/* Corner styling element */}
            <div className="absolute top-0 right-0 p-3 bg-zinc-900 border-bl border-zinc-800 font-mono text-[9px] tracking-widest text-zinc-500 uppercase font-bold select-none">
              FACT #{activeFact.num}
            </div>

            <div className="size-12 rounded-full bg-zinc-950 border border-zinc-900/60 mb-6 flex items-center justify-center text-xl text-zinc-400">
              ⚡
            </div>

            {/* Display large typography */}
            <h2 className="font-bebas text-2xl sm:text-3.5xl text-white tracking-wider uppercase shimmer-text italic leading-tight px-4">
              "{activeFact.en}"
            </h2>

            {/* Korean meaning translation block strictly in Gmarket Sans */}
            <p className="mt-4 text-xs sm:text-[14px] text-zinc-400 leading-relaxed max-w-sm mx-auto font-poppins">
              {activeFact.ko}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Control Actions block */}
      <div className="text-center">
        <button
          onClick={selectRandomFact}
          disabled={isRotating}
          className="bg-white hover:bg-zinc-800 text-black hover:text-white border border-white font-mono text-[11px] leading-none font-black tracking-widest px-8 py-4 uppercase transition-all duration-300 rounded shadow-md inline-flex items-center gap-2.5 cursor-pointer hover:scale-105 active:scale-95 disabled:scale-100 disabled:opacity-50"
        >
          <Shuffle size={13} className={isRotating ? "animate-spin" : ""} />
          <span>{t("랜덤 전술 속성 생성", "GENERATE NEXT FACT")}</span>
        </button>
      </div>

      <div className="mt-12 text-center max-w-sm mx-auto p-4 bg-[#050505] border border-white/[0.02] rounded font-mono text-[10px] text-zinc-650 tracking-wider">
        💡 {t("이 정보들은 실제 권투 기법과 PUNCH OUT 물리 엔진의 프레임 연산 기준에 고스란히 정합됩니다.", "These indicators are derived from authentic boxing frame variables.")}
      </div>
    </div>
  );
}
