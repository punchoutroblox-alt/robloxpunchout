import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Hourglass, Trophy } from "lucide-react";

interface PageProps {
  lang: "KO" | "EN";
  t: (ko: string, en: string) => string;
}

export default function CountdownToLaunchPage({ lang, t }: PageProps) {
  const targetDate = new Date("2027-01-01T00:00:00Z");

  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const calculateTimeLeft = () => {
      const difference = targetDate.getTime() - Date.now();
      if (difference <= 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        return;
      }

      setTimeLeft({
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / 1000 / 60) % 60),
        seconds: Math.floor((difference / 1000) % 60),
      });
    };

    calculateTimeLeft();
    const interval = setInterval(calculateTimeLeft, 1000);
    return () => clearInterval(interval);
  }, []);

  const formatNum = (num: number) => String(num).padStart(2, "0");

  const counterUnits = [
    { label: t("일수", "DAYS"), value: formatNum(timeLeft.days) },
    { label: t("시간", "HOURS"), value: formatNum(timeLeft.hours) },
    { label: t("분", "MINUTES"), value: formatNum(timeLeft.minutes) },
    { label: t("초", "SECONDS"), value: formatNum(timeLeft.seconds) },
  ];

  return (
    <div className="py-16 max-w-4xl mx-auto px-4 select-none flex flex-col items-center justify-center min-h-[70vh] bg-black text-white relative">
      <div className="absolute inset-0 bg-radial-gradient from-zinc-950/40 via-transparent to-transparent pointer-events-none" />

      {/* Top Header Label */}
      <span className="font-mono text-xs text-amber-500 tracking-[0.5em] uppercase mb-4 animate-pulse flex items-center gap-2">
        <Hourglass size={14} className="animate-spin" />
        {t("타겟 런칭 타임라인", "TARGET LAUNCH EPOCH")}
      </span>

      {/* Main Title coming 2027 */}
      <motion.h1
        initial={{ letterSpacing: "0.1em", opacity: 0 }}
        animate={{ letterSpacing: "0.25em", opacity: 1 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        className="font-bebas text-5xl sm:text-7xl font-black text-center italic tracking-widest text-[#fff] uppercase mb-12"
      >
        COMING 2027
      </motion.h1>

      {/* Numerical Grid Counter Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 w-full max-w-3xl mb-12">
        {counterUnits.map((unit, index) => (
          <motion.div
            key={unit.label}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.15, duration: 0.8, ease: "easeOut" }}
            className="bg-[#090909] border border-white/10 rounded-lg p-6 sm:p-8 flex flex-col items-center justify-center text-center shadow-[0_10px_30px_rgba(0,0,0,0.8)] relative group overflow-hidden"
          >
            {/* Top glowing bar */}
            <div className="absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-zinc-400 to-transparent opacity-40 group-hover:via-white transition-all duration-300" />
            <span className="font-bebas text-5xl sm:text-7xl text-white font-bold tracking-normal tabular-nums select-none">
              {unit.value}
            </span>
            <span className="font-mono text-[9px] sm:text-[10px] text-zinc-550 tracking-[0.25em] uppercase mt-2 group-hover:text-zinc-300 transition-colors">
              {unit.label}
            </span>
          </motion.div>
        ))}
      </div>

      {/* Detail Text block */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8, duration: 1 }}
        className="text-zinc-500 font-poppins text-xs sm:text-sm text-center max-w-md leading-relaxed z-10"
      >
        {t(
          "PUNCH OUT의 격투 서버 가동을 위한 모듈 구축과 완벽한 동기화에 매진하고 있습니다. 위 카운트다운 타이머는 2027년 연초 첫 파이트 아레나 소통 시작 목표 시점을 가리킵니다.",
          "Our development core is running synchronized tests to formulate a robust combative playground. The target timer denotes our main goal for 2027 release schedules."
        )}
      </motion.p>

      {/* Trophy badge marker */}
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 1, type: "spring" }}
        className="mt-12 flex items-center gap-3 px-6 py-3.5 bg-zinc-950 border border-zinc-900 rounded-full text-zinc-400 font-mono text-[10px] sm:text-xs tracking-wider"
      >
        <Trophy size={14} className="text-amber-500" />
        {t("오직 실력으로 승부하는 링이 곧 당도합니다.", "The Arena of absolute combative parity is closing in.")}
      </motion.div>
    </div>
  );
}
