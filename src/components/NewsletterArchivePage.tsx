import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Mail, ChevronDown, ChevronUp, Calendar } from "lucide-react";

interface PageProps {
  lang: "KO" | "EN";
  t: (ko: string, en: string) => string;
}

export default function NewsletterArchivePage({ lang, t }: PageProps) {
  const archives = [
    {
      id: "june-2026",
      title: t("아레나 연동 소통용 공식 포털 런칭 (6월호)", "Official Arena Web Hub Live Deployment (June Update)"),
      date: "2026-06-15",
      summary: t(
        "Gmarket Sans 공식 국문 정체성을 확립하고 피지컬 격투 매니아들의 소통을 위한 프레임 연동단을 완성했습니다.",
        "Launched the central communication hub and implemented 100% Gmarket Sans typography standards."
      ),
      content: t(
        "반갑습니다, 전국의 파이터 여러분! 2026년 6월, 마침내 PUNCH OUT의 대외 소통 소프리인 공식 홈페이지가 성공적으로 배포 완료되었습니다. 이번 배포판은 모바일/태블릿 반응형 타율을 100% 확보하고, 개발진의 핵심 게임 철학(Why Punch Out, Changelog)을 여과 없이 공개해 투명성을 확보했습니다. 또한 정식 런칭 시 등록한 메일 주소로 연동 알림을 보내주는 실시간 메일 DB 구축도 마무리되었습니다. 2027년을 향해 힘차게 전진하겠습니다.",
        "Greetings, Fighters! In June 2026, we deployed our official communications gateway out to the web brawling community. Featuring 100% responsive frame limits, precise typography constraints, and instant layout options. It lets candidates analyze our combat philosophy, check patch-notes indexes, and subscribe to push-notifications. We move closer to our 2027 preservation goals every hour."
      )
    },
    {
      id: "may-2026",
      title: t("얼리액세스 권한 사전 규정 및 설계 완수 (5월호)", "Early Access Parameters & Logistics Finalized (May Update)"),
      date: "2026-05-18",
      summary: t(
        "얼리액세스 참여를 원하는 파이터분들을 위한 요건과 예약 대항 모듈 설계를 마무리했습니다.",
        "Designed the backend queueing system for supporters aiming to book Early Access profiles."
      ),
      content: t(
        "5월 소식입니다! 본 프로젝트는 정식 출시 전 얼리액세스 예약 시 약 100 Robux의 단순 참여 비용이 발생할 수 있습니다. 당사의 마인드 수칙에 따라, 어떠한 과금 보상이 무상 지급되지 않는다는 점을 명확히 고수합니다. 얼리액세스 참여 요금은 오직 정식 런칭 전 얼리액세스 단계의 가동 비용(서버 임대 및 격투 엔진 조율비)을 목적으로 설계되어 있습니다. 진솔하게 투지와 피지컬 실력 판정으로만 대결할 준비를 마쳐주십시오.",
        "May newsletter update! PUNCH OUT may require an early access fee of around 100 Robux during soft launch testing. Per our integrity rules, we clarify that the 100 Robux is an Early Access Participation Fee, NOT a pay-for-victory ticket. We do not distribute virtual booster badges, material titles, or cheat codes. We strive for absolute combative parity where reflexes dictate ratings."
      )
    }
  ];

  const [expandedId, setExpandedId] = useState<string | null>("june-2026");

  const toggleExpand = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <div className="py-12 max-w-4xl mx-auto px-4 select-none animate-fadeIn">
      {/* Page Header */}
      <div className="mb-12 text-center">
        <span className="font-mono text-xs text-zinc-500 tracking-[0.4em] block uppercase mb-2">
          {t("09 / 과거 개발 아카이브 모음", "09 / HISTORIC NEWSLETTERS BOOK")}
        </span>
        <h1 className="font-bebas text-5xl sm:text-6xl tracking-widest text-white uppercase italic">
          NEWSLETTER ARCHIVE
        </h1>
        <div className="w-16 h-1 bg-white mx-auto mt-4" />
        <p className="text-zinc-400 font-poppins text-xs sm:text-sm max-w-lg mx-auto mt-4 leading-relaxed">
          {t(
            "PUNCH OUT의 기획과 여정이 시작되었을 때부터 매월 발행된 공식 기술 서신들을 이곳에서 투명하게 열람하실 수 있습니다.",
            "Read historic circular correspondence and development letters tracking PUNCH OUT's progress logs."
          )}
        </p>
      </div>

      {/* Accordion List */}
      <div className="space-y-4">
        {archives.map((newsletter) => {
          const isExpanded = expandedId === newsletter.id;
          return (
            <div
              key={newsletter.id}
              className="bg-[#080808] border border-white/5 rounded-lg overflow-hidden transition-colors"
            >
              {/* Accordion Trigger Header */}
              <button
                onClick={() => toggleExpand(newsletter.id)}
                className="w-full p-5 sm:p-6 text-left flex items-start justify-between gap-4 hover:bg-zinc-950 transition-colors"
              >
                <div>
                  <div className="flex items-center gap-2.5 text-zinc-500 font-mono text-[10px] sm:text-xs mb-2">
                    <Calendar size={12} className="text-zinc-605" />
                    <span>{newsletter.date}</span>
                  </div>
                  <h3 className="font-gmarket font-bold text-sm sm:text-base text-white tracking-wide leading-snug">
                    {newsletter.title}
                  </h3>
                  <p className="text-zinc-400 font-poppins text-xs leading-relaxed mt-2 line-clamp-1">
                    {newsletter.summary}
                  </p>
                </div>

                <div className="bg-zinc-900 size-8 rounded border border-white/5 flex items-center justify-center text-zinc-400 shrink-0 mt-2">
                  {isExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                </div>
              </button>

              {/* Expandable Content Area */}
              <AnimatePresence initial={false}>
                {isExpanded && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="border-t border-white/5 p-5 sm:p-6 bg-black/40 text-zinc-400 font-poppins text-xs sm:text-sm leading-relaxed whitespace-pre-line">
                      {newsletter.content}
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
