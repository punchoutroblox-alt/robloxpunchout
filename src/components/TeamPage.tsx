import React from "react";
import { motion } from "motion/react";
import { User, Shield, Target, Code, Cpu, Trophy } from "lucide-react";

interface PageProps {
  lang: "KO" | "EN";
  t: (ko: string, en: string) => string;
}

export default function TeamPage({ lang, t }: PageProps) {
  const teamMembers = [
    {
      name: "PARK GON YAG",
      avatarSymbol: "👑",
      roles: ["Founder", "Owner", "Project Lead", "Main Developer", "Game Designer", "Lead Programmer"],
      displayRoles: [
        t("창립자 (Founder)", "Founder"),
        t("소유자 (Owner)", "Owner"),
        t("프로젝트 총괄 (Project Lead)", "Project Lead"),
        t("메인 개발자 (Main Developer)", "Main Developer"),
        t("게임 디자이너 (Game Designer)", "Game Designer"),
        t("리드 프로그래머 (Lead Programmer)", "Lead Programmer")
      ],
      bio: t(
        "PUNCH OUT의 기하학적 격투 프레임 연산 및 맨주먹 카운터 타격 물리 체계를 진두지휘하여 독자적으로 완성해 나가는 디렉터입니다. Roblox 플랫폼 한계를 초월한 극도의 실력 중심 PvP 전장을 만들기 위해 올인하고 있습니다.",
        "The principal architect driving PUNCH OUT's frame-precise physical knuckles calculation and high-tactile block dynamics. Standing firm on the ideal of zero pay-to-win, Gon Yag manages the end-to-end combat loop coding."
      ),
      focusAreas: [
        t("핵심 전투 루프 시스템 설계", "Core Combat Loops & State Sync"),
        t("글로벌 다단 매치메이커 인프라", "Matchmaker Deployment"),
        t("안티-매크로 봇 보안 연산 가드", "Active Anti-Cheat Systems")
      ],
      isPrimaryOutline: true
    },
    {
      name: "LEE JIWOO",
      avatarSymbol: "🛠️",
      roles: ["Additional Developer", "Assistant Programmer", "Feature Development"],
      displayRoles: [
        t("서브 개발자 (Additional Developer)", "Additional Developer"),
        t("보조 프로그래머 (Assistant Programmer)", "Assistant Programmer"),
        t("기능 개발 전담 (Feature Development)", "Feature Development")
      ],
      bio: t(
        "PUNCH OUT의 실시간 타격 인디케이터, 유저 마이그레이션 모듈 및 편의성 대시보드를 정교하게 구축해내는 핵심 스태프입니다. 코어 엔진과 유저 트래픽 데이터를 지연 없이 중계하는 보조 인프라를 책임집니다.",
        "An elite developer centered on building responsive HUD panel blocks, sound synthesis synchronization, and client-side feedback indicators. Jiwoo ensures the server network remains uncluttered."
      ),
      focusAreas: [
        t("실시간 반응형 HUD UI 설계 및 보정", "Interactive Combat HUD Blocks"),
        t("인메모리 타격 대기열 트래킹", "Sound FX Sync Routing"),
        t("데이터베이스 백엔드 서포트", "Database & Telemetry Tuning")
      ],
      isPrimaryOutline: false
    }
  ];

  return (
    <div className="py-12 max-w-4xl mx-auto px-4 select-none animate-fadeIn">
      {/* Page Title */}
      <div className="mb-12 text-center">
        <span className="font-mono text-xs text-zinc-500 tracking-[0.4em] block uppercase mb-2">
          {t("05 / 개발진 소개 전원 정보", "05 / CORE SYSTEM CREATORS")}
        </span>
        <h1 className="font-bebas text-5xl sm:text-6xl tracking-widest text-white uppercase italic">
          DEVELOPER TEAM
        </h1>
        <div className="w-16 h-1 bg-white mx-auto mt-4" />
      </div>

      {/* Advanced Team Profiles Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
        {teamMembers.map((member, idx) => (
          <motion.div
            key={member.name}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.15, duration: 0.6, ease: "easeOut" }}
            className={`group rounded-lg p-6 sm:p-8 border bg-neutral-900/10 hover:bg-neutral-900/35 transition-all duration-300 relative flex flex-col justify-between overflow-hidden shadow-[0_4px_30px_rgba(0,0,0,0.4)] ${
              member.isPrimaryOutline 
                ? "border-zinc-800/80 hover:border-white/15" 
                : "border-zinc-800/80 hover:border-zinc-500/15"
            }`}
          >
            {/* Hover visual accent lines (e-sports feeling) */}
            <div className="absolute top-0 left-0 w-1.5 h-0 bg-white group-hover:h-full transition-all duration-300" />
            <div className="absolute top-0 right-0 p-3 bg-zinc-800/10 rounded-bl text-[8px] font-mono tracking-wider text-zinc-650 uppercase font-black">
              {idx === 0 ? "LEADERSHIP" : "COLLABORATOR"}
            </div>

            <div>
              {/* Profile image placeholder container with high aesthetics */}
              <div className="relative mb-6 flex items-center gap-4">
                <div className="relative size-20 rounded-full border border-white/5 bg-[#090909] group-hover:border-white/10 flex items-center justify-center transition-all overflow-hidden shrink-0">
                  <div className="absolute inset-0 bg-gradient-to-tr from-black via-zinc-950 to-zinc-900 opacity-60" />
                  <span className="text-3xl relative z-10 group-hover:scale-110 transition-transform duration-300 select-none">
                    {member.avatarSymbol}
                  </span>
                  
                  {/* Subtle pulsing background glow indicating active state */}
                  <div className="absolute bottom-1 right-1 w-2.5 h-2.5 rounded-full bg-green-500 border border-black animate-pulse" />
                </div>

                <div>
                  <h3 className="font-bebas text-3xl text-white tracking-wider leading-none group-hover:text-white transition-colors duration-300">
                    {member.name}
                  </h3>
                  
                  {/* Display list of raw requested role titles closely packed */}
                  <div className="flex flex-wrap gap-1 mt-2">
                    {member.roles.map((r) => (
                      <span key={r} className="text-[7.5px] font-mono tracking-widest text-zinc-400 bg-white/5 border border-white/5 px-1.5 py-0.5 rounded uppercase font-black">
                        {r}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Roles Badge List (Korean and English description) */}
              <div className="mb-5 py-3 border-y border-white/5">
                <span className="font-mono text-[9px] text-zinc-550 tracking-widest block uppercase font-bold mb-1.5">
                  {t("할당 직책 및 사명", "DESIGNATED ASSIGNMENTS")}
                </span>
                <div className="flex flex-wrap gap-1">
                  {member.displayRoles.map((dr, rIdx) => (
                    <span 
                      key={rIdx} 
                      className="font-poppins text-[10px] text-zinc-300 bg-zinc-950 border border-zinc-900 px-2 py-0.5 rounded font-semibold"
                    >
                      • {dr}
                    </span>
                  ))}
                </div>
              </div>

              {/* Bio Statement */}
              <div className="space-y-4 mb-6">
                <p className="text-zinc-400 text-sm sm:text-[14.5px] leading-relaxed font-poppins hyphens-auto">
                  {member.bio}
                </p>
              </div>
            </div>

            {/* Bottom Section: Primary focus areas detailed list */}
            <div className="border-t border-white/5 pt-5 mt-4">
              <span className="font-mono text-[8.5px] text-zinc-550 tracking-[0.25em] block uppercase font-black mb-3">
                {t("실제 개발 집중 영역", "CORE DEVELOPMENT FOCUS AREAS")}
              </span>
              <ul className="space-y-2">
                {member.focusAreas.map((area, areaIdx) => (
                  <li key={areaIdx} className="flex items-center gap-2 text-xs font-poppins text-zinc-400">
                    <span className="text-xs text-zinc-600">▪</span>
                    <span>{area}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Trust & Commitment declaration */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="p-6 bg-[#040404] border border-zinc-900 rounded-lg text-center shadow-lg"
      >
        <span className="font-mono text-[11px] text-zinc-550 tracking-[0.25em] block uppercase mb-2 font-bold">
          {t("공식 개발 진압 약속", "ENGINEERING COMMITMENT")}
        </span>
        <p className="text-zinc-400 text-xs sm:text-[14px] leading-relaxed font-poppins italic max-w-2xl mx-auto">
          "{t(
            "“우리는 정직하고 투명한 기술력으로만 승부합니다. 일명 장비빨이나 기적적인 확률 장난질이 발붙이지 못하도록, 주먹 한 방의 물리 판정에 혼을 담아 Roblox의 미래 격투 표준을 재정의하겠습니다.”",
            "“We solve technical hurdles with code and math, not monetization gimmicks. Ensuring flawless hit registers and pure, unadulterated combat physics is our primary focus.”"
          )}"
        </p>
      </motion.div>
    </div>
  );
}
