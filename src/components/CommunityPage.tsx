import React from "react";
import { motion } from "motion/react";
import { Youtube, Users, MessageSquare, Play, Sparkles } from "lucide-react";

interface PageProps {
  lang: "KO" | "EN";
  t: (ko: string, en: string) => string;
}

export default function CommunityPage({ lang, t }: PageProps) {
  return (
    <div className="py-12 max-w-4xl mx-auto px-4 select-none animate-fadeIn">
      {/* title */}
      <div className="mb-12 text-center">
        <span className="font-mono text-xs text-zinc-500 tracking-[0.4em] block uppercase mb-2">
          {t("10 / 커뮤니티 대원 연대", "10 / COMMUNITY BRAWLER CLUSTERS")}
        </span>
        <h1 className="font-bebas text-5xl sm:text-6xl tracking-widest text-white uppercase italic">
          JOIN COMMUNITY
        </h1>
        <div className="w-16 h-1 bg-white mx-auto mt-4" />
      </div>

      <div className="max-w-2xl mx-auto text-center text-xs sm:text-sm text-zinc-400 font-poppins leading-relaxed mb-10">
        {t(
          "PUNCH OUT은 함께 주먹을 나르는 파이터들의 건전하고 묵직한 토론과 피드백을 동력 에너지로 사용하여 비상합니다. 실시간 콤보 공략 및 매칭 비평에 참여하세요.",
          "Our development cycle thrives on raw interaction and honest feedback from brawlers around the globe. Share insights, strategies, and counter-box patterns with fellow gamers."
        )}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        {/* Youtube Channel Promotion */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          className="p-6 bg-[#080808] border border-white/5 hover:border-white/10 rounded-lg flex flex-col justify-between"
        >
          <div>
            <div className="flex items-center gap-3 mb-4 text-red-500">
              <Youtube size={24} />
              <h3 className="font-bebas text-2xl tracking-wider text-white uppercase">{t("공식 유튜브 채널", "OFFICIAL YOUTUBE")}</h3>
            </div>
            <p className="text-zinc-400 text-xs sm:text-sm font-poppins leading-relaxed mb-6">
              {t(
                "PARK GON YAG 메인 개발자가 격주 단위로 연수하는 개발 과정 일람, 인프라 물리 타격 테스트 영상, 특수 버그 몬스터 사역 브이로그가 독점 공유 중입니다.",
                "Weekly dev vlog drops, engine showcasing, and combat updates are hosted exclusively by master creator PARK GON YAG."
              )}
            </p>
          </div>
          <a
            href="https://www.youtube.com/@PARKGONHA"
            target="_blank"
            rel="noreferrer"
            className="w-full py-2.5 bg-red-650 hover:bg-red-750 text-white font-mono text-xs font-bold tracking-widest uppercase text-center rounded transition-all flex items-center justify-center gap-2 border border-red-750"
          >
            <Play size={12} className="fill-current" />
            <span>@PARKGONHA YOUTUBE CHANNEL</span>
          </a>
        </motion.div>

        {/* Roblox Group Plans */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 }}
          className="p-6 bg-[#080808] border border-white/5 hover:border-white/10 rounded-lg flex flex-col justify-between"
        >
          <div>
            <div className="flex items-center gap-3 mb-4 text-zinc-400">
              <Users size={24} />
              <h3 className="font-bebas text-2xl tracking-wider text-white uppercase">{t("공식 ROBLOX 그룹 (준비 중)", "ROBLOX GROUP (PREPARING)")}</h3>
            </div>
            <p className="text-zinc-400 text-xs sm:text-sm font-poppins leading-relaxed mb-6">
              {t(
                "얼리액세스 베타 개통과 시점에 도는 동서양 서버 클랜 연동을 위해 Roblox 공식 커뮤니티 그룹 세팅에 착수하고 있습니다. 가문 영생을 위한 단체 유니폼을 고안하는 단계입니다.",
                "We are designing an official Roblox Group and pre-alpha badges to group and identify early access members and clan formations in the lobby."
              )}
            </p>
          </div>
          <div className="w-full py-2.5 bg-zinc-950 border border-zinc-900 text-zinc-650 font-mono text-xs font-bold tracking-widest uppercase text-center rounded select-none">
            ⏳ GROUP COMING SOON
          </div>
        </motion.div>
      </div>

      {/* Community Guidelines */}
      <div className="p-6 bg-[#050505] border border-white/5 rounded-lg">
        <div className="flex items-center gap-2 mb-3 text-white">
          <MessageSquare size={16} className="text-zinc-500" />
          <h4 className="font-bebas text-lg tracking-wider uppercase">{t("커뮤니티 파이팅 규칙", "FIGHTER COMPLIANCE RULES")}</h4>
        </div>
        <p className="text-zinc-500 text-xs font-poppins leading-relaxed">
          {t(
            "경기장 외부에서도 상대를 타격하는 비매너 트롤링, 거짓으로 점수를 쌓는 버그 유저 옹호, 또는 핵 클라이언트 유포 행위는 예고 없는 사전예약 정보 블랙리스트 등재 및 인게임 정교 테스팅 영구 자격 제명을 촉발합니다. 규칙을 중히 여기는 당당한 파이터만이 전상에 서서 웃을 수 있습니다.",
            "Toxic behavior, exploitation apologists, or sharing of script engines inside our communities will trigger instant, silent blacklisting from all preorder access database registers. Only chivalrous fighters are welcome."
          )}
        </p>
      </div>
    </div>
  );
}
