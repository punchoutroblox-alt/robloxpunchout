import React from "react";
import { motion } from "motion/react";
import { ShieldAlert, Crosshair, Sparkles, Flame } from "lucide-react";

interface PageProps {
  lang: "KO" | "EN";
  t: (ko: string, en: string) => string;
}

export default function WhyPunchOutPage({ lang, t }: PageProps) {
  const philosophyPoints = [
    {
      title: "NO GUNS / 총기 없음",
      symbol: "🔫",
      desc: t(
        "비겁하게 원거리에서 안전을 도모하는 총기나 미사일류 피사체는 일절 취급하지 않습니다. 상대의 호흡과 땀방울이 느껴지는 극한의 거리대치만이 진정한 승패를 가릅니다.",
        "We strictly forbid any ranged bullets, firearms, or seeking projectiles. True skill is tested exclusively at point-blank range where you can read every breath of your opponent."
      )
    },
    {
      title: "NO WEAPONS / 무기 없음",
      symbol: "⚔️",
      desc: t(
        "검, 도끼, 창 등 리치 불평등을 야기하고 스펙 격차를 강요하는 칼날 무기가 존재하지 않습니다. 모든 파이터는 동일한 리치와 중량의 조건에서 동등하게 승부합니다.",
        "No blades, axes, or physical spears. Weapon lengths that enforce artificial reach advantages have been entirely abolished. Every brawler steps in with equivalent reach."
      )
    },
    {
      title: "NO POWERS / 초능력 없음",
      symbol: "🪄",
      desc: t(
        "장막을 찢는 순간이동, 화면을 덮는 OP 마법 스킬, 무적 버프 등의 불합리한 소환 권한이 없습니다. 물리 법칙에 종속된 인간 한계의 타격 루프만 존재합니다.",
        "No magic spellcasting, screen-clearing effects, or hyper teleports. We only utilize standard kinetic physical mechanics governed by momentum and reflexes."
      )
    },
    {
      title: "JUST FISTS / 오직 주먹",
      symbol: "🥊",
      desc: t(
        "가죽 글러브를 낀 맨주먹 한 쌍만이 오롯이 당신이 기댈 수 있는 무기이자 가드입니다. 상대의 빈틈을 파고들고 카운터를 꽂는 정밀 격투 타격의 쾌감만 보존합니다.",
        "Your left and right fists are your only weapons, shields, and tools. We preserve the pure physical ecstasy of a perfectly executed counter-punch and timing-based parries."
      )
    }
  ];

  return (
    <div className="py-12 max-w-4xl mx-auto px-4 select-none animate-fadeIn">
      {/* Title Header */}
      <div className="mb-12 text-center">
        <span className="font-mono text-xs text-zinc-500 tracking-[0.4em] block uppercase mb-2">
          {t("01 / 전장 철학 및 기획 의도", "01 / COMBAT PHILOSOPHY CONCEPTION")}
        </span>
        <h1 className="font-bebas text-5xl sm:text-6xl tracking-widest text-white uppercase italic">
          WHY PUNCH OUT?
        </h1>
        <div className="w-16 h-1 bg-white mx-auto mt-4" />
      </div>

      {/* Main Philosophy Quote Box */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-[#080808] border border-white/5 rounded-lg p-6 sm:p-8 mb-10 text-center relative overflow-hidden"
      >
        <div className="absolute -top-10 -left-10 w-40 h-40 bg-white/[0.01] rounded-full blur-2xl" />
        <span className="font-mono text-[9px] text-zinc-650 tracking-widest uppercase block mb-1">
          {t("핵심 설계 야망", "CORE DESIGN AMBITION")}
        </span>
        <blockquote className="font-bebas text-3xl sm:text-4.5xl text-zinc-200 tracking-wider mb-6 italic leading-none">
          "WE WANTED TO CREATE A FIGHTING GAME THAT FOCUSES PURELY ON SKILL."
        </blockquote>
        <p className="max-w-2xl text-zinc-400 text-sm sm:text-[15.5px] leading-relaxed font-poppins mx-auto">
          {t(
            "오늘날 수많은 Roblox 액션 격투 게임들은 무분별한 과금 패스 장치, 밸런스를 파괴하는 마법 스펙, 현란하지만 무의미한 순간이동 남발로 가득 차 있습니다. PUNCH OUT은 이러한 복잡하고 불합리한 장차를 모두 걷어내고, 오직 플레이어의 순수 피지컬과 타이밍 예측만으로 대결하는 ‘맨주먹 복싱 진검승부’를 복구하고자 탄생했습니다.",
            "Modern Roblox fighting spaces are saturated with expensive speed boosts, magical elements, and infinite active abilities. PUNCH OUT strips away this synthetic layers to bring you back to the origins of raw physical boxing where timing and spacing dictates the victor."
          )}
        </p>
      </motion.div>

      {/* 4 Cards Grid - No Weapons, No Guns, No Powers, Just Fists */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
        {philosophyPoints.map((point, index) => (
          <motion.div
            key={point.title}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1, duration: 0.4 }}
            className="p-6 bg-[#0a0a0a] border border-white/5 rounded-lg hover:border-white/10 transition-colors duration-200"
          >
            <div className="flex items-center gap-3.5 mb-4">
              <div className="size-10 rounded bg-zinc-950 border border-white/5 flex items-center justify-center text-xl">
                {point.symbol}
              </div>
              <h3 className="font-bebas text-lg sm:text-xl tracking-wider text-white">
                {point.title}
              </h3>
            </div>
            <p className="text-zinc-500 text-xs sm:text-[13.5px] font-poppins leading-relaxed">
              {point.desc}
            </p>
          </motion.div>
        ))}
      </div>

      {/* Philosophy Conclusion Statement */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="p-6 bg-zinc-950 border border-zinc-900 rounded-lg text-center font-mono text-xs text-zinc-600 tracking-wider"
      >
        🥊 {t("총 없음. 무기 없음. 초능력 없음. 오직 주먹 하나로 승부하십시오.", "NO GUNS. NO WEAPONS. NO POWERS. JUST FISTS.")}
      </motion.div>
    </div>
  );
}
