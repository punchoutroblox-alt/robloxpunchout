import React from "react";
import { motion } from "motion/react";
import { Image, Lock, ShieldAlert } from "lucide-react";

interface PageProps {
  lang: "KO" | "EN";
  t: (ko: string, en: string) => string;
}

export default function GalleryPage({ lang, t }: PageProps) {
  // 6 aesthetic dark design grid items representing cameras/modes
  const placeholders = [
    { title: t("링 전면 가드 (Action Defense Scene)", "Guard Frame Angle"), sec: "CAM_DEFENSE_A" },
    { title: t("카운터 타격 클락 (Counter-Hook Time)", "Counter Timing Spot"), sec: "CAM_COUNTER_B" },
    { title: t("피스트 결속 커스텀 허브 (Lobby Brawlers)", "Fighter Hub Layout"), sec: "CAM_HUB_C" },
    { title: t("1대1 결판의 연속 타격 (Combo Chain)", "Combo Strike Close Up"), sec: "CAM_COMBO_D" },
    { title: t("장외 넉백 비상 기동 (Ring Out Fly)", "Knockback Blast Frame"), sec: "CAM_KNOCKBACK_E" },
    { title: t("복싱 격투가 경기장 전경 (Ring Panorama)", "Central Ring Showcase"), sec: "CAM_PANORAMA_F" }
  ];

  return (
    <div className="py-12 max-w-4xl mx-auto px-4 select-none animate-fadeIn">
      {/* title */}
      <div className="mb-12 text-center">
        <span className="font-mono text-xs text-zinc-500 tracking-[0.4em] block uppercase mb-2">
          {t("07 / 인게임 스크릿 샷 모음", "07 / IN GAME SNAPSHOTS")}
        </span>
        <h1 className="font-bebas text-5xl sm:text-6xl tracking-widest text-white uppercase italic">
          SCREENSHOT GALLERY
        </h1>
        <div className="w-16 h-1 bg-white mx-auto mt-4" />
      </div>

      {/* Intro info box */}
      <div className="mb-10 text-center text-zinc-400 text-xs sm:text-sm font-poppins max-w-xl mx-auto leading-relaxed">
        {t(
          "PUNCH OUT의 격렬한 PvP 실축 경기는 현재 알파 및 보안 테스트 단계로 인해 전장 화각 캡처를 일류 보안 속에서 가공하고 있습니다.",
          "Because high-tier game parameters and fighting physics are in active iteration, official screenshot visual uploads are locked under development protocols."
        )}
      </div>

      {/* Bento styled gallery list */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {placeholders.map((item, idx) => (
          <motion.div
            key={item.sec}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: idx * 0.08 }}
            className="group relative h-48 sm:h-56 bg-[#060606] border border-white/5 hover:border-white/15 rounded-lg overflow-hidden flex flex-col justify-between p-5 select-none text-left transition-colors"
          >
            {/* Dark speed cross lines texture */}
            <div className="absolute inset-0 bg-[linear-gradient(45deg,#0b0b0b_25%,transparent_25%,transparent_50%,#0b0b0b_50%,#0b0b0b_75%,transparent_75%,transparent)] bg-[size:30px_30px] opacity-15" />

            {/* Glowing gradient back */}
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/30 z-10" />

            {/* Top row status */}
            <div className="relative z-20 flex justify-between items-center">
              <span className="font-mono text-[8px] sm:text-[9px] text-zinc-600 tracking-widest font-black uppercase">
                {item.sec}
              </span>
              <span className="font-mono text-[8px] px-1.5 py-0.5 bg-zinc-950 border border-zinc-800 text-zinc-500 tracking-wider rounded font-black uppercase">
                {t("기밀 가공", "SECRET")}
              </span>
            </div>

            {/* Center Lock */}
            <div className="relative z-20 flex flex-col items-center justify-center -mt-2 group-hover:scale-110 transition-transform duration-300">
              <div className="w-10 h-10 rounded-full bg-zinc-950 border border-zinc-900 flex items-center justify-center text-zinc-500 mb-2">
                <Lock size={15} />
              </div>
              <span className="font-bebas text-xs tracking-widest text-zinc-600 uppercase font-black">
                Screenshot Coming Soon
              </span>
            </div>

            {/* Bottom info text */}
            <div className="relative z-20">
              <h3 className="font-bebas text-md tracking-wider text-zinc-400 group-hover:text-white transition-colors uppercase leading-none">
                {item.title}
              </h3>
              <p className="font-mono text-[8px] text-zinc-600 uppercase tracking-widest mt-1">
                {t("배치 테스트 타깃: COMING 2027", "RELEASE WINDOW: COMING 2027")}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
