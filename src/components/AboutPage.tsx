import React from "react";
import { motion } from "motion/react";
import { Compass, BookOpen, Target, Shield } from "lucide-react";

interface PageProps {
  lang: "KO" | "EN";
  t: (ko: string, en: string) => string;
}

export default function AboutPage({ lang, t }: PageProps) {
  return (
    <div className="py-12 max-w-4xl mx-auto px-4 select-none">
      {/* Page Title */}
      <div className="mb-12 text-center">
        <span className="font-mono text-xs text-zinc-500 tracking-[0.4em] block uppercase mb-2">
          {t("01 / 전장 철학 및 정체성", "01 / FIELD PHILOSOPHY & IDENTITY")}
        </span>
        <h1 className="font-bebas text-5xl sm:text-6xl tracking-widest text-white uppercase italic">
          ABOUT PUNCH OUT
        </h1>
        <div className="w-16 h-1 bg-white mx-auto mt-4" />
      </div>

      {/* Intro section */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-[#080808] border border-white/5 rounded-lg p-6 sm:p-8 mb-8"
      >
        <span className="font-mono text-[10px] text-zinc-600 tracking-widest uppercase block mb-1">
          {t("슬로건", "SLOGAN")}
        </span>
        <blockquote className="font-bebas text-3xl sm:text-4.5xl text-zinc-300 tracking-wider mb-6 leading-tight italic">
          "{t("스펙타클한 스킬 보단, 정교하게 가감되는 주먹 한 방의 진가.", "AUTHENTIC BATTLE COMES FROM PURE KNUCKLES, NOT SHADOWY SKILLS.")}"
        </blockquote>
        <p className="text-zinc-400 text-sm sm:text-[15.5px] leading-relaxed font-poppins">
          {t(
            "PUNCH OUT은 플레이어들이 같은 공간에서 만나 오직 맨주먹으로 싸우는 Roblox PvP 경기입니다. 총, 마법, 초능력, 소환술 그리고 불투명한 장비 스펙이 완전히 배제된 극도의 실축 지향 복싱 격투 전장을 만듭니다.",
            "PUNCH OUT is an intense raw-knuckles Roblox PvP fighting arena where combatants settle scores purely with iron-clad fists. Every gun, spell, superpower, and pay-to-win stat modifier has been strictly outlawed to bring you the ultimate realism in boxing combat."
          )}
        </p>
      </motion.div>

      {/* Grid: Goals & Philosophy */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        {/* Game Goal */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 }}
          className="p-6 bg-[#0a0a0a] border border-white/5 rounded-lg"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="mt-1 p-2 rounded bg-white/5 text-white">
              <Target size={20} />
            </div>
            <h3 className="font-bebas text-xl sm:text-2xl tracking-wider text-white">
              {t("게임의 목표", "GAME GOALS")}
            </h3>
          </div>
          <p className="text-zinc-400 text-sm sm:text-[15.5px] leading-relaxed font-poppins">
            {t(
              "우리의 골자는 단순하고 묵직합니다. 현란하지만 무의미한 연출 보단, 공평하고 예측 가능한 프레임 격투 구도를 구현하여 오직 실력과 피지컬 리딩만으로 상대를 제압하는 최고 수준의 e스포츠형 피스트 파이트를 구축하는 것입니다.",
              "Our focus is heavy and absolute. Instead of flashy but empty graphics, we implement an esports-grade, frame-accurate physics model. The outcome depends purely on reflexes, reach management, block timing, and raw tactical reading."
            )}
          </p>
        </motion.div>

        {/* Philosophy */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="p-6 bg-[#0a0a0a] border border-white/5 rounded-lg"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="mt-1 p-2 rounded bg-white/5 text-white">
              <Compass size={20} />
            </div>
            <h3 className="font-bebas text-xl sm:text-2xl tracking-wider text-white">
              {t("게임 철학", "GAME PHILOSOPHY")}
            </h3>
          </div>
          <p className="text-zinc-400 text-sm sm:text-[15.5px] leading-relaxed font-poppins">
            {t(
              "철저한 유저 가치 보존과 불합리 타파. 랜덤 뽑기 상자나 파워 등급 격차로 승리를 강요하지 않습니다. 경기장 안에 발을 들여놓은 모든 플레이어는 동등하고 균형 잡힌 주먹 타격 스펙을 가진 유한한 파이터로서 싸웁니다.",
              "Zero pay-to-win, zero unfairness. We firmly oppose RNG item boxes or stat inequality. Every single fighter on the battlefield enters with identical reach, damage specs, and base attributes, ensuring pure victory."
            )}
          </p>
        </motion.div>
      </div>

      {/* Why created */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="p-6 sm:p-8 bg-[#080808] border border-white/5 rounded-lg mb-8"
      >
        <div className="flex items-center gap-3 mb-4">
          <div className="p-2 rounded bg-white/5 text-white">
            <BookOpen size={20} />
          </div>
          <h3 className="font-bebas text-xl sm:text-2xl tracking-wider text-white">
            {t("왜 만들게 되었는가", "THE MOTIVATION")}
          </h3>
        </div>
        <p className="text-zinc-400 text-sm sm:text-[15.5px] leading-relaxed font-poppins mb-4">
          {t(
            "현재 수많은 Roblox Combat 게임들은 OP 스펙, 유료 게임패스, 과도하게 복잡한 공중 엑티브 스킬 난사를 당연하게 생각하고 있습니다. 이는 가벼운 액션의 재미를 줄 수는 있지만 복싱 격투 고유의 숨 막히는 '수싸움'과 1:1 진통의 카타르시스를 해치고 있습니다.",
            "Today's Roblox fighting landscape is flooded with over-tuned game passes, magical skill spam, and massive screen clutter. While satisfying to some, it totally destroys the raw brain-melting suspense of a 1v1 psychological duel and the deep adrenaline of hand-to-hand boxing."
          )}
        </p>
        <p className="text-zinc-400 text-sm sm:text-[15.5px] leading-relaxed font-poppins">
          {t(
            "그렇기에 우리는 '주먹만이 오롯이 살아서 춤추는 공간'을 원했습니다. 가드가 깨지고 카운터가 명중해 튕겨나는 물리적인 짜릿함에 온전히 집중할 수 있는 오리지널 격투 경기를 만들기 위해 PUNCH OUT 프로젝트가 태동했습니다.",
            "We wanted a sacred sanctuary where fists alone dictate the outcome. Thus, PUNCH OUT was born—a project to capture the physical, neck-snapping ecstasy of a perfectly-timed counter-punch and the brutal beauty of technical fighting."
          )}
        </p>
      </motion.div>

      {/* Future plans */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="p-6 sm:p-8 bg-[#0c0c0c] border border-white/10 rounded-lg relative overflow-hidden mb-8"
      >
        <div className="absolute top-0 right-0 p-3 bg-zinc-800 text-white font-mono text-[9px] uppercase font-black">
          {t("비공개 로직 예정", "CLANDESTINE TASK")}
        </div>
        <div className="flex items-center gap-3 mb-4">
          <div className="p-2 rounded bg-white/5 text-white">
            <Shield size={20} />
          </div>
          <h3 className="font-bebas text-xl sm:text-2xl tracking-wider text-white">
            {t("향후 계획", "FUTURE VISION")}
          </h3>
        </div>
        <p className="text-zinc-400 text-sm sm:text-[15.5px] leading-relaxed font-poppins">
          {t(
            "사전예약 대원들의 데이터 세부 조율을 거쳐, 2027년 중순 정식 얼리액세스 개방 및 인게임 전장 테스트를 정식 가동할 계획입니다. 정기적인 밸런스 점검 브이로그를 통해 개발 단계의 소통을 상시 공개하며, 글로벌 전용 매칭 서버를 세워 전 세계 유저와 랭킹을 견룰 수 있는 e스포츠 시스템을 이식할 예정입니다.",
            "Following fine-tuning with early access combat logs from our pre-registered users, we aim to unlock the core test servers for official Early Access in mid-2027. Developers will post continuous logs, and we will establish global matchmaking servers with dedicated ranks for global competition."
          )}
        </p>
      </motion.div>

      {/* Special Discoverable Gateways for Why Punch Out, Founder Message, and Punch Facts */}
      <div className="border-t border-white/5 pt-10 mt-10">
        <span className="font-mono text-xs text-zinc-500 tracking-[0.3em] block uppercase mb-6 text-center font-black">
          {t("전장 확장 정보 센터 (METRIC LINKS)", "ADDITIONAL EXCLUSIVE DEEPLINKS")}
        </span>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {/* Why Punch Out card */}
          <a
            href="#why-punch-out"
            className="p-5 bg-neutral-905 border border-zinc-900 rounded hover:border-white/20 transition-all duration-200 group block text-left"
          >
            <span className="text-xl select-none block mb-3">🥊</span>
            <h4 className="font-bebas text-lg tracking-wider text-white group-hover:text-amber-500 transition-colors uppercase">
              WHY PUNCH OUT?
            </h4>
            <p className="text-[11px] font-poppins text-zinc-500 mt-1.5 leading-relaxed">
              {t("오직 주먹 하나에 담긴 기획 의도와 무협 철학 설명서.", "Discover our core focus on knuckles, skill, and momentum.")}
            </p>
          </a>

          {/* Founder message card */}
          <a
            href="#founder-message"
            className="p-5 bg-neutral-905 border border-zinc-900 rounded hover:border-white/20 transition-all duration-200 group block text-left"
          >
            <span className="text-xl select-none block mb-3">✉️</span>
            <h4 className="font-bebas text-lg tracking-wider text-white group-hover:text-amber-500 transition-colors uppercase">
              FOUNDER MESSAGE
            </h4>
            <p className="text-[11px] font-poppins text-zinc-500 mt-1.5 leading-relaxed">
              {t("박곤약 창업주의 특별 수신 격투 감사 편지 카드.", "Personal letter of appreciation from PARK GON YAG.")}
            </p>
          </a>

          {/* Punch facts card */}
          <a
            href="#punch-facts"
            className="p-5 bg-neutral-905 border border-zinc-900 rounded hover:border-white/20 transition-all duration-200 group block text-left"
          >
            <span className="text-xl select-none block mb-3">⚡</span>
            <h4 className="font-bebas text-lg tracking-wider text-white group-hover:text-amber-500 transition-colors uppercase">
              PUNCH FACTS
            </h4>
            <p className="text-[11px] font-poppins text-zinc-500 mt-1.5 leading-relaxed">
              {t("새로고침할 때마다 생성되는 흥미로운 정형 복싱 정보.", "A random ticker presenting real-time combat analytics.")}
            </p>
          </a>
        </div>
      </div>
    </div>
  );
}
