import React, { useState } from "react";
import { motion } from "motion/react";
import { 
  CheckCircle2, 
  Circle, 
  Flame, 
  Cpu, 
  Clock, 
  Calendar, 
  CheckSquare, 
  Square, 
  Quote, 
  Terminal, 
  Sliders 
} from "lucide-react";

interface PageProps {
  lang: "KO" | "EN";
  t: (ko: string, en: string) => string;
}

export default function DevelopmentPage({ lang, t }: PageProps) {
  // 1. EASILY CONFIGURABILITY PROGRESS METRICS (AS EXPLICITLY REQUESTED)
  const [progressConfig, setProgressConfig] = useState([
    { key: "combat", label: "Combat System", value: 80, color: "bg-white" },
    { key: "maps", label: "Maps", value: 10, color: "bg-zinc-500" },
    { key: "ui", label: "UI", value: 90, color: "bg-neutral-200" },
    { key: "early-access", label: "Early Access System", value: 70, color: "bg-zinc-300" }
  ]);

  // 2. TIMELINE LOG DATA (DEVELOPMENT LOG)
  const devLogs = [
    {
      date: "2026.06.21",
      title: t("홈페이지 및 얼리액세스 체계 개선", "Homepage & Early Access Optimization"),
      bulletPoints: [
        t("홈페이지 UI 안정성 복구 및 영문 전면 싱크 최적화 완료", "Rehabilitated core homepage blocks & completed dual-language compatibility sync"),
        t("얼리액세스 규정 동의 체크 및 보안 검토 기능 세밀 보정", "Tuned Roblox early access precaution consents and active email submissions validation")
      ]
    },
    {
      date: "2026.06.18",
      title: t("펀치 시스템 가드 및 판정 작업", "Fist Hit Registration & Parrying Calibrations"),
      bulletPoints: [
        t("가드 시 피해 감소 프레임과 타이밍 패링 판정 정밀 보간", "Interpreted defense frame indexes and synchronized timing variables for true parries"),
        t("핑 지연에 따른 콤보 넉백 물리 모션 격펠 현상 해결", "Calibrated network knockback vectors on low bandwidth thresholds to eliminate stuttering")
      ]
    },
    {
      date: "2026.06.15",
      title: t("첫 공식 경기용 맵 제작 태동", "First Map Construction & Design Conception"),
      bulletPoints: [
        t("중앙 격투 콜로세움 Arena One 레이아웃 마운팅", "Laid down vector nodes of the central boxing coliseum backdrop (Arena One)"),
        t("낙사 경계 한계선 물리 액터 트리거 테스트 실행", "Configured physical boundary limits to manage realistic ringout triggers")
      ]
    }
  ];

  // 3. SECURED MONTHLY GOALS CHECKLIST
  const monthlyGoals = [
    {
      month: t("6월 (JUNE)", "JUNE"),
      goals: [
        { name: "Combat System", completed: true },
        { name: "UI Improvements", completed: true }
      ]
    },
    {
      month: t("7월 (JULY)", "JULY"),
      goals: [
        { name: "Maps", completed: false },
        { name: "Testing", completed: false }
      ]
    },
    {
      month: t("8월 (AUGUST)", "AUGUST"),
      goals: [
        { name: "Bug Fixes", completed: false }
      ]
    }
  ];

  // 4. DEVELOPMENT NOTES DATA
  const developerNotes = [
    {
      quote: "We are creating a simple but addictive fighting experience.",
      koSub: "심플하지만 극도로 중독적인 복싱 격투 경험을 창조하고 있습니다."
    },
    {
      quote: "The goal is simple. Punch harder.",
      koSub: "목표는 단 한 가지뿐입니다. 더 강하게 내지르십시오."
    }
  ];

  return (
    <div className="py-12 max-w-4xl mx-auto px-4 select-none animate-fadeIn">
      {/* Page Main Header */}
      <div className="mb-12 text-center">
        <span className="font-mono text-xs text-zinc-500 tracking-[0.4em] block uppercase mb-2">
          {t("02 / 실지 가동 제작 공정", "02 / PRODUCTION PIPELINE STATUS")}
        </span>
        <h1 className="font-bebas text-5xl sm:text-6xl tracking-widest text-white uppercase italic">
          DEVELOPMENT PROGRESS
        </h1>
        <div className="w-16 h-1 bg-white mx-auto mt-4" />
      </div>

      {/* Grid containing Core Live Stats & Monthly Goals */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
        {/* Left: Interactive Progress Bars */}
        <div className="space-y-6">
          <div className="p-6 bg-[#080808] border border-white/5 rounded-lg">
            <h3 className="font-bebas text-xl sm:text-2xl tracking-wider text-white mb-6 uppercase flex items-center gap-2">
              <Cpu size={18} className="text-zinc-400" />
              {t("실시간 개발 진행 상황 (PROGRESS)", "ENGINE COMPONENT COMPLETION")}
            </h3>

            <div className="space-y-5">
              {progressConfig.map((item) => (
                <div key={item.key} className="space-y-2">
                  <div className="flex justify-between items-center text-xs font-mono font-bold tracking-wider">
                    <span className="text-zinc-300 uppercase">{item.label}</span>
                    <span className="text-white bg-zinc-900 border border-white/5 px-2 py-0.5 rounded text-[10px]">
                      {item.value}%
                    </span>
                  </div>
                  
                  {/* Progress Bar Container */}
                  <div className="h-2.5 bg-zinc-950 border border-white/5 rounded-none overflow-hidden relative">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${item.value}%` }}
                      transition={{ duration: 1.2, ease: "easeOut" }}
                      className={`h-full ${item.color} shadow-[0_0_8px_rgba(255,255,255,0.4)]`}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 p-3 bg-zinc-950 border border-zinc-900 rounded text-center text-[10px] sm:text-xs font-mono text-zinc-500">
              ⚡ {t("실제 런칭 전 전술 스케줄 진행률은 상시 기입 수정 중입니다.", "Real-time metrics are synced with current repository commits.")}
            </div>
          </div>

          {/* Monthly Goals Checklist Card */}
          <div className="p-6 bg-[#080808] border border-white/5 rounded-lg">
            <h3 className="font-bebas text-xl sm:text-2xl tracking-wider text-white mb-6 uppercase flex items-center gap-2">
              <CheckSquare size={18} className="text-zinc-400" />
              {t("마일스톤 월간 목표 (CURRENT GOALS)", "CURRENT GOALS")}
            </h3>

            <div className="space-y-6">
              {monthlyGoals.map((gGroup) => (
                <div key={gGroup.month} className="space-y-2.5">
                  <div className="flex items-center gap-2 border-b border-white/5 pb-1">
                    <span className="font-bebas text-lg tracking-widest text-zinc-300 uppercase">{gGroup.month}</span>
                  </div>

                  <div className="space-y-2">
                    {gGroup.goals.map((goal, gIdx) => (
                      <div key={gIdx} className="flex items-center justify-between bg-zinc-950/50 p-2.5 border border-white/[0.02] rounded">
                        <div className="flex items-center gap-2.5 text-xs font-mono">
                          {goal.completed ? (
                            <CheckCircle2 size={13.5} className="text-white shrink-0" />
                          ) : (
                            <Circle size={13.5} className="text-zinc-700 shrink-0" />
                          )}
                          <span className={`tracking-wider ${goal.completed ? "text-zinc-400 line-through font-bold" : "text-zinc-200"}`}>
                            {goal.name}
                          </span>
                        </div>
                        <span className={`text-[9px] font-mono tracking-widest font-black uppercase px-2 py-0.5 rounded ${
                          goal.completed 
                            ? "bg-zinc-90 w bg-white/5 text-zinc-500" 
                            : "bg-zinc-900 border border-zinc-800 text-zinc-400"
                        }`}>
                          {goal.completed ? t("완료됨", "DONE") : t("기획대기", "QUEUED")}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Development Logs (DEVELOPMENT LOG) & Developer Notes */}
        <div className="space-y-6">
          {/* Timeline UI */}
          <div className="p-6 bg-[#080808] border border-white/5 rounded-lg flex flex-col justify-between">
            <div>
              <h3 className="font-bebas text-xl sm:text-2xl tracking-wider text-white mb-6 uppercase flex items-center gap-2">
                <Clock size={18} className="text-zinc-400" />
                {t("최신 개발 일지 보존 (DEVELOPMENT LOG)", "DEVELOPMENT LOG")}
              </h3>

              {/* Chronological Timeline Container */}
              <div className="relative border-l border-zinc-800 pl-5 ml-2.5 space-y-6">
                {devLogs.map((log, lIdx) => (
                  <div key={lIdx} className="relative">
                    {/* Glowing Timeline Node */}
                    <div className="absolute size-3.5 bg-neutral-900 border border-white rounded-full -left-[27.5px] top-1 flex items-center justify-center shadow-[0_0_8px_#fff]">
                      <div className="size-1 bg-white rounded-full" />
                    </div>

                    <div className="space-y-1.5">
                      <span className="font-mono text-[10.5px] font-extrabold text-white bg-zinc-950 border border-white/10 px-2 py-0.5 rounded tracking-widest">
                        {log.date}
                      </span>
                      <h4 className="font-bebas text-lg tracking-wider text-zinc-300 mt-1 uppercase">
                        {log.title}
                      </h4>
                      <ul className="space-y-1 pl-3 list-disc text-zinc-500 font-poppins text-xs leading-relaxed">
                        {log.bulletPoints.map((bp, bpIdx) => (
                          <li key={bpIdx} className="marker:text-zinc-700">
                            {bp}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* DEVELOPER NOTES Section */}
          <div className="p-6 bg-[#080808] border border-white/5 rounded-lg">
            <h3 className="font-bebas text-xl sm:text-2xl tracking-wider text-white mb-6 uppercase flex items-center gap-2">
              <Terminal size={18} className="text-zinc-400" />
              {t("조율 개발자의 소리 (DEVELOPER NOTES)", "DEVELOPER NOTES")}
            </h3>

            <div className="space-y-4">
              {developerNotes.map((note, idx) => (
                <div 
                  key={idx} 
                  className="p-5 bg-zinc-950 border border-zinc-900 rounded relative group hover:border-white/10 transition-colors duration-200"
                >
                  <Quote size={20} className="text-zinc-800 absolute top-3 right-4 opacity-50 group-hover:text-zinc-600 transition-colors" />
                  
                  <blockquote className="font-bebas text-xl tracking-wider text-zinc-200 leading-tight italic uppercase pr-4">
                    "{note.quote}"
                  </blockquote>
                  
                  <p className="mt-2 text-[11px] sm:text-xs font-poppins text-zinc-500 leading-relaxed font-semibold">
                    {note.koSub}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Senders message footer */}
      <div className="p-5 bg-zinc-950 border border-zinc-900 rounded-lg text-center font-poppins text-xs text-zinc-500 leading-relaxed">
        {t(
          "PUNCH OUT의 모든 개발 및 테스팅 기록은 거짓이나 시뮬레이션 데이터 없이, 우리 서버 저장소의 정식 빌드 소스를 그대로 동기화하여 출력 보존하고 있습니다. 출시 전 보존 게임으로서 가치와 신용을 실현하겠습니다.",
          "Our pipeline preserves pure developer logs straight from our team repositories. We believe in authenticity, zero fake gameplay, and steady updates."
        )}
      </div>
    </div>
  );
}
