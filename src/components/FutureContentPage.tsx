import React from "react";
import { motion } from "motion/react";
import { Sparkles, Swords, Layers, Zap } from "lucide-react";

interface PageProps {
  lang: "KO" | "EN";
  t: (ko: string, en: string) => string;
}

export default function FutureContentPage({ lang, t }: PageProps) {
  const modes = [
    {
      title: t("2:2 파이터 교대 태그팀 (2v2 Tag Arena)", "2v2 Tag-Arena Duo Battle"),
      desc: t("링 옆 대기석에서 동료가 타격 당하는 패턴을 확인하다가 프레임 터치 교대로 개입해 연대하는 협동 배틀 모드.", "Coordinate combined assault patterns with a sparring partner and execute split-second defensive switches."),
      icon: "👥"
    },
    {
      title: t("장외 넉백 전용 핀볼 모드 (Maximum Pinball Out-Box)", "Pinball Chaos Bounces"),
      desc: t("벽면 전체가 전도성 탄성 강체로 대폭 상승 개편되어, 가해 부하가 커질수록 벽면 튕김 회수가 가중되는 난장 배틀 모드.", "The ring borders are lined with electric force walls that bounce combatants like high-velocity pinballs."),
      icon: "🔴"
    },
    {
      title: t("8 대원 토너먼트 월드컵 클래스 (8-Man Knockout)", "8-Man Grand Tournament Cup"),
      desc: t("중앙 단일 링에서 8인의 사전예약 선봉 유저들이 전형적인 토너먼트 대진표를 그리며 1대1 릴레이 격파 등반을 가치는 클래식 리그 모동.", "Host micro lobby tournament groups where wait-listed fighters spectate until their name cues on the display."),
      icon: "🏆"
    }
  ];

  return (
    <div className="py-12 max-w-4xl mx-auto px-4 select-none animate-fadeIn">
      {/* title */}
      <div className="mb-12 text-center">
        <span className="font-mono text-xs text-zinc-500 tracking-[0.4em] block uppercase mb-2">
          {t("11 / 포스트 런칭 전략 로드", "11 / OUTPOST FRONTIERS")}
        </span>
        <h1 className="font-bebas text-5xl sm:text-6xl tracking-widest text-white uppercase italic">
          FUTURE CONTENT
        </h1>
        <div className="w-16 h-1 bg-white mx-auto mt-4" />
      </div>

      <p className="max-w-2xl mx-auto text-center text-xs sm:text-sm text-zinc-400 font-poppins leading-relaxed mb-12">
        {t(
          "정식 COMING 2027 런칭 이후 순차 진행될 기밀 업데이트 모드이자 전장 마찰 확장 설계 구조물입니다. 사전예약 대원들의 피드백을 수축 반영해 완성됩니다.",
          "Our post-launch roadmap preserves design density while introducing rich variety based on feedback. Below is a blueprint of gameplay modes in active conceptual development."
        )}
      </p>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {modes.map((mode, idx) => (
          <motion.div
            key={mode.title}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="p-6 bg-[#080808] border border-white/5 hover:border-white/10 rounded-lg flex flex-col items-start gap-4 select-none relative overflow-hidden group hover:bg-[#0a0a0a]"
          >
            <div className="text-3xl filter drop-shadow-[0_0_8px_rgba(255,255,255,0.1)] group-hover:scale-110 transition-transform duration-300">
              {mode.icon}
            </div>
            <div>
              <h3 className="font-bebas text-lg tracking-wider text-white mb-2 uppercase">
                {mode.title}
              </h3>
              <p className="text-zinc-400 text-xs font-poppins leading-relaxed">
                {mode.desc}
              </p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Map expansion previews */}
      <div className="p-6 bg-[#050505] border border-white/5 rounded-lg flex flex-col md:flex-row items-center gap-6">
        <div className="w-full md:w-1/3 aspect-video bg-[#0c0c0c] border border-white/5 rounded-md flex items-center justify-center font-mono text-[9px] text-zinc-600 font-bold uppercase tracking-widest text-center h-28 relative">
          <div className="absolute inset-0 bg-[linear-gradient(45deg,#0a0a0a_25%,transparent_25%,transparent_50%,#0a0a0a_50%,#0a0a0a_75%,transparent_75%,transparent)] bg-[size:20px_20px] opacity-10" />
          🏙️ {t("상공 마천루 전장", "Sky Skyscraper Area")} <br /> {t("CONCEPT DRAWING", "CONCEPT MAP")}
        </div>
        <div className="w-full md:w-2/3 select-none text-left">
          <span className="font-mono text-[9px] text-zinc-500 tracking-widest uppercase block mb-1">
            {t("신규 확장 아레나 도안 중", "ARENA BLUEPRINTING")}
          </span>
          <h4 className="font-bebas text-xl text-white tracking-widest uppercase mb-2">
            THE SKYDOME SKYSCRAPER RING
          </h4>
          <p className="text-zinc-400 text-xs font-poppins leading-relaxed">
            {t(
              "지상 수백 미터 위, 안전 가드가 설치되지 않은 초고층 빌딩 옥상 헬리포트 링입니다. 공기가 희박한 상공 물리 특성을 담아 넉백 가중 이동 속도가 약 약 15% 상승하는 하이 넉백 샌드박스 플레이를 추론 유도합니다.",
              "Perched hundreds of meters above urban skyscrapers, this map features zero boundary fences. Reduced atmospheric drag slightly scales gravity frames, increasing speed rates during high-velocity combinations."
            )}
          </p>
        </div>
      </div>
    </div>
  );
}
