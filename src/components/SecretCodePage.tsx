import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ShieldCheck, ShieldAlert, Terminal, Eye } from "lucide-react";

interface PageProps {
  lang: "KO" | "EN";
  t: (ko: string, en: string) => string;
}

export default function SecretCodePage({ lang, t }: PageProps) {
  const [code, setCode] = useState("");
  const [unlocked, setUnlocked] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  // Allow multiple hidden answers
  const validSecrets = ["GONYAG", "PUNCHOUT2027", "2027", "BOXINGPHASE", "ARENA"];

  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = code.trim().toUpperCase();

    if (validSecrets.includes(clean)) {
      setUnlocked(true);
      setErrorMsg("");
    } else {
      setUnlocked(false);
      setErrorMsg(t("일치하는 보관 기밀이 없습니다.", "No confidential clearance matches this sequence."));
    }
  };

  return (
    <div className="py-12 max-w-4xl mx-auto px-4 select-none animate-fadeIn">
      {/* Page Header */}
      <div className="mb-12 text-center">
        <span className="font-mono text-xs text-red-500 tracking-[0.4em] block uppercase mb-2">
          {t("05 / 특기 기밀 코드 연동 구동기", "05 / CONFIDENTIAL SECRET INTERPRETER")}
        </span>
        <h1 className="font-bebas text-5xl sm:text-6xl tracking-widest text-white uppercase italic">
          SECRET CODE
        </h1>
        <div className="w-16 h-1 bg-white mx-auto mt-4" />
        <p className="text-zinc-400 font-poppins text-xs sm:text-sm max-w-lg mx-auto mt-4 leading-relaxed">
          {t(
            "개발 배포 과정에서 암호화된 공식 기밀 코드를 입력하는 통신단입니다. 올바른 주파수가 맞춰지면 미공개 디자인 수첩 조각이 출력됩니다.",
            "A secure gateway module designed to intercept and process developer terminal keys. Match the frequency grid to release blueprints."
          )}
        </p>
      </div>

      <div className="bg-[#050505] border border-white/5 rounded-lg p-6 sm:p-10 max-w-lg mx-auto">
        {!unlocked ? (
          <form onSubmit={handleVerify} className="space-y-6">
            <div className="flex items-center gap-2 mb-4 text-xs text-zinc-500 font-mono">
              <Terminal size={14} className="animate-pulse text-zinc-400" />
              <span>TERMINAL STATUS: AWAITING INPUT</span>
            </div>

            <div>
              <label className="block text-zinc-400 font-mono text-[10px] tracking-widest uppercase mb-2">
                {t("고급 비밀 토큰 코드", "CONFIDENTIAL CLEARANCE TOKEN")}
              </label>
              <input
                type="text"
                required
                value={code}
                onChange={(e) => setCode(e.target.value)}
                placeholder={t("코드를 이곳에 기술...", "ENTER CONFIDENTIAL CODE...")}
                className="w-full bg-[#0a0a0a] border border-white/10 rounded px-4 py-3 font-mono text-center text-xs tracking-widest text-white placeholder-zinc-700 focus:outline-none focus:border-white transition-colors uppercase"
              />
              <p className="text-[9px] text-zinc-650 font-mono mt-1 text-center">
                {t("※ 힌트: 'GONYAG' 또는 'PUNCHOUT2027'", "※ Hint: try entering 'GONYAG' or 'PUNCHOUT2027'")}
              </p>
            </div>

            <button
              type="submit"
              className="w-full bg-white hover:bg-zinc-800 text-black hover:text-white border border-white font-mono text-[11px] font-black tracking-widest py-3.5 uppercase transition-all duration-300 rounded cursor-pointer"
            >
              {t("블록체인 디코딩 개시", "DECODE CODES SEQUENCE")}
            </button>

            <AnimatePresence>
              {errorMsg && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="p-3.5 bg-red-950/40 border border-red-900/30 text-red-500 text-[10px] sm:text-xs font-mono text-center uppercase"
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
            <div className="w-16 h-16 bg-green-950/40 border border-green-700/50 text-green-400 rounded-full flex items-center justify-center mx-auto mb-6">
              <ShieldCheck size={32} />
            </div>

            <span className="font-mono text-xs text-green-500 tracking-[0.4em] block uppercase mb-1">
              SYSTEM STATUS: VERIFIED
            </span>
            <h2 className="font-bebas text-3xl sm:text-4xl text-white tracking-widest uppercase italic mb-6">
              SECRET UNLOCKED
            </h2>

            <div className="bg-[#0b0b0b] border border-white/5 rounded p-5 text-left mb-6 leading-relaxed">
              <p className="text-zinc-400 text-xs font-poppins mb-4">
                {t(
                  "파이터님! PUNCH OUT의 내부 기밀 채널에 오신 것에 가슴 깊이 환영의 타격을 바칩니다. 우리는 2027년, 로블록스 역사상 본 적 없는 가장 정밀하고 하드코어한 복싱 아레나를 세상에 펼쳐낼 것입니다.",
                  "Welcome, Brawler! You have accessed PUNCH OUT's classified dev logs. In 2027, we deploy the most rigorous and hardcore combative layout in Roblox platform history."
                )}
              </p>
              
              <div className="p-3 bg-zinc-950 border border-zinc-900 rounded font-mono text-[10px] sm:text-xs text-amber-500/90 tracking-wide">
                🔑 {t("비공개 컨셉 도안: 2027년 오프라인 무대 구축 완수", "SECRET VALUE: Arena physics parity verified.")}
              </div>
            </div>

            <button
              onClick={() => {
                setUnlocked(false);
                setCode("");
              }}
              className="border border-zinc-800 hover:border-zinc-500 text-zinc-500 hover:text-white font-mono text-[10px] tracking-wider px-6 py-2.5 uppercase transition-all rounded"
            >
              {t("연결 터미널 복구", "RESET TERMINAL CONNECTION")}
            </button>
          </motion.div>
        )}
      </div>
    </div>
  );
}
