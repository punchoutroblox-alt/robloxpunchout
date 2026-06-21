import React, { useState } from "react";
import { motion } from "motion/react";
import { CheckSquare, Square, ClipboardList, PenTool } from "lucide-react";

interface PageProps {
  lang: "KO" | "EN";
  t: (ko: string, en: string) => string;
}

export default function FoundersDeskPage({ lang, t }: PageProps) {
  // To-Do list items representing current real task tracking of PARK GON YAG
  const [todos, setTodos] = useState([
    { id: 1, text: t("로컬 타격 예측 물리학 시스템 설계 및 무마찰 넉백 검정", "Design client prediction physics logic and smooth knockback testings"), completed: true, stamp: "COMPLETED" },
    { id: 2, text: t("수포자 방지용 복싱 중량 가속 역학 계수 미세 피드백 반영", "Verify mass and friction-accel formulas based on target body sizes"), completed: true, stamp: "COMPLETED" },
    { id: 3, text: t("Gmarket Sans 한국어 서체 가이드 가속 공식 사이트 적용", "Enforce 100% Gmarket Sans typography standards inside web pages"), completed: true, stamp: "COMPLETED" },
    { id: 4, text: t("UI 폴리싱 및 다국어 실시간 레이아웃 보존성 디버그", "Polish responsive UI layouts and verify dual localization grids"), completed: false, stamp: "50% HARDENED" },
    { id: 5, text: t("로블록스 조인트 파츠 물리 반응 구조 리셋 및 파트 디코드", "Reset joint parts reaction constraints in active Roblox workspace"), completed: false, stamp: "ON RE-QUEUE" },
    { id: 6, text: t("출시 아레나 맵 Alpha 및 Beta 내부 프레임 파티션 빌드", "Build frame partitions inside experimental Labs Alpha & Beta"), completed: false, stamp: "PLANNING" }
  ]);

  return (
    <div className="py-12 max-w-4xl mx-auto px-4 select-none animate-fadeIn">
      {/* Page Header */}
      <div className="mb-12 text-center">
        <span className="font-mono text-xs text-zinc-500 tracking-[0.4em] block uppercase mb-2">
          {t("06 / 박곤약 창업자 집무 소식 책상", "06 / FOUNDER WORKSTATION LEDGER")}
        </span>
        <h1 className="font-bebas text-5xl sm:text-6xl tracking-widest text-white uppercase italic">
          FOUNDER'S DESK
        </h1>
        <div className="w-16 h-1 bg-white mx-auto mt-4" />
        <p className="text-zinc-400 font-poppins text-xs sm:text-sm max-w-lg mx-auto mt-4 leading-relaxed">
          {t(
            "창립자 PARK GON YAG가 2027년 격투 혁명 선도를 위해 현재 집무실 데스크 위에서 다듬고 해결해 나가는 실시간 작업 현황 명판입니다.",
            "A real-time workspace ledger mapping out current engineering priorities tackled by Founder Park Gon Yag on his desk."
          )}
        </p>
      </div>

      {/* Main Focus Header Card */}
      <div className="bg-[#080808] border border-white/5 rounded-lg p-6 sm:p-8 mb-10 relative overflow-hidden">
        <div className="absolute -top-10 -right-10 w-32 h-32 bg-white/[0.01] rounded-full blur-2xl" />
        <div className="flex items-center gap-3.5 mb-4">
          <PenTool className="text-zinc-400" size={20} />
          <span className="font-mono text-xs text-zinc-400 tracking-wider uppercase font-bold">
            {t("현재 최고 우선순위 초점", "CURRENT STRATEGIC PRIORITIES")}
          </span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-black/40 border border-zinc-900 p-4 rounded text-center">
            <span className="font-bebas text-[11px] text-zinc-500 tracking-widest block uppercase mb-1">MODULE 1</span>
            <span className="font-bebas text-lg text-white tracking-wider block">COMBAT SYSTEM</span>
            <span className="text-[9px] font-mono text-green-400 uppercase mt-1 block">90% READY</span>
          </div>
          <div className="bg-black/40 border border-zinc-900 p-4 rounded text-center">
            <span className="font-bebas text-[11px] text-zinc-500 tracking-widest block uppercase mb-1">MODULE 2</span>
            <span className="font-bebas text-lg text-white tracking-wider block">UI POLISHING</span>
            <span className="text-[9px] font-mono text-amber-500 uppercase mt-1 block">IN-FLIGHT</span>
          </div>
          <div className="bg-black/40 border border-zinc-900 p-4 rounded text-center">
            <span className="font-bebas text-[11px] text-zinc-500 tracking-widest block uppercase mb-1">MODULE 3</span>
            <span className="font-bebas text-lg text-white tracking-wider block">EARLY SYSTEM</span>
            <span className="text-[9px] font-mono text-green-400 uppercase mt-1 block">95% HARDENED</span>
          </div>
          <div className="bg-black/40 border border-zinc-900 p-4 rounded text-center">
            <span className="font-bebas text-[11px] text-zinc-500 tracking-widest block uppercase mb-1">MODULE 4</span>
            <span className="font-bebas text-lg text-white tracking-wider block">MAPS LAB</span>
            <span className="text-[9px] font-mono text-zinc-600 block uppercase mt-1">PLANNING</span>
          </div>
        </div>
      </div>

      {/* Todo list board */}
      <div className="bg-[#050505] border border-white/5 rounded-lg p-6 sm:p-8">
        <div className="flex items-center gap-2 mb-6">
          <ClipboardList size={18} className="text-zinc-500" />
          <h2 className="font-bebas text-xl text-white tracking-widest uppercase italic">
            DEVELOPMENT BOARD / ACTION PROTOCOLS
          </h2>
        </div>

        <div className="space-y-3.5">
          {todos.map((todo) => (
            <div
              key={todo.id}
              className={`p-4 rounded border flex items-start gap-3.5 transition-all ${
                todo.completed
                  ? "bg-zinc-950/40 border-zinc-900 text-zinc-500"
                  : "bg-[#090909] border-white/5 text-zinc-300"
              }`}
            >
              <div className="shrink-0 mt-0.5">
                {todo.completed ? (
                  <CheckSquare size={16} className="text-zinc-600" />
                ) : (
                  <Square size={16} className="text-amber-500" />
                )}
              </div>
              <div className="flex-1 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                <span className={`text-[11px] sm:text-xs font-poppins leading-relaxed ${todo.completed ? "line-through opacity-70" : ""}`}>
                  {todo.text}
                </span>

                <span className={`px-2 py-0.5 rounded text-[8px] font-mono font-bold tracking-widest uppercase sm:self-center ${
                  todo.completed
                    ? "bg-zinc-905 text-zinc-600 border border-zinc-900"
                    : "bg-amber-955 text-amber-500 border border-amber-900/40 animate-pulse"
                }`}>
                  {todo.stamp}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
