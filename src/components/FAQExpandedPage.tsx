import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Plus, Minus, Search, HelpCircle } from "lucide-react";

interface PageProps {
  lang: "KO" | "EN";
  t: (ko: string, en: string) => string;
}

export default function FAQExpandedPage({ lang, t }: PageProps) {
  const [activeId, setActiveId] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState("");

  const faqs = [
    {
      id: "faq-01",
      q: t("PUNCH OUT은 어떤 방식의 게임인가요?", "What kind of game is PUNCH OUT?"),
      a: t(
        "오직 맨주먹(Boxing/Brawling)으로 격돌하는 웅장한 PvP 복싱입니다. 총기, 마법, 특수한 공중 스킬, 파워 인플레이션을 자아내는 과금 전용 등급 장비 등은 일체 투입되지 않는 철실한 피지컬 e스포츠형 플랫폼 격투입니다.",
        "It is a hardcore physics-based raw-knuckles PvP brawling game. We have eliminated guns, magic, flights, active class spells, and pay-to-win gear ratios to preserve a purely physical, competitive test of reflexes."
      )
    },
    {
      id: "faq-02",
      q: t("정식 출시는 언제 예정되어 있나요?", "When will the game be fully released?"),
      a: t(
        "정식 베타 및 얼리액세스 허브 개방 소환 Target은 2027년으로 고착화 조율하고 있습니다. 세밀한 모션 프레임 물리 피드백 교정에 따라서 최종 일자가 유기적으로 전개될 수 있습니다.",
        "We are targeting an official Early Access server delivery in 2027. The exact release timeline is subject to optimization iterations as physics feedback cycles complete."
      )
    },
    {
      id: "faq-03",
      q: t("얼리액세스 참여 비용 100 Robux가 필요한 이유가 무엇인가요?", "Why does early access participation cost 100 Robux?"),
      a: t(
        "PUNCH OUT은 정식 출시 전 얼리액세스 참여 시 약 100 Robux의 비용이 발생할 수 있습니다. 이는 무단으로 대량 생성되어 서버 성능을 마비시키는 악성 매크로 봇 유입을 사전에 차단하고, 저지연 핑(Low Latency) 환경을 쾌적하게 보존하여 선의의 사전예약 참가 대원분들이 끊김 없는 콤보 격투를 즐기실 수 있도록 하기 위한 보안 필터링 장치입니다.",
        "PUNCH OUT may incur a cost of about 100 Robux when participating in Early Access before the official release. This fee serves as a vital firewall to exclude automated bot sweeps and prevent server overflow, preserving stable low-latency ping pools for true combatants to execute pristine combat without network lag."
      )
    },
    {
      id: "faq-04",
      q: t("사전예약 혜택은 어떤 것들이 제공되나요?", "What advantages do pre-registered users receive?"),
      a: t(
        "사전예약에 성공한 대원들에게는 메인 프런트 테스팅 시 선발 가용한 전용 파이터 딱지 배너 표기권, 그리고 향후 런칭 시 사출 가용한 기념 펀치 트레일 비주얼 가산 영전권 등의 수령 가용 정보가 등록된 메일로 특별 전송됩니다.",
        "Registered brawlers will gain VIP entry priority for public server stress test slots, custom combat banners, and exclusive visual punch-trail patterns once the release launches."
      )
    },
    {
      id: "faq-05",
      q: t("스킬이나 레벨 빌드업 시스템공정이 존재하나요?", "Can I level up or use special active skills?"),
      a: t(
        "아니요, 없습니다. 경기장 안에서 등급이나 레벨로 피해량을 가중시키는 파괴적인 RPG적 요소는 전적으로 거부합니다. 오로지 잽(Jab), 훅(Hook), 가드(Guard), 대시(Dash), Parry 입력을 손끝 타이밍으로 다투는 순수 격투입니다.",
        "No. We firmly reject RPG progression grids that boost damage simply based on character levels. Every combatant enters with identical health thresholds. Success comes purely from landing jabs, hooks, dashes, and parries."
      )
    },
    {
      id: "faq-06",
      q: t("개발진은 몇 명으로 디자인 및 제어되고 있나요?", "How many developers are working on PUNCH OUT?"),
      a: t(
        "PUNCH OUT 프로젝트는 메인 기획자 겸 코어 프로그래머인 PARK GON YAG와 이를 지탱하는 보조 구조 빌더 LEE JIWOO 총 2인의 집중 정수 협력 체제로 개발 및 가공 중입니다.",
        "The PUNCH OUT project is engineered and managed by a dedicated two-man crew: PARK GON YAG (conception and core engine assembly) and LEE JIWOO (supportive structures and web synchronization)."
      )
    },
    {
      id: "faq-07",
      q: t("모바일이나 태블릿 콘솔 환경에서도 원활히 구동되나요?", "Is there full support for mobile and tablet controls?"),
      a: t(
        "네, 모바일 및 태블릿 격투 환경에서도 펀치 및 가드 타깃 버튼이 극도로 넉넉한 44px 이상의 반응 크기로 조절 배치되어 핑 누수 없이 손 쉬운 대시 조작 타격을 발사하도록 설계 지원하고 있습니다.",
        "Yes. High-accuracy, generous 44px touch layout overlays are integrated for mobile/tablet screens, allowing fighters to slide, block, and strike targets on smaller form factors seamlessly."
      )
    },
    {
      id: "faq-08",
      q: t("소식과 개발 브이로그는 어디서 상시 확인하나요?", "Where can I view active dev logs and stream updates?"),
      a: t(
        "PUNCH OUT 공식 유튜브 채널(https://www.youtube.com/@PARKGONHA)을 통해 메인 기습 예고 및 1인칭 개발 격전 일방 브이로그를 상시 독점적으로 공개 공유하고 있습니다.",
        "We publish all of our primary visual progress logs, teaser cycles, and gameplay test updates on our official YouTube stream channel (https://www.youtube.com/@PARKGONHA)."
      )
    },
    {
      id: "faq-09",
      q: t("비인가 불법 핵이나 부적절 패들 튜닝은 어떻게 막나요?", "How will you prevent exploits, macros, and hacking?"),
      a: t(
        "서버 권위형 물리 검증(Server-Authoritative Anti-Exploit) 구조물을 세워, 비정상적인 입력 프레임이나 가치 한계를 넘어서는 넉백 좌표 변화가 격발될 시 즉각 호스트 시스템이 해당 세션을 영구 세이브 커트 블록하도록 차폐 가공합니다.",
        "We enforce a strict server-authoritative engine that validates client packet inputs in real-time. Any frames that exceed maximum travel acceleration trigger instant session termination."
      )
    },
    {
      id: "faq-10",
      q: t("사전예약 데이터 가드와 개인 식별 보안은 안전한가요?", "Is my registration data secure?"),
      a: t(
        "네, 저희는 구글(Google) 공식 인가 Firebase Firestore DB의 강화된 Fortress 규칙 체계를 작동시키고 있어, 제3자의 악의적인 예약 주닉네임 변형이나 변수 주입 공격이 수학적으로 불가능하도록 견고하게 방어 제어하고 있습니다.",
        "Absolutely. All registration variables are locked under Firebase Authentication and guarded by Zero-Trust Attribute-Based Firestore security policies to safeguard emails and handles against tampering."
      )
    }
  ];

  // Filter based on search term
  const filteredFaqs = faqs.filter(
    (f) =>
      f.q.toLowerCase().includes(searchTerm.toLowerCase()) ||
      f.a.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="py-12 max-w-3xl mx-auto px-4 select-none animate-fadeIn">
      {/* title */}
      <div className="mb-12 text-center">
        <span className="font-mono text-xs text-zinc-500 tracking-[0.4em] block uppercase mb-2">
          {t("08 / 자주 묻는 질문 종합", "08 / EXPANDED FAQS")}
        </span>
        <h1 className="font-bebas text-5xl sm:text-6xl tracking-widest text-white uppercase italic">
          EXPANDED FAQ
        </h1>
        <div className="w-16 h-1 bg-white mx-auto mt-4" />
      </div>

      {/* SEARCH BOX */}
      <div className="mb-10 relative">
        <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none text-zinc-500">
          <Search size={16} />
        </div>
        <input
          type="text"
          placeholder={t("질문 또는 아레나 단어 검색...", "Search for keywords...")}
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full bg-[#080808] border border-white/5 focus:border-white/25 rounded-md py-3.5 pl-12 pr-4 text-xs sm:text-sm font-poppins text-white placeholder-zinc-600 focus:outline-none focus:ring-1 focus:ring-white/10 transition-all"
        />
      </div>

      {/* Accordion List */}
      <div className="space-y-4">
        {filteredFaqs.length > 0 ? (
          filteredFaqs.map((item) => {
            const isActive = activeId === item.id;
            return (
              <div
                key={item.id}
                className="border border-white/5 bg-[#060606] hover:bg-[#080808] rounded-lg overflow-hidden transition-all duration-300"
              >
                <button
                  onClick={() => setActiveId(isActive ? null : item.id)}
                  className="w-full p-5 text-left flex items-center justify-between text-white select-none focus:outline-none"
                >
                  <span className="font-bold text-[14px] sm:text-[16px] font-poppins pr-6 text-white">
                    Q. {item.q}
                  </span>
                  <div className={`text-zinc-500 transition-transform duration-300 shrink-0 ${isActive ? "rotate-45" : ""}`}>
                    <Plus size={16} />
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isActive && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <div className="p-5 pt-0 border-t border-white/5 text-[13.5px] sm:text-[15.5px] text-zinc-300 leading-relaxed font-poppins bg-black/40">
                        {item.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })
        ) : (
          <div className="text-center py-12 border border-zinc-900 bg-[#040404] rounded">
            <p className="text-zinc-500 font-mono text-xs">
              {t("검색 조건에 맞는 매칭 질문 로그가 누수되었습니다.", "No matching FAQ items found.")}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
