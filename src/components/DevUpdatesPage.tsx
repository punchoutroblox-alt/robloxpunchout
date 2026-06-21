import React from "react";
import { motion } from "motion/react";
import { Youtube, ExternalLink, Play } from "lucide-react";

interface PageProps {
  lang: "KO" | "EN";
  t: (ko: string, en: string) => string;
}

export default function DevUpdatesPage({ lang, t }: PageProps) {
  const youtubeUrl = "https://www.youtube.com/@PARKGONHA";

  const videoUpdates = [
    {
      title: t("PUNCH OUT 훈련 세션 쇼츠 하이라이트", "PUNCH OUT Training Session Shorts Highlights"),
      views: "1.2K Views",
      desc: t(
        "박곤약 물리 채널의 최신 훈련 무작위 및 링 모의 타격 시뮬레이션 전조입니다.",
        "Simulation loops evaluating contact physics and hit registration dynamics in real environments."
      )
    },
    {
      title: t("근접 실력parry 판정 프레임 고정 시연", "Parrying Touch Frame Precision Demonstration"),
      views: "2.4K Views",
      desc: t(
        "무기 없이 오직 참 복싱 예측력으로 글러브 가드를 가르고 받아치는 매커니즘 시연입니다.",
        "Breaking down defensive alignments and showcasing how the parry vectors evaluate reflexes."
      )
    }
  ];

  return (
    <div className="py-12 max-w-4xl mx-auto px-4 select-none animate-fadeIn">
      {/* Page Header */}
      <div className="mb-12 text-center">
        <span className="font-mono text-xs text-red-500 tracking-[0.4em] block uppercase mb-2">
          {t("12 / 공식 유튜브 최신 실시간 개발기", "12 / OFFICIAL DEV LOG BROADCASTS")}
        </span>
        <h1 className="font-bebas text-5xl sm:text-6xl tracking-widest text-white uppercase italic">
          DEV UPDATES
        </h1>
        <div className="w-16 h-1 bg-white mx-auto mt-4" />
        <p className="text-zinc-400 font-poppins text-xs sm:text-sm max-w-lg mx-auto mt-4 leading-relaxed">
          {t(
            "창립자 PARK GON YAG의 공식 격투 미디어 유튜브 소식통입니다. 모든 하이라이트와 전지 영상은 공식 채널에서 직접 주관합니다.",
            "Visual updates detailing current progress logs on our official YouTube channel managed by Park Gon Yag."
          )}
        </p>
      </div>

      {/* Grid of video highlights */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
        {videoUpdates.map((video, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.15 }}
            className="bg-[#080808] border border-white/5 hover:border-zinc-800 rounded-lg p-6 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="font-mono text-[9px] text-zinc-600 uppercase tracking-widest">YOUTUBE SOURCE</span>
                <span className="font-mono text-[9px] text-[#ff0000] uppercase tracking-widest bg-red-950/40 px-2 py-0.5 rounded border border-red-900/30">
                  {video.views}
                </span>
              </div>
              <h3 className="font-gmarket text-sm sm:text-base font-bold text-white mb-2 leading-snug">
                {video.title}
              </h3>
              <p className="text-zinc-500 text-xs font-poppins leading-relaxed mb-6">
                {video.desc}
              </p>
            </div>

            <a
              href={youtubeUrl}
              target="_blank"
              referrerPolicy="no-referrer"
              className="w-full bg-[#111111] hover:bg-[#ff0000]/10 border border-zinc-800 hover:border-[#ff0000]/40 text-zinc-450 hover:text-[#fff] font-mono text-[10px] sm:text-xs font-bold tracking-widest py-3 uppercase transition-all flex items-center justify-center gap-2 rounded cursor-pointer"
            >
              <Play size={12} fill="currentColor" />
              {t("동영상 보기", "STREAM VIDEO HIGHLIGHT")}
            </a>
          </motion.div>
        ))}
      </div>

      {/* Main Channel Banner Redirect Button */}
      <div className="bg-[#090909] border border-red-950/20 rounded-lg p-8 text-center relative overflow-hidden">
        <div className="absolute -top-10 -right-10 w-32 h-32 bg-[#ff0000]/[0.015] rounded-full blur-2xl" />
        <Youtube className="mx-auto text-[#ff000-- font-semibold] text-[#ff0000] mb-4 animate-pulse" size={32} />
        <h2 className="font-bebas text-2xl sm:text-3xl text-white tracking-widest uppercase mb-2">
          SUBSCRIBE TO THE OFFICIAL CHANNEL
        </h2>
        <p className="max-w-md mx-auto text-zinc-550 text-xs font-poppins leading-relaxed mb-6">
          {t(
            "박곤약 개발진의 훈련 생생 정보, 엔진 테스트, 로드맵 요약 영상이 업로드되는 유튜브 커뮤니티 공간에 즉각 동참하세요.",
            "Join the active subscribers pipeline on YouTube to receive weekly short streams detailing experimental combat variables."
          )}
        </p>
        <a
          href={youtubeUrl}
          target="_blank"
          referrerPolicy="no-referrer"
          className="bg-white hover:bg-[#ff0000] text-black hover:text-white border border-white font-mono text-[11px] font-black tracking-widest px-8 py-3.5 uppercase transition-colors inline-flex items-center gap-2 rounded cursor-pointer"
        >
          {t("공식 유튜브 채널 바로가기", "VISIT YOUTUBE CHANNEL")}
          <ExternalLink size={12} />
        </a>
      </div>
    </div>
  );
}
