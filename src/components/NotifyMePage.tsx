import React, { useState } from "react";
import { motion } from "motion/react";
import { Mail, Bell, Sparkles, CheckCircle2, ShieldCheck } from "lucide-react";
import { db } from "../firebaseConfig";
import { collection, addDoc } from "firebase/firestore";

interface PageProps {
  lang: "KO" | "EN";
  t: (ko: string, en: string) => string;
}

export default function NotifyMePage({ lang, t }: PageProps) {
  const [emailInput, setEmailInput] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleNotifySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage("");

    if (!emailInput.trim() || !emailInput.includes("@")) {
      setErrorMessage(t("올바른 이메일 주소를 기재해 주십시오.", "Please input a valid email address."));
      return;
    }

    setIsSubmitting(true);
    try {
      // Connects directly with real Firebase Firestore
      await addDoc(collection(db, "launch_notifications"), {
        emailAddress: emailInput.trim(),
        registeredAt: new Date().toISOString(),
        platform: "web"
      });

      setSuccess(true);
      setEmailInput("");
    } catch (err: any) {
      console.error("Firestore Notification Exception: ", err);
      setErrorMessage(t("전송 도중 서버 네트워크 지연이 발생했습니다. 다시 시도해 주십시오.", "Transmission failed. Check network or try again."));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="py-12 max-w-4xl mx-auto px-4 select-none animate-fadeIn">
      {/* Page Title */}
      <div className="mb-12 text-center">
        <span className="font-mono text-xs text-zinc-500 tracking-[0.4em] block uppercase mb-2">
          {t("09 / 정식 출시 알림 대기 등록", "09 / SECURE LAUNCH ALERTS")}
        </span>
        <h1 className="font-bebas text-5xl sm:text-6xl tracking-widest text-white uppercase italic">
          NOTIFY ME AT LAUNCH
        </h1>
        <div className="w-16 h-1 bg-white mx-auto mt-4" />
      </div>

      <div className="max-w-xl mx-auto bg-[#080808] border border-white/5 rounded-lg p-6 sm:p-10 shadow-2xl relative overflow-hidden">
        {/* Decorative subtle pulse glow in top left */}
        <div className="absolute -top-16 -left-16 w-32 h-32 bg-white/[0.02] rounded-full blur-xl animate-pulse" />

        <div className="flex flex-col items-center text-center">
          <div className="size-14 rounded-full bg-zinc-950 border border-zinc-900/60 mb-6 flex items-center justify-center text-white text-md">
            <Bell size={22} className="animate-pulse" />
          </div>

          <h3 className="font-bebas text-2xl sm:text-3xl text-white tracking-widest uppercase mb-4 leading-tight">
            {t("출시 즉시 다이렉트 소환 알림 수신", "GET NOTIFIED IMMEDIATELY ON RELEASE")}
          </h3>

          <p className="text-zinc-400 text-xs sm:text-[14px] leading-relaxed font-poppins max-w-md mb-8">
            {t(
              "PUNCH OUT의 정식 서비스 런칭 일정 확정 브이로그, 경기 서버 개방 승보, 그리고 독점 테스터 초대 코드를 귀하의 이메일함으로 즉시 배포 인가 전달해 드리겠습니다. 스팸은 절대로 발송하지 않습니다.",
              "Receive instant notifications, major playtest event logs, alpha server keys, and exclusive developer updates directly in your mailbox as soon as combat begins. Strictly non-spam."
            )}
          </p>
        </div>

        {/* Form Container */}
        {success ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="p-6 bg-zinc-950 border border-white/5 rounded text-center flex flex-col items-center"
          >
            <CheckCircle2 size={28} className="text-zinc-100 mb-2.5 animate-bounce" />
            <h4 className="font-bebas text-lg tracking-wider text-white uppercase">
              {t("알림 예약 등록 성공!", "ALERT REGISTRATION SUCCESSFUL!")}
            </h4>
            <p className="text-[11px] sm:text-xs text-zinc-500 font-poppins mt-1">
              {t("정식 출시 시각에 맞추어 알림 메일을 송달해 드리겠습니다. 동행해 주셔서 감사합니다.", "We will contact you the exact moment the servers launch. Thank you for joining.")}
            </p>
            <button
              onClick={() => setSuccess(false)}
              className="mt-4 text-xs font-mono text-zinc-500 hover:text-white tracking-wider uppercase underline cursor-pointer"
            >
              {t("다른 이메일 등록", "Register another email")}
            </button>
          </motion.div>
        ) : (
          <form onSubmit={handleNotifySubmit} className="space-y-5">
            {errorMessage && (
              <div className="p-3 bg-red-950/40 border border-red-900/40 rounded text-red-300 text-xs sm:text-sm font-poppins">
                {errorMessage}
              </div>
            )}

            <div className="space-y-2">
              <label className="block font-mono text-xs text-zinc-500 tracking-widest uppercase font-black">
                {t("이메일 주소 기입 (EMAIL)", "RECIPIENT EMAIL ADDRESS")}
              </label>
              <input
                type="email"
                required
                value={emailInput}
                onChange={(e) => setEmailInput(e.target.value)}
                placeholder="brawler@boxing.com"
                className="w-full bg-zinc-950 border border-white/5 focus:border-white/15 select-text rounded p-4 text-xs sm:text-sm text-white focus:outline-none focus:ring-1 focus:ring-white/10 font-mono"
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-white hover:bg-zinc-800 text-black hover:text-white border border-white font-mono text-xs leading-none font-black tracking-widest py-4.5 uppercase transition-all duration-300 rounded cursor-pointer disabled:scale-100 disabled:opacity-50 flex items-center justify-center gap-2 hover:scale-[1.01]"
            >
              <span>{isSubmitting ? t("서버 통신 및 등록 중...", "COMMUNICATING WITH SERVER...") : t("정식 런칭 알림 신청하기", "NOTIFY ME ON RELEASE")}</span>
            </button>
          </form>
        )}

        <div className="mt-8 pt-6 border-t border-white/[0.03] flex items-center justify-center gap-2 text-[10px] text-zinc-600 font-mono">
          <ShieldCheck size={11} />
          <span>{t("기재해주신 정보는 출시 통제 사명 이외의 목적으로 절대 가용되지 않습니다.", "Strictly protected. Your contact is exclusively reserved for product launch alerts.")}</span>
        </div>
      </div>
    </div>
  );
}
