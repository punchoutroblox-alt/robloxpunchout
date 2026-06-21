import React, { useState } from "react";
import { motion } from "motion/react";
import { Film, PlayCircle, Video } from "lucide-react";

interface PageProps {
  lang: "KO" | "EN";
  t: (ko: string, en: string) => string;
}

export default function TrailerPremierePage({ lang, t }: PageProps) {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <div className="py-12 max-w-4xl mx-auto px-4 select-none animate-fadeIn">
      {/* Page Header */}
      <div className="mb-12 text-center">
        <span className="font-mono text-xs text-zinc-500 tracking-[0.4em] block uppercase mb-2">
          {t("14 / 대서사 공식 시네마틱 쇼", "14 / OFFICIAL CINEMATIC PREMIERE")}
        </span>
        <h1 className="font-bebas text-5xl sm:text-6xl tracking-widest text-white uppercase italic">
          TRAILER PREMIERE
        </h1>
        <div className="w-16 h-1 bg-white mx-auto mt-4" />
        <p className="text-zinc-400 font-poppins text-xs sm:text-sm max-w-lg mx-auto mt-4 leading-relaxed">
          {t(
            "아레나 링 위의 참 넉백 타격감이 서린 4K 엔진 편집본 영상 가동이 2027년 데뷔를 준비하고 있습니다.",
            "Our ultimate cinematic edit showcasing raw engine collision values and feedback timing prepares to drop."
          )}
        </p>
      </div>

      {/* Cyber glitch media box */}
      <div className="bg-[#050505] border border-white/5 rounded-lg overflow-hidden relative shadow-[0_12px_44px_rgba(0,0,0,0.8)] aspect-video max-w-3xl mx-auto flex flex-col items-center justify-center">
        {/* Abstract framing patterns */}
        <div className="absolute top-4 left-4 flex gap-1 items-center">
          <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
          <span className="font-mono text-[9px] text-zinc-600 uppercase tracking-widest">4K CINEMATIC RED LIGHTS</span>
        </div>

        <motion.div
          initial={{ scale: 0.97 }}
          animate={{ scale: 1 }}
          className="text-center z-10 p-6 flex flex-col items-center justify-center"
        >
          <div className="size-16 rounded-full bg-white/5 border border-white/10 hover:border-amber-500 hover:bg-white/10 flex items-center justify-center mb-6 cursor-pointer group transition-all">
            <Video size={28} className="text-zinc-400 group-hover:text-amber-500 transition-colors animate-pulse" />
          </div>

          <h2 className="font-bebas text-3xl sm:text-5xl text-white tracking-widest uppercase italic mb-2 leading-none">
            OFFICIAL TRAILER
          </h2>

          <div className="font-bebas text-2xl text-amber-500 tracking-[0.25em] uppercase mb-4">
            COMING 2027
          </div>

          <p className="max-w-md text-zinc-550 text-xs font-poppins leading-relaxed">
            {t(
              "인게임 모델링 및 물리 테스트 환경이 검증된 실제 격투 소스 수첩의 조각입니다. 2027년, 로블록스 격투 장르의 패러다임이 전복됩니다.",
              "Featuring solid body collisions and timing thresholds. Prepare to witness brawlers redefined."
            )}
          </p>
        </motion.div>
      </div>
    </div>
  );
}
