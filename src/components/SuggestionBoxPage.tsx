import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { db } from "../firebaseConfig";
import { CheckCircle } from "lucide-react";

interface PageProps {
  lang: "KO" | "EN";
  t: (ko: string, en: string) => string;
}

export default function SuggestionBoxPage({ lang, t }: PageProps) {
  const [nickname, setNickname] = useState("");
  const [suggestion, setSuggestion] = useState("");
  
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg("");

    try {
      const suggestData = {
        nickname: nickname.trim(),
        suggestion: suggestion.trim(),
        submittedAt: new Date().toISOString(),
        serverTime: serverTimestamp()
      };

      await addDoc(collection(db, "suggestions"), suggestData);

      setSuccess(true);
      setNickname("");
      setSuggestion("");
    } catch (err: any) {
      console.error("Suggestion submission error:", err);
      setErrorMsg(t("아이디어 저장에 실패했습니다. 다시 시도하십시오.", "Failed to synchronize suggestion."));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="py-12 max-w-xl mx-auto px-4 select-none animate-fadeIn">
      {/* Page Header */}
      <div className="mb-12 text-center">
        <span className="font-mono text-xs text-amber-500 tracking-[0.4em] block uppercase mb-2">
          {t("11 / 아이디어 전송 및 소통 창구", "11 / PUBLIC COMBATIVE CONCEPTS")}
        </span>
        <h1 className="font-bebas text-5xl sm:text-6xl tracking-widest text-white uppercase italic font-black">
          SUGGESTION BOX
        </h1>
        <div className="w-16 h-1 bg-white mx-auto mt-4" />
        <p className="text-zinc-400 font-poppins text-xs sm:text-sm max-w-sm mx-auto mt-4 leading-relaxed">
          {t(
            "새로운 플레이 매너, 계단식 타격 연출, 아레나 기하학 등 여러분들의 정밀 복싱 전조 아이디어를 지어내지 않고 진솔히 제출해주십시오.",
            "Have structural feedback on combat parameters or physics? Drop your tactical suggestions directly into our blueprints."
          )}
        </p>
      </div>

      <div className="bg-[#050505] border border-white/5 rounded-lg p-6 sm:p-8">
        {!success ? (
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-zinc-400 font-mono text-[9px] sm:text-[10px] tracking-widest uppercase mb-1.5 font-bold">
                {t("로블록스 닉네임", "ROBLOX NICKNAME")}
              </label>
              <input
                type="text"
                required
                value={nickname}
                onChange={(e) => setNickname(e.target.value)}
                placeholder="CREATIVE_BOXER"
                className="w-full bg-[#0a0a0a] border border-white/10 rounded px-4 py-3 font-mono text-xs tracking-wider text-white placeholder-zinc-750 focus:outline-none focus:border-white transition-colors"
              />
            </div>

            <div>
              <label className="block text-zinc-400 font-mono text-[9px] sm:text-[10px] tracking-widest uppercase mb-1.5 font-bold">
                {t("의견 / 아이디어 기술", "YOUR SUGGESTION")}
              </label>
              <textarea
                required
                value={suggestion}
                onChange={(e) => setSuggestion(e.target.value)}
                rows={5}
                placeholder={t("2v2 대항 모드 리치 파티션 보정 방식 등, 디테일한 아이디어를 들려주세요...", "Detail your concept or specific physics balancing ideas here...")}
                className="w-full bg-[#0a0a0a] border border-white/10 rounded px-4 py-3 font-gmarket text-xs leading-relaxed text-white placeholder-zinc-750 focus:outline-none focus:border-white transition-colors"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-white hover:bg-zinc-800 text-black hover:text-white border border-white font-mono text-[11px] font-black tracking-widest py-3.5 uppercase transition-all duration-300 rounded cursor-pointer flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <div className="w-3.5 h-3.5 rounded-full border border-t-black border-zinc-400 animate-spin" />
                  <span>TRANSMITTING IDEAS...</span>
                </>
              ) : (
                <span>{t("제안 제출", "DISPATCH SUGGESTION")}</span>
              )}
            </button>

            <AnimatePresence>
              {errorMsg && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="p-3 bg-red-950/40 border border-red-900/30 text-red-500 font-mono text-xs text-center"
                >
                  ⚠️ {errorMsg}
                </motion.div>
              )}
            </AnimatePresence>
          </form>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-6"
          >
            <div className="w-14 h-14 bg-green-950/30 border border-green-700/50 text-green-400 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle size={28} />
            </div>

            <h2 className="font-bebas text-2xl sm:text-3xl text-white tracking-widest uppercase italic mb-2">
              SUGGESTION FILED
            </h2>

            <p className="text-zinc-400 font-poppins text-xs leading-relaxed mb-6">
              {t(
                "성실한 제안 감사드립니다! 제출해주신 영감 보드는 격투 밸런싱 세션 회의 시 박곤약 대표 가시하에 직접 테이블에 안착하게 됩니다.",
                "Thank you for sharing your brawling vision! Your input has been logged and queued for peer review sessions at the founder's desk."
              )}
            </p>

            <button
              onClick={() => setSuccess(false)}
              className="border border-zinc-800 hover:border-zinc-500 text-zinc-500 hover:text-white font-mono text-[10px] tracking-wider px-6 py-2.5 uppercase transition-all rounded"
            >
              {t("새로운 의견 작성", "WRITE ANOTHER SUGGESTION")}
            </button>
          </motion.div>
        )}
      </div>
    </div>
  );
}
