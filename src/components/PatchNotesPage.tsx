import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Plus, Minus, Search, Calendar, ChevronRight } from "lucide-react";

interface PageProps {
  lang: "KO" | "EN";
  t: (ko: string, en: string) => string;
}

export default function PatchNotesPage({ lang, t }: PageProps) {
  const [activeVersion, setActiveVersion] = useState<string | null>("0.2.5");

  const notes = [
    {
      version: "0.2.5",
      date: "2026-06-18",
      title: t("펀치 지연 보정 및 모조 오디오 합성 모듈 통합", "Lag Compensation & Custom Synthesizer"),
      status: "Pre-Alpha Dev",
      changes: [
        t("물리 충돌체 동기 밀리초 차이 보정 메커니즘 7단계 탑재 완료.", "Implemented a 7-tier millisecond hitbox latency check."),
        t("유저 조작 음향 반응을 위한 Web Audio 기반 복싱 임프레스 비주얼 조율.", "Configured dynamic punch synthesizer outputs based on input action durations."),
        t("사전예약 대원들을 위한 Google Authentication API 연동 오류 긴급 제압.", "Repaired backend Google Authentication state tracking and Firestore write exceptions."),
        t("유튜브 스트림 공식 채널 이동 링크 다각화 및 단일 통일 완료.", "Unified and locked official social route targets to the parkgonha master channel.")
      ]
    },
    {
      version: "0.2.0",
      date: "2026-05-12",
      title: t("넉백 물리 거깅 교정 및 대시 공격 연산 튜닝", "Knockback Adjustments & Movement Tuning"),
      status: "Sandbox Alpha",
      changes: [
        t("피격 거리가 고착화되거나 날아가는 연출이 비정상 수축하는 물리엔진 오류 보정.", "Corrected issues in knockback curve calculation where fighters fly off unpredictably."),
        t("대시 복싱 잽 전진 시 속도가 순간적으로 중첩되어 순간이동 효과를 내던 문제 해결.", "Solved keyframes where rapid click cues caused accidental dash frames."),
        t("장외 추락 시 낙사 트리거 판정 유한 범위 정교화 성립.", "Solidified ring-boundary height levels for death trigger triggers.")
      ]
    },
    {
      version: "0.1.0",
      date: "2026-03-01",
      title: t("핵심 복싱 격투엔진 코어 설계 및 기본 전장 준공", "Initial Combat Logic & Testing Grounds"),
      status: "Prototype Code",
      changes: [
        t("마법스킬 파워 등급 시스템 완전 영구 제거.", "Permanently removed all unrequested active skill slots and class parameters."),
        t("1대1 전면 수싸움을 위한 잽(Jab), 훅(Hook), 스트레이트(Straight) 공격 캔슬 프레임 집필.", "Wrote core canceling mechanics for Jab, Hook, and Straight combination inputs."),
        t("수동 및 자동 봇 소환을 이용한 멀티 인스턴스 피스트 파이트 프레임워크 준공.", "Assembled our physical multi-player engine to support localized stress-testing bots.")
      ]
    }
  ];

  return (
    <div className="py-12 max-w-4xl mx-auto px-4 select-none animate-fadeIn">
      {/* title */}
      <div className="mb-12 text-center">
        <span className="font-mono text-xs text-zinc-500 tracking-[0.4em] block uppercase mb-2">
          {t("06 / 개발 전개 로그 모음", "06 / PRODUCTION ARCHIVE")}
        </span>
        <h1 className="font-bebas text-5xl sm:text-6xl tracking-widest text-white uppercase italic">
          PATCH NOTES
        </h1>
        <div className="w-16 h-1 bg-white mx-auto mt-4" />
      </div>

      {/* Accordion List */}
      <div className="space-y-6">
        {notes.map((note) => {
          const isActive = activeVersion === note.version;
          return (
            <div
              key={note.version}
              className={`border rounded-lg overflow-hidden transition-all duration-300 ${
                isActive ? "border-white/15 bg-[#080808]" : "border-white/5 bg-[#030303] hover:border-white/10"
              }`}
            >
              {/* Accordion Trigger */}
              <button
                onClick={() => setActiveVersion(isActive ? null : note.version)}
                className="w-full p-5 sm:p-6 text-left flex flex-col sm:flex-row sm:items-center justify-between gap-4 select-none focus:outline-none"
              >
                <div>
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs font-bold px-2 py-0.5 bg-white/5 border border-white/10 rounded text-zinc-300 uppercase">
                      v{note.version}
                    </span>
                    <span className="font-mono text-[10px] text-zinc-500 flex items-center gap-1">
                      <Calendar size={11} /> {note.date}
                    </span>
                    <span className="font-mono text-[8px] tracking-widest text-[#888] font-bold uppercase hidden sm:inline">
                      {note.status}
                    </span>
                  </div>
                  <h3 className="font-bebas text-lg sm:text-xl tracking-wider text-white mt-2 uppercase">
                    {note.title}
                  </h3>
                </div>

                <div className="flex items-center gap-2 text-zinc-500 shrink-0 self-start sm:self-center">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-500 font-black">
                    {isActive ? t("접기", "COLLAPSE") : t("보기", "EXPAND")}
                  </span>
                  <div className={`transition-transform duration-300 ${isActive ? "rotate-90 text-white" : ""}`}>
                    <ChevronRight size={14} />
                  </div>
                </div>
              </button>

              {/* Accordion Content */}
              <AnimatePresence initial={false}>
                {isActive && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25 }}
                  >
                    <div className="p-6 pt-0 border-t border-white/5">
                      <span className="font-mono text-[9px] text-zinc-600 tracking-widest uppercase block mb-3">
                        {t("세부 변경 사항", "DETAILED ADJUSTMENTS")}
                      </span>

                      <ul className="space-y-3 font-poppins text-xs sm:text-sm text-zinc-400">
                        {note.changes.map((change, cIdx) => (
                          <li key={cIdx} className="flex gap-2.5 items-start">
                            <span className="text-zinc-600 font-black shrink-0 mt-0.5">•</span>
                            <span>{change}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </div>
  );
}
