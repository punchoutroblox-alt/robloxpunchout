import React from "react";
import { motion } from "motion/react";
import { Calendar, CheckCircle, Clock, Zap } from "lucide-react";

interface PageProps {
  lang: "KO" | "EN";
  t: (ko: string, en: string) => string;
}

export default function RoadmapPage({ lang, t }: PageProps) {
  const milestones = [
    {
      year: "2026",
      period: t("상반기 - 하반기", "H1 - H2"),
      title: t("코어 시스템 빌드업 & 동기화 구축", "Core Infrastructure & Netplay"),
      status: "completed",
      items: [
        t("물리 충돌 및 타격 모션 최적화", "Hitbox physics collision testing"),
        t("Web Audio 기반 모조 격투 합성음 보강", "Dynamic audio synthesizer integration"),
        t("사전예약 데이터 수용 백업 API 준공 완료", "Robust reservation backend testing"),
        t("콤보 입력 프레임 딜레이 조절 메커니즘 구축", "Combat motion frame queuing logic")
      ]
    },
    {
      year: "2027",
      period: t("정식 런칭 타깃", "Planned Launch Target"),
      title: t("정식 얼리액세스 격발 및 글로벌 전장 투입", "Official Launch & Sandbox Play"),
      status: "planned",
      items: [
        t("사전예약 대원 선발 베타 테스트", "Initial brawler sandbox beta test runs"),
        t("Roblox 정식 얼리액세스 허브 개방", "Roblox official Early Access server release"),
        t("글로벌 링 매치메이킹 레이팅 래더 오픈", "Ranked matchmaking implementation"),
        t("경기 내 커스텀 배틀 배너 시스템 부착", "Customizable fighter banner system")
      ]
    },
    {
      year: "2027+",
      period: t("출시 후 확장", "Post-Launch Frontier"),
      title: t("신규 모드 추가 및 정밀 복싱 체육관 리그 개방", "Post-Release Content Expansion"),
      status: "future",
      items: [
        t("소셜 전용 클랜(체육관) 레이아웃", "Guild-like Fighter Gyms social hubs"),
        t("글로벌 라이브 토너먼트 관전 시스템", "Integrated spectator terminal feeds"),
        t("넉백 이팩트 전용 배틀 비주얼 사출", "Cosmetic punch trail visual modifiers"),
        t("관람석 응원용 가상 피스트 응원 도구 세팅", "Social micro-items for waiting crowd brawlers")
      ]
    }
  ];

  return (
    <div className="py-12 max-w-4xl mx-auto px-4 select-none">
      {/* title */}
      <div className="mb-12 text-center">
        <span className="font-mono text-xs text-zinc-500 tracking-[0.4em] block uppercase mb-2">
          {t("03 / 런칭 마일스톤 노선", "03 / FLIGHT PATH MILESTONES")}
        </span>
        <h1 className="font-bebas text-5xl sm:text-6xl tracking-widest text-white uppercase italic">
          ROADMAP
        </h1>
        <div className="w-16 h-1 bg-white mx-auto mt-4" />
      </div>

      {/* Intro text */}
      <p className="max-w-2xl mx-auto text-center text-sm sm:text-[15.5px] text-zinc-450 font-poppins mb-12 leading-relaxed">
        {t(
          "PUNCH OUT은 무의미하고 허황된 로드맵을 지양합니다. 제작이 확정되어 검수 단계를 가동하는 로직 마일스톤 라인만을 정직하게 공개합니다.",
          "Our delivery goals prioritize real execution over empty hype. Below is our honest, locked pipeline for a rock-solid server release."
        )}
      </p>

      {/* Timeline List */}
      <div className="relative border-l border-zinc-800 ml-4 md:ml-6 pl-6 md:pl-8 space-y-12">
        {milestones.map((mil, idx) => (
          <motion.div
            key={mil.year}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="relative"
          >
            {/* Chrono Dot Icon */}
            <div className={`absolute -left-[35px] md:-left-[43px] w-8 h-8 rounded-full border flex items-center justify-center bg-black ${
              mil.status === "completed"
                ? "border-zinc-500 text-zinc-400"
                : mil.status === "planned"
                  ? "border-zinc-300 text-zinc-200 animate-pulse"
                  : "border-zinc-800 text-zinc-600"
            }`}>
              {mil.status === "completed" ? (
                <CheckCircle size={14} />
              ) : mil.status === "planned" ? (
                <Zap size={14} />
              ) : (
                <Clock size={14} />
              )}
            </div>

            {/* Content Card */}
            <div className="p-6 bg-[#080808] border border-white/5 rounded-lg">
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mb-2">
                <span className="font-bebas text-3xl sm:text-4xl text-white tracking-widest leading-none">
                  {mil.year}
                </span>
                <span className="font-mono text-[10px] sm:text-xs text-zinc-500 tracking-wider font-bold uppercase py-0.5 px-2 bg-white/[0.02] border border-white/5 rounded">
                  {mil.period}
                </span>
                <span className={`font-mono text-[8px] tracking-[0.2em] font-black uppercase ml-auto px-2 py-0.5 rounded ${
                  mil.status === "completed" 
                    ? "bg-zinc-950 text-zinc-600 border border-zinc-900" 
                    : mil.status === "planned"
                      ? "bg-red-950/40 border border-red-900/40 text-red-300"
                      : "bg-[#111] text-zinc-500 border border-white/5"
                }`}>
                  {mil.status === "completed" ? t("완료됨", "SUCCESS") : mil.status === "planned" ? t("출시 준비", "PLANNED") : t("예정 전장", "COMING SOON")}
                </span>
              </div>

              <h3 className="font-bebas text-2xl sm:text-3xl tracking-widest text-zinc-100 mb-4 uppercase">
                {mil.title}
              </h3>

              <ul className="space-y-2.5">
                {mil.items.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-zinc-350 text-sm sm:text-[14.5px] font-poppins leading-relaxed">
                    <span className="text-zinc-600 font-bold shrink-0 mt-0.5">▪</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
