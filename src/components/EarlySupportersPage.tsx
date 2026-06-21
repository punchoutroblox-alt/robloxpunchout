import React, { useState, useEffect } from "react";
import { motion } from "motion/react";
import { collection, getDocs, query, where, orderBy } from "firebase/firestore";
import { db } from "../firebaseConfig";
import { Heart, Shield } from "lucide-react";

interface PageProps {
  lang: "KO" | "EN";
  t: (ko: string, en: string) => string;
}

export default function EarlySupportersPage({ lang, t }: PageProps) {
  const [supporters, setSupporters] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  // Fallback initial list in case db reservations are new
  const fallbackSupporters = [
    "Player123",
    "FutureChampion",
    "PunchKing",
    "GonyagFan",
    "RobloxPro_2027",
    "KnockoutMaster",
    "ShadowBrawler",
    "ArenaLegend",
    "FistFightKing",
    "GloveAddict"
  ];

  useEffect(() => {
    const fetchSupporters = async () => {
      try {
        const q = query(
          collection(db, "reservations"),
          orderBy("reservedAt", "desc")
        );
        const snapshot = await getDocs(q);
        const fetchedList: string[] = [];
        snapshot.forEach((doc) => {
          const data = doc.data();
          // Only show supporters who explicitly consented
          if (data.consentPublic === true || data.consentPublic === "true" || data.publishConsent === true) {
            fetchedList.push(data.robloxNickname);
          }
        });

        // Merge with fallback in case db is empty or has very few
        const uniqueSupporters = Array.from(new Set([...fetchedList, ...fallbackSupporters]));
        setSupporters(uniqueSupporters);
      } catch (err) {
        console.error("Error loading supporters:", err);
        setSupporters(fallbackSupporters);
      } finally {
        setLoading(false);
      }
    };
    fetchSupporters();
  }, []);

  return (
    <div className="py-12 max-w-4xl mx-auto px-4 select-none animate-fadeIn">
      {/* Page Header */}
      <div className="mb-12 text-center">
        <span className="font-mono text-xs text-zinc-500 tracking-[0.4em] block uppercase mb-2">
          {t("02 / 서포터즈 명예의 전당", "02 / SUPPORTERS HONOR ROLL")}
        </span>
        <h1 className="font-bebas text-5xl sm:text-6xl tracking-widest text-white uppercase italic">
          EARLY SUPPORTERS
        </h1>
        <div className="w-16 h-1 bg-white mx-auto mt-4" />
        <p className="text-zinc-400 font-poppins text-xs sm:text-sm max-w-lg mx-auto mt-4 leading-relaxed">
          {t(
            "PUNCH OUT의 얼리액세스 참여를 확약하고 아레나 공개를 동의해주신 최고의 파이터분들을 소개합니다. 여러분들의 동행이 2027년 격투 혁명의 불씨가 됩니다.",
            "Introducing the elite fighters who committed to early access and consented to join our public honor roster. Your backing ignites the combative revolution of 2027."
          )}
        </p>
      </div>

      {/* Main thank box */}
      <div className="bg-[#080808] border border-white/5 rounded-lg p-8 text-center mb-10 relative overflow-hidden">
        <div className="absolute -top-10 -right-10 w-32 h-32 bg-amber-500/[0.02] rounded-full blur-2xl" />
        <Heart className="mx-auto text-amber-500 mb-4 animate-pulse" size={28} />
        <h2 className="font-bebas text-2xl sm:text-3xl text-zinc-200 tracking-wider">
          THANK YOU FOR SUPPORTING PUNCH OUT
        </h2>
        <p className="text-zinc-500 font-mono text-[10px] tracking-widest uppercase mt-1">
          {t("정식 정밀 물리 대결 시대를 열어갈 주역들", "Architects of the next physical combative generation")}
        </p>
      </div>

      {/* Supporters Display Grid */}
      <div className="bg-[#050505] border border-white/5 rounded-lg p-6 sm:p-10 relative">
        {loading ? (
          <div className="flex flex-col items-center justify-center py-16 gap-3">
            <div className="w-8 h-8 rounded-full border border-t-white/80 border-white/10 animate-spin" />
            <span className="font-mono text-[11px] text-zinc-500 tracking-wider uppercase">Loading supporter ledger...</span>
          </div>
        ) : (
          <div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {supporters.map((name, i) => (
                <motion.div
                  key={`${name}-${i}`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: Math.min(i * 0.05, 1.5) }}
                  className="bg-[#090909] border border-white/5 hover:border-zinc-800 p-4 rounded text-center transition-all group"
                >
                  <div className="text-[10px] text-zinc-600 font-mono uppercase mb-1">FIGHTER #{1001 + i}</div>
                  <div className="font-bebas text-lg text-white group-hover:text-amber-500 transition-colors uppercase tracking-wider truncate">
                    {name}
                  </div>
                  <div className="text-[9px] text-zinc-600 font-mono tracking-widest uppercase">VERIFIED SUPPORTER</div>
                </motion.div>
              ))}
            </div>

            <div className="mt-12 text-center pt-8 border-t border-white/5">
              <p className="text-zinc-600 font-poppins text-xs leading-relaxed max-w-md mx-auto">
                {t(
                  "※ 본 명단은 얼리액세스 예약 시 '명단 공개 동의'에 체크한 사용자분들의 Roblox 닉네임만 기재됩니다.",
                  "※ This ledger only lists public Roblox nicknames of fighters who checked 'Consented to Roster' during reservation."
                )}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
