import React from "react";
import { motion } from "motion/react";
import Logo from "./Logo";
import { ShieldCheck, Eye, Compass } from "lucide-react";

interface PageProps {
  lang: "KO" | "EN";
  t: (ko: string, en: string) => string;
}

export default function BehindTheLogoPage({ lang, t }: PageProps) {
  return (
    <div className="py-12 max-w-4xl mx-auto px-4 select-none animate-fadeIn">
      {/* Page Header */}
      <div className="mb-12 text-center">
        <span className="font-mono text-xs text-zinc-500 tracking-[0.4em] block uppercase mb-2">
          {t("15 / 공식 로고 디자인 가치 철학", "15 / BRAND IDENTITIES & DESIGN BLUEPRINTS")}
        </span>
        <h1 className="font-bebas text-5xl sm:text-6xl tracking-widest text-white uppercase italic">
          BEHIND THE LOGO
        </h1>
        <div className="w-16 h-1 bg-white mx-auto mt-4" />
        <p className="text-zinc-400 font-poppins text-xs sm:text-sm max-w-lg mx-auto mt-4 leading-relaxed">
          {t(
            "아레나의 상징이자 파이터들의 자긍심이 되는 PUNCH OUT의 로고 표식 디자인에 얽힌 철학적 가치를 소개합니다.",
            "Introducing the design directives, symmetry math, and core values backing our brawler emblem."
          )}
        </p>
      </div>

      {/* Main Logo showcase block */}
      <div className="bg-[#050505] border border-white/5 rounded-lg p-8 sm:p-12 mb-10 flex flex-col items-center justify-center text-center">
        <div className="mb-10 max-w-full">
          <Logo className="h-20 sm:h-28" showSubText={true} subTextClassName="text-[10px] tracking-[0.4em]" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left max-w-3xl leading-relaxed">
          <div className="p-5 bg-zinc-950 border border-zinc-900 rounded">
            <span className="font-bebas text-[#fff] tracking-wider block mb-2 text-lg uppercase">
              1. PURE BRUTALIST SYMMETRY / 정직한 대칭
            </span>
            <p className="text-zinc-400 text-xs sm:text-[13px] font-poppins">
              {t(
                "로고는 어떠한 기하학적 굴곡이나 불필요한 장식 없이 단단하고 직관적인 선으로 채워져 있습니다. 이는 수많은 장식적인 요소와 기만적인 편법들을 걷어내고, 오직 주먹 하나 대칭된 조건에서 실력만으로 승부한다는 오프라인 복싱의 야성을 대변합니다.",
                "The typography contains solid, unyielding lines without synthetic visual gradients. This embodies our commitment to stripping away paid boosters to preserve raw combative mechanics."
              )}
            </p>
          </div>

          <div className="p-5 bg-zinc-950 border border-zinc-900 rounded">
            <span className="font-bebas text-[#fff] tracking-wider block mb-2 text-lg uppercase">
              2. BOLD CONTRAST LINE / 극단적인 고대비
            </span>
            <p className="text-zinc-400 text-xs sm:text-[13px] font-poppins">
              {t(
                "깊이감 있는 어둠 위에서 강렬한 백색 단어로 출력되는 고대비 표구는 회색조가 없는 투명한 승패 판정을 대변합니다. 전장에서 무너지는 피격자 혹은 우뚝 서 있는 승리자, 오직 흑과 백의 선명한 결과를 아레나 캔버스 위에 펼칩니다.",
                "High-contrast configurations evoke the clarity of brawling outcomes. You are either the victor standing or the knockdown vector sliding on the canvas. No gray areas remain."
              )}
            </p>
          </div>
        </div>
      </div>

      {/* Founder signature quote container */}
      <div className="bg-[#080808] border border-white/5 rounded-lg p-6 sm:p-8 text-center max-w-lg mx-auto">
        <span className="font-mono text-[9px] text-zinc-650 tracking-[0.3em] uppercase block mb-4">FOUNDER MEMO STATEMENT</span>
        <blockquote className="text-zinc-400 italic font-poppins text-xs sm:text-sm leading-relaxed mb-6">
          "PUNCH OUT의 글꼴과 로고 표구는 웅장해지거나 과시하기 위해 조각되지 않았습니다. 단지 주먹을 마주하는 모든 파이터분들의 확고한 투지만을 소박하게 모셔두었을 뿐입니다."
        </blockquote>
        <div className="text-zinc-500 font-mono text-xs uppercase tracking-widest">
          — PARK GON YAG
          <span className="block text-[10px] text-zinc-600 font-normal lowercase mt-0.5">Founder of Punch Out</span>
        </div>
      </div>
    </div>
  );
}
