import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { db } from "../firebaseConfig";
import { Bug, CheckCircle } from "lucide-react";

interface PageProps {
  lang: "KO" | "EN";
  t: (ko: string, en: string) => string;
}

export default function BugReportPage({ lang, t }: PageProps) {
  const [nickname, setNickname] = useState("");
  const [email, setEmail] = useState("");
  const [description, setDescription] = useState("");
  
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg("");

    try {
      const bugData = {
        nickname: nickname.trim(),
        email: email.trim(),
        description: description.trim(),
        submittedAt: new Date().toISOString(),
        serverTime: serverTimestamp()
      };

      // Add to firestore
      await addDoc(collection(db, "bug_reports"), bugData);

      setSuccess(true);
      setNickname("");
      setEmail("");
      setDescription("");
    } catch (err: any) {
      console.error("Bug report submission error:", err);
      setErrorMsg(t("버그 리포트 전송에 실패했습니다. 다시 시도하십시오.", "Failed to dispatch bug report coordinates."));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="py-12 max-w-xl mx-auto px-4 select-none animate-fadeIn">
      {/* Page Header */}
      <div className="mb-12 text-center">
        <span className="font-mono text-xs text-red-500 tracking-[0.4em] block uppercase mb-2">
          {t("10 / 버그 디포트 및 결함 긴급 복구", "10 / IN-GAME DEFECT RESOLUTIONS")}
        </span>
        <h1 className="font-bebas text-5xl sm:text-6xl tracking-widest text-white uppercase italic">
          BUG REPORT
        </h1>
        <div className="w-16 h-1 bg-white mx-auto mt-4" />
        <p className="text-zinc-400 font-poppins text-xs sm:text-sm max-w-sm mx-auto mt-4 leading-relaxed">
          {t(
            "물리 연산 튕김, 파트 반응 누수 등 아레나 인프라 상의 버그를 목격하셨습니까? 기재하여 발송해주시면 즉시 대응합니다.",
            "Encountered clipping, frame inconsistencies, or client synchronization flaws? Submit them below so we can harden the code."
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
                placeholder="PRO_FIGHTER_12"
                className="w-full bg-[#0a0a0a] border border-white/10 rounded px-4 py-3 font-mono text-xs tracking-wider text-white placeholder-zinc-750 focus:outline-none focus:border-white transition-colors"
              />
            </div>

            <div>
              <label className="block text-zinc-400 font-mono text-[9px] sm:text-[10px] tracking-widest uppercase mb-1.5 font-bold">
                {t("연락 가능한 이메일", "EMAIL ADDRESS")}
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@example.com"
                className="w-full bg-[#0a0a0a] border border-white/10 rounded px-4 py-3 font-mono text-xs tracking-wider text-white placeholder-zinc-750 focus:outline-none focus:border-white transition-colors animate-none"
              />
            </div>

            <div>
              <label className="block text-zinc-400 font-mono text-[9px] sm:text-[10px] tracking-widest uppercase mb-1.5 font-bold">
                {t("오류/결함 상세 기술", "BUG DESCRIPTION")}
              </label>
              <textarea
                required
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={4}
                placeholder={t("문제의 발생 구간, 증상, 물리 프레임 상황 등을 설명...", "Type step-by-step description of the glitch...")}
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
                  <span>TRANSMITTING DETAILS...</span>
                </>
              ) : (
                <span>{t("결함 리포트 제출", "SUBMIT FAULT REPORT")}</span>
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

            <h2 className="font-bebas text-2xl sm:text-3xl text-white tracking-widest lowercase italic mb-2">
              REPORT RECEIVED
            </h2>

            <p className="text-zinc-400 font-poppins text-xs leading-relaxed mb-6">
              {t(
                "귀중한 제보 감사합니다! 제인된 오류 로그는 박곤약 창립자를 비롯한 핵심 랩에서 프레임 분석에 직접 투입하여 픽스될 예정입니다.",
                "Thank you for reporting this issue. Your debug logs are processed directly into the founder's active desk for fast patches."
              )}
            </p>

            <button
              onClick={() => setSuccess(false)}
              className="border border-zinc-800 hover:border-zinc-500 text-zinc-500 hover:text-white font-mono text-[10px] tracking-wider px-6 py-2.5 uppercase transition-all rounded"
            >
              {t("새로운 리포트 작성", "SUBMIT ANOTHER REPORT")}
            </button>
          </motion.div>
        )}
      </div>
    </div>
  );
}
