import React from "react";
import { motion } from "motion/react";
import { Music, Disc, Volume2 } from "lucide-react";

interface PageProps {
  lang: "KO" | "EN";
  t: (ko: string, en: string) => string;
}

export default function OfficialSoundtrackPage({ lang, t }: PageProps) {
  return (
    <div className="py-12 max-w-4xl mx-auto px-4 select-none animate-fadeIn">
      {/* Page Header */}
      <div className="mb-12 text-center">
        <span className="font-mono text-xs text-zinc-500 tracking-[0.4em] block uppercase mb-2">
          {t("08 / 아레나 공식 사운드트랙 테이프", "08 / OFFICIAL SOUNDTRACK LAB")}
        </span>
        <h1 className="font-bebas text-5xl sm:text-6xl tracking-widest text-white uppercase italic">
          OFFICIAL SOUNDTRACK
        </h1>
        <div className="w-16 h-1 bg-white mx-auto mt-4" />
        <p className="text-zinc-400 font-poppins text-xs sm:text-sm max-w-lg mx-auto mt-4 leading-relaxed">
          {t(
            "사각의 링 위에서 파이터들의 맥박을 요동치게 만들 아드레날린 폭발 비트와 메탈 록 사운드 테마가 수금 제작 중입니다.",
            "Our synthetic audio pipelines are compiling heavy-hitting adrenaline beats and rock symphonies tailored for close-quarters boxing rhythms."
          )}
        </p>
      </div>

      {/* Vinyl record spinning visual */}
      <div className="bg-[#050505] p-10 py-16 border border-white/5 rounded-lg flex flex-col items-center justify-center relative overflow-hidden">
        {/* Vinyl back glow */}
        <div className="absolute w-60 h-60 bg-amber-500/[0.015] rounded-full blur-3xl pointer-events-none" />

        {/* Spinning Vinyl */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 15, ease: "linear" }}
          className="relative w-48 h-48 sm:w-56 sm:h-56 rounded-full bg-[#111111] border border-zinc-800 flex items-center justify-center shadow-[0_15px_40px_rgba(0,0,0,0.8)] mb-10 group"
        >
          {/* Vinyl grooves */}
          <div className="absolute inset-2 rounded-full border border-zinc-900/60" />
          <div className="absolute inset-6 rounded-full border border-zinc-900/40" />
          <div className="absolute inset-12 rounded-full border border-zinc-900/20" />
          
          {/* Inner label */}
          <div className="w-16 h-16 rounded-full bg-black border border-zinc-800 flex items-center justify-center relative">
            {/* Center sprocket */}
            <div className="w-4 h-4 rounded-full bg-zinc-900 border border-zinc-700" />
          </div>
        </motion.div>

        {/* Announcement labels */}
        <span className="font-mono text-amber-500 text-xs tracking-[0.3em] uppercase block mb-3 animate-pulse flex items-center gap-2">
          <Volume2 size={14} />
          {t("비공개 수집 트랙 리스트", "CLASSIFIED HIGH-BITRATES TRACKS")}
        </span>

        <h2 className="font-bebas text-3xl sm:text-4xl text-white tracking-widest uppercase italic mb-3">
          TRAILERS AND MUSIC COMING SOON
        </h2>

        <p className="max-w-md mx-auto text-center text-zinc-500 text-xs sm:text-xs leading-relaxed font-poppins">
          {t(
            "일체형 오프라인 트레일러 프리미에르 사운드와 함께 고음질 음원 스트리밍 소스가 출시 직전 이 플랫폼에서 즉각 스트리밍 연동 해제됩니다.",
            "Official combat score soundtracks and direct high-frequency streaming routes will launch alongside the active trailer premiere."
          )}
        </p>
      </div>
    </div>
  );
}
