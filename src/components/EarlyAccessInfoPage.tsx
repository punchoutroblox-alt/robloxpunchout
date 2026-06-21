import React from "react";
import { motion } from "motion/react";
import { HelpCircle, Sparkles, LogIn, AlertOctagon } from "lucide-react";

interface PageProps {
  lang: "KO" | "EN";
  t: (ko: string, en: string) => string;
  onOpenRegisterModal: () => void;
}

export default function EarlyAccessInfoPage({ lang, t, onOpenRegisterModal }: PageProps) {
  return (
    <div className="py-12 max-w-4xl mx-auto px-4 select-none">
      {/* title */}
      <div className="mb-12 text-center">
        <span className="font-mono text-xs text-zinc-500 tracking-[0.4em] block uppercase mb-2">
          {t("04 / 전장 사전 참가 요령", "04 / COMBAT ENTRANCE POLICY")}
        </span>
        <h1 className="font-bebas text-5xl sm:text-6xl tracking-widest text-white uppercase italic">
          EARLY ACCESS INFO
        </h1>
        <div className="w-16 h-1 bg-white mx-auto mt-4" />
      </div>

      {/* Hero promo message */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8 p-6 sm:p-8 bg-zinc-950 border border-zinc-800 rounded-lg text-center flex flex-col items-center"
      >
        <Sparkles size={28} className="text-zinc-400 mb-4 animate-pulse" />
        <h3 className="font-bebas text-2xl sm:text-3xl tracking-wider text-white mb-2 uppercase">
          {t("사전 예약 진행 중", "PRE-REGISTRATION IN PROGRESS")}
        </h3>
        <p className="max-w-md text-sm sm:text-[15.5px] text-zinc-400 font-poppins leading-relaxed mb-6">
          {t(
            "사전 예약 신청서는 구글 로그인을 통과해 단 단 몇 가지 정보(Roblox 닉네임, 디스코드 닉네임) 기입만으로 손쉽게 보안 제출 하실 수 있습니다.",
            "Complete our secure pre-registration form using Google sign-in to secure your early deployment entry, specifying only your Roblox and Discord handles."
          )}
        </p>
        <button
          onClick={onOpenRegisterModal}
          className="bg-white hover:bg-zinc-800 text-black hover:text-white border border-white font-mono text-sm font-black tracking-widest px-10 py-4 uppercase transition-all duration-300 rounded shadow-lg"
        >
          {t("지금 출시 알림 예약하기", "RESERVE MY SPOT NOW")}
        </button>
      </motion.div>

      {/* Detail sections grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
        {/* Participation methods */}
        <div className="p-6 bg-[#080808] border border-white/5 rounded-lg">
          <div className="flex items-center gap-3 mb-4 text-white">
            <LogIn size={20} />
            <h3 className="font-bebas text-xl sm:text-2xl tracking-wider">
              {t("참여 방법", "HOW TO PARTICIPATE")}
            </h3>
          </div>
          <ol className="space-y-3 font-poppins text-sm sm:text-[15px] text-zinc-350">
            <li className="flex gap-2">
              <span className="font-mono text-zinc-500 font-bold">1.</span>
              <span>{t("구글 계정으로 로그인 후 사전예약 양식을 작성합니다.", "Securely sign in using Google and complete the preorder application.")}</span>
            </li>
            <li className="flex gap-2">
              <span className="font-mono text-zinc-500 font-bold">2.</span>
              <span>{t("정식 개발 상태에 맞춰 발송되는 이메일 출시 알림을 대기합니다.", "Await our launch and server updates delivered to your registered inbox.")}</span>
            </li>
            <li className="flex gap-2">
              <span className="font-mono text-zinc-500 font-bold">3.</span>
              <span>{t("베타 가문 전용 Roblox 링크를 수신 받아 참전합니다.", "Receive your private test server links and join the arena fight.")}</span>
            </li>
          </ol>
        </div>

        {/* 100 ROBUX GATE DETAILS */}
        <div className="p-6 bg-[#080808] border border-white/5 rounded-lg relative overflow-hidden">
          <div className="absolute top-0 right-0 py-1 px-3 bg-white/5 border-l border-b border-white/10 font-mono text-[8px] tracking-widest text-zinc-400 font-black uppercase">
            {t("공식 참여 규격", "PARTICIPATION BLOCKER")}
          </div>
          <div className="flex items-center gap-3 mb-4 text-white">
            <HelpCircle size={20} />
            <h3 className="font-bebas text-xl sm:text-2xl tracking-wider">
              {t("100 Robux 얼리액세스 참여 비용 안내", "100 ROBUX PARTICIPATION REQUIREMENT")}
            </h3>
          </div>
          <p className="text-zinc-400 text-sm sm:text-[15.5px] leading-relaxed font-poppins mb-2">
            {t(
              "PUNCH OUT은 정식 출시 전 얼리액세스 참여 시 약 100 Robux의 비용이 발생할 수 있습니다. 이는 정식 출시 전에 사전에 참여하여 전장 밸런스를 함께 다듬고자 하시는 대원분들을 위한 참여 비용입니다.",
              "PUNCH OUT may incur a cost of about 100 Robux when participating in Early Access before the official release. This serves as a participation fee for players who wish to access the early test environments."
            )}
          </p>
          <p className="text-zinc-500 text-xs sm:text-[13px] leading-relaxed font-poppins">
            {t(
              "해당 비용은 무분별하게 유입되는 봇 테러 및 어뷰징 트래픽을 원천 방지하고, 쾌적하고 균형 잡힌 저지연(Low Ping) 테스트 구동 환경을 보존하기 위해 책정된 안전 참여 인가 장치입니다.",
              "This standard fee is designed to keep server instances secure from automated bot sweeps and high-frequency spammers, ensuring low latency and clean brawling environments for real testers."
            )}
          </p>
        </div>
      </div>

      {/* Precautions warnings */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="p-6 bg-[#0c0505] border border-red-950/30 rounded-lg"
      >
        <div className="flex items-center gap-3 mb-3 text-red-200">
          <AlertOctagon size={20} className="shrink-0 text-red-400" />
          <h3 className="font-bebas text-lg sm:text-xl tracking-wider uppercase">
            {t("주의 사항 (MUST READ PRECAUTIONS)", "STRICT COMPLIANCE PRECAUTIONS")}
          </h3>
        </div>
        <ul className="space-y-3 font-poppins text-sm text-zinc-400 leading-relaxed">
          <li className="flex items-start gap-2">
            <span className="text-red-900 font-bold shrink-0 mt-0.5">•</span>
            <span>{t("얼리액세스 신청은 1개 구글 계정당 단 한 번만 온체인 허용됩니다.", "Reservations are strictly limited to one submission per verified Google account.")}</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-red-900 font-bold shrink-0 mt-0.5">•</span>
            <span>{t("허위 닉네임 기재 시 향후 출시 혜택 수여 가선권 부여 리스트에서 영구 박탈 처리될 수 있습니다.", "Providing fake Roblox handles will lead to deletion from all early tester reward lists.")}</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-red-900 font-bold shrink-0 mt-0.5">•</span>
            <span>{t("출시 일자는 격주 실시간 개발 조율에 맞춰 유연하게 변동될 수 있습니다.", "Official target launch dates are highly subject to change as testing milestones evolve.")}</span>
          </li>
        </ul>
      </motion.div>
    </div>
  );
}
