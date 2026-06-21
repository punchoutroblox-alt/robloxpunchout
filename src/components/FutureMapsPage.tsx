import React from "react";
import { motion } from "motion/react";
import { Compass, Eye, ShieldAlert } from "lucide-react";

interface PageProps {
  lang: "KO" | "EN";
  t: (ko: string, en: string) => string;
}

export default function FutureMapsPage({ lang, t }: PageProps) {
  const mapsData = [
    {
      codename: "Map Codename: Alpha",
      status: t("개발 중 / IN DEVELOPMENT", "Status: In Development"),
      desc: t(
        "도심 고층 마천루 헬리패드를 배경으로 한 공중 격투 구역입니다. 아레나 외곽 전체가 아찔한 절벽으로 구성되어 피격 넉백 아웃 위험도가 극대화됩니다.",
        "A high-altitude helipad playground located atop metropolis skyscrapers. Out-of-bounds drop hazards maximize ring knockouts."
      ),
      focus: t("공간 밀치기와 링 아웃 타이밍 위주 격투", "Space denial, parry pushbacks, and boundary control")
    },
    {
      codename: "Map Codename: Beta",
      status: t("개발 중 / IN DEVELOPMENT", "Status: In Development"),
      desc: t(
        "지하 깊숙이 위치한 거친 콘크리트 지하 파이트 클럽 구역입니다. 마찰 저항이 높은 바닥 재질과 좁은 철망 통로가 사투의 몰입을 촉진합니다.",
        "Concrete underground cage brawl arena. High traction textures and close-quarters chain link coordinates emphasize deep timing duel tactics."
      ),
      focus: t("중량급 파이터의 구석 밀어붙이기 전조", "Heavyweight clinch control and back-to-the-wall tactics")
    },
    {
      codename: "Map Codename: Gamma",
      status: t("개발 중 / IN DEVELOPMENT", "Status: In Development"),
      desc: t(
        "오프라인 자연 속 계곡 한류 바위 구릉지입니다. 요철 돌과 바위 슬라이더 구도로 입체적인 단차 전투 레이아웃을 제공합니다.",
        "A raw wilderness boulder gulch with multiple steps. Natural terrain variations introduce micro verticalities into brawler physics."
      ),
      focus: t("지형 고저차 패리 및 유동 무게 가감", "Vertical physics parrying and slope friction factors")
    }
  ];

  return (
    <div className="py-12 max-w-4xl mx-auto px-4 select-none animate-fadeIn">
      {/* Page Header */}
      <div className="mb-12 text-center">
        <span className="font-mono text-xs text-zinc-500 tracking-[0.4em] block uppercase mb-2">
          {t("04 / 출시 타겟 신규 아레나 도안", "04 / TARGET RELEASE CORED LABS")}
        </span>
        <h1 className="font-bebas text-5xl sm:text-6xl tracking-widest text-white uppercase italic">
          FUTURE MAPS
        </h1>
        <div className="w-16 h-1 bg-white mx-auto mt-4" />
        <p className="text-zinc-400 font-poppins text-xs sm:text-sm max-w-lg mx-auto mt-4 leading-relaxed">
          {t(
            "실제 인게임 맵 유출 및 밸런스 훼손을 방지하기 위해 구체적인 스크린샷은 현 단계에서 기재하지 않습니다. 대신 개발 중인 코드명 리스트를 공식 안내합니다.",
            "To safeguard competitive tactics and balancing secrets, in-game layouts are withheld. Instead, we publish the certified codenames of our labs."
          )}
        </p>
      </div>

      {/* Grid Cards - Coming Soon Styler */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        {mapsData.map((map, index) => (
          <motion.div
            key={map.codename}
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1, duration: 0.5 }}
            className="bg-[#080808] border border-white/5 hover:border-zinc-800 rounded-lg p-5 sm:p-6 flex flex-col justify-between hover:shadow-[0_4px_30px_rgba(255,255,255,0.01)] transition-all group relative overflow-hidden"
          >
            {/* Corner status light */}
            <div className="absolute top-4 right-4 flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-amber-500 animate-ping absolute" />
              <span className="w-2 h-2 rounded-full bg-amber-500 relative" />
            </div>

            <div>
              <span className="font-mono text-[9px] text-zinc-600 block mb-2 uppercase">ARENA SPECTOR CODE</span>
              <h3 className="font-bebas text-xl text-white tracking-widest mb-1 group-hover:text-amber-500 transition-colors uppercase leading-none">
                {map.codename}
              </h3>
              <span className="text-amber-500 font-mono text-[10px] uppercase font-semibold tracking-wide block mb-4">
                {map.status}
              </span>
              <p className="text-zinc-500 text-xs font-poppins leading-relaxed mb-6">
                {map.desc}
              </p>
            </div>

            <div className="border-t border-white/5 pt-4">
              <span className="font-mono text-[9px] text-zinc-650 block uppercase mb-1">DESIGN EMPHASIS</span>
              <span className="text-[10px] text-zinc-400 font-gmarket block">
                {map.focus}
              </span>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Empty Stage Disclaimer */}
      <div className="bg-[#050505] p-5 border border-zinc-900 rounded-lg text-center flex items-center justify-center gap-3">
        <Compass size={16} className="text-zinc-600 animate-spin" />
        <span className="font-mono text-[10px] sm:text-xs text-zinc-500 tracking-wider">
          {t("새로운 전지 타격 아레나 코드는 내부 시뮬레이션 진척도에 따라 수시로 갱신됩니다.", "Aesthetic arena parameters auto-synchronize as internal simulation logs advance.")}
        </span>
      </div>
    </div>
  );
}
