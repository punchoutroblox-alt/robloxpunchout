import React from "react";
import { motion } from "motion/react";
import { ListRestart, ShieldAlert, CheckCircle2, GitCommit } from "lucide-react";

interface PageProps {
  lang: "KO" | "EN";
  t: (ko: string, en: string) => string;
}

export default function ChangelogPage({ lang, t }: PageProps) {
  const changelogData = [
    {
      version: "v0.0.3",
      title: t("공식 마케팅 웹 플랫폼 런칭", "Official Marketing Web Platform Launch"),
      date: "2026-06-15",
      type: "RELEASE",
      points: [
        t("유기적 다국어(한국어/영어) 고정화 및 번역 자이로 적용", "Implemented rigid dual-language localization mapping"),
        t("얼리액세스 예약 모달 및 Google OAuth 대기 신청 완비", "Configured robust Early Access waitlists with Google sign-in integration"),
        t("창립자 박곤약 개발 로드맵 및 오프라인 타임라인 공개", "Published the offline core sandbox development timeline from Park Gon Yag"),
        t("전체 UI 글씨에 100% Gmarket Sans 국문 수칙 강제화 적용", "Enforced strict 100% Gmarket Sans typography standards across Korean render pipelines")
      ]
    },
    {
      version: "v0.0.2",
      title: t("핵심 물리 기반 타격 타임 루프 설계", "Core Physical Physics-Based Combat loop"),
      date: "2026-05-20",
      type: "ENGINE",
      points: [
        t("딜레이 없는 로컬 예측 물리 피격 넉백 알고리즘 설계 완료", "Designed delay-free client-predictive physics feedback pipelines"),
        t("무기 미사용 맨손 패리 및 근접 실력 정밀 판정 시스템 기획", "Formulated parrying and absolute touch frame constraints for clean punches"),
        t("복싱 중량 및 반경 속도 가속에 따른 넉백 에너지 계수 고안", "Created formulas relating brawler weight structures with friction-accel momentum")
      ]
    },
    {
      version: "v0.0.1",
      title: t("PUNCH OUT 격투 구상 프로젝트 시동", "PUNCH OUT Initiative Commencement"),
      date: "2026-05-01",
      type: "START",
      points: [
        t("출출 전 보집 보존 프로젝트(Target 2027) 기초 구조 확립", "Established core concepts for the 2027 preservation target"),
        t("마케팅 아이콘, 심볼 브랜드 시각화 수립", "Drafted typography standards including Bebas Neue display pairings"),
        t("Roblox 엔진 가동용 프로토타입 격투 물리 공간 확보", "Secured initial scratchpads inside Roblox engine workspace")
      ]
    }
  ];

  return (
    <div className="py-12 max-w-4xl mx-auto px-4 select-none animate-fadeIn">
      {/* Page Header */}
      <div className="mb-12 text-center">
        <span className="font-mono text-xs text-zinc-500 tracking-[0.4em] block uppercase mb-2">
          {t("03 / 실시간 개발 진행 기록", "03 / CHRONICAL PROGRESS LOGS")}
        </span>
        <h1 className="font-bebas text-5xl sm:text-6xl tracking-widest text-white uppercase italic">
          CHANGELOG
        </h1>
        <div className="w-16 h-1 bg-white mx-auto mt-4" />
        <p className="text-zinc-400 font-poppins text-xs sm:text-sm max-w-lg mx-auto mt-4 leading-relaxed">
          {t(
            "PUNCH OUT의 링이 완성되기까지 일어난 모든 코드 작성, 기획 수렴, 인프라 고정의 흔적들입니다. 개발진의 투지 어린 여정을 기록합니다.",
            "A technical chronicle documenting the code commits, design parameters, and infrastructural milestones of PUNCH OUT brawlers."
          )}
        </p>
      </div>

      {/* Timeline Section */}
      <div className="relative border-l border-zinc-800 ml-4 md:ml-32 pl-8 md:pl-12 space-y-12 py-4">
        {changelogData.map((log, index) => (
          <motion.div
            key={log.version}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.15 }}
            className="relative"
          >
            {/* Absolute Left Date/Version for desktop */}
            <div className="hidden md:block absolute -left-44 top-1 w-28 text-right">
              <span className="font-bebas text-4xl text-white italic tracking-wider block leading-none">
                {log.version}
              </span>
              <span className="font-mono text-[10px] text-zinc-500 block mt-1 tracking-wider">
                {log.date}
              </span>
            </div>

            {/* Timeline Circle Bullet */}
            <div className="absolute -left-[41px] top-1.5 w-5 h-5 rounded-full bg-black border border-white flex items-center justify-center text-[10px]">
              <GitCommit size={10} className="text-white" />
            </div>

            {/* Mobile-only Version Header */}
            <div className="md:hidden flex items-baseline gap-2.5 mb-2">
              <span className="font-bebas text-3xl text-white italic tracking-wider block leading-none">
                {log.version}
              </span>
              <span className="font-mono text-[9px] text-zinc-500 tracking-wider">
                {log.date}
              </span>
            </div>

            {/* Content card */}
            <div className="bg-[#080808] border border-white/5 hover:border-zinc-800 rounded-lg p-6 hover:shadow-[0_4px_20px_rgba(255,255,255,0.01)] transition-all">
              <div className="flex items-center gap-2 mb-4">
                <span className={`px-2 py-0.5 rounded text-[8px] font-mono font-bold tracking-widest uppercase ${
                  log.type === "RELEASE" ? "bg-green-950 text-green-400 border border-green-900/30" :
                  log.type === "ENGINE" ? "bg-amber-950 text-amber-500 border border-amber-900/30" :
                  "bg-zinc-900 text-zinc-400 border border-zinc-850"
                }`}>
                  {log.type}
                </span>
                <h3 className="font-gmarket text-sm sm:text-base font-bold text-white tracking-wide">
                  {log.title}
                </h3>
              </div>

              {/* List bullet points */}
              <ul className="space-y-2.5">
                {log.points.map((point, i) => (
                  <li key={i} className="flex gap-2.5 items-start text-[11px] sm:text-xs text-zinc-400 font-poppins leading-relaxed">
                    <CheckCircle2 size={13} className="text-zinc-650 shrink-0 mt-0.5" />
                    <span>{point}</span>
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
