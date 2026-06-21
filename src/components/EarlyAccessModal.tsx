import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Check, Eye, LogOut, ArrowRight, User, Mail, ShieldAlert } from "lucide-react";
import { auth, googleProvider, db } from "../firebaseConfig";
import { signInWithPopup, signOut, onAuthStateChanged, User as FirebaseUser } from "firebase/auth";
import { collection, addDoc } from "firebase/firestore";

interface EarlyAccessModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccessSubmit?: () => void;
}

export default function EarlyAccessModal({ isOpen, onClose, onSuccessSubmit }: EarlyAccessModalProps) {
  // Authentication State
  const [currentUser, setCurrentUser] = useState<FirebaseUser | null>(null);
  const [authLoading, setAuthLoading] = useState(true);

  // Form Fields
  const [robloxNick, setRobloxNick] = useState("");
  const [discordNick, setDiscordNick] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [memo, setMemo] = useState("");

  // Consent Checklist (6 literal items)
  const [consents, setConsents] = useState({
    releaseYear: false,
    dateChanges: false,
    robuxCost: false,
    refunds: false,
    privacyCollection: false,
    marketingMail: false
  });

  // Action States
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorText, setErrorText] = useState("");

  // Listen to Auth State changes
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setCurrentUser(user);
      if (user && user.email) {
        setContactEmail(user.email); // Auto-fill contact email from Google
      }
      setAuthLoading(false);
    });
    return () => unsubscribe();
  }, []);

  // Sync Google Sign in
  const handleGoogleSignIn = async () => {
    setErrorText("");
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (err: any) {
      console.error("Google login failed:", err);
      setErrorText("Google 로그인에 실패했습니다. 다시 시도해 주세요.");
    }
  };

  // Sync Google Sign out
  const handleSignOut = async () => {
    setErrorText("");
    try {
      await signOut(auth);
    } catch (err: any) {
      console.error("Google logout failed:", err);
    }
  };

  // Toggle All Checkboxes
  const handleSelectAllConsents = () => {
    const anyUnchecked = Object.values(consents).some((v) => !v);
    setConsents({
      releaseYear: anyUnchecked,
      dateChanges: anyUnchecked,
      robuxCost: anyUnchecked,
      refunds: anyUnchecked,
      privacyCollection: anyUnchecked,
      marketingMail: anyUnchecked
    });
  };

  const isAllConsented = Object.values(consents).every((v) => v);

  // Submit Reservation
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorText("");

    if (!currentUser) {
      setErrorText("예약을 지속하려면 Google 계정 로그인이 필요합니다.");
      return;
    }

    if (!robloxNick.trim() || !discordNick.trim() || !contactEmail.trim()) {
      setErrorText("Roblox 닉네임, Discord 닉네임, 이메일은 필수 입력 사항입니다.");
      return;
    }

    if (!isAllConsented) {
      setErrorText("모든 필수 약관에 동의하셔야 얼리액세스 신청이 가능합니다.");
      return;
    }

    setIsSubmitting(true);

    // Helper for Firestore error telemetry to support rules checking
    const logFirestoreError = (error: unknown) => {
      const errInfo = {
        error: error instanceof Error ? error.message : String(error),
        authInfo: {
          userId: auth.currentUser?.uid || null,
          email: auth.currentUser?.email || null,
          emailVerified: auth.currentUser?.emailVerified || null,
          providerInfo: auth.currentUser?.providerData?.map(p => ({
            providerId: p.providerId,
            email: p.email,
          })) || []
        },
        operationType: "create",
        path: "reservations"
      };
      console.error("Firestore Error Telemetry:", JSON.stringify(errInfo));
    };

    try {
      const reservationData = {
        robloxNickname: robloxNick.trim(),
        discordNickname: discordNick.trim(),
        emailAddress: contactEmail.trim(),
        additionalMemo: memo.trim(),
        googleEmail: currentUser.email || "",
        googleName: currentUser.displayName || "",
        googlePhoto: currentUser.photoURL || "",
        reservedAt: new Date().toISOString()
      };

      // 1. Write to server-side database backup & trigger email dispatch
      const res = await fetch("/api/reserve", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(reservationData)
      });

      const responseData = await res.json();
      if (!res.ok || !responseData.success) {
        throw new Error(responseData.error || "서버 응답 오류가 발생했습니다.");
      }

      // 2. Direct write to client-side Firestore as dynamic cloud persistence layer
      try {
        await addDoc(collection(db, "reservations"), reservationData);
      } catch (fbErr: any) {
        logFirestoreError(fbErr);
        // Log to console rather than hard-crashing. This prevents newly deployed rules propagation lag
        // or cold service bounds from blocking the user, since the REST backup already succeeded.
        console.warn("Firestore write logged error, but backup REST API succeeded.", fbErr);
      }

      setIsSuccess(true);
      if (onSuccessSubmit) {
        onSuccessSubmit();
      }
    } catch (err: any) {
      console.error("Reservation Error:", err);
      setErrorText(err.message || "신청 도중 네트워크 요인으로 오류가 발생했습니다. 잠시 후 재시도하세요.");
    } finally {
      setIsSubmitting(false);
    }
  };

  // Reset Form states on close if we are not in success viewport
  const handleCloseWrapped = () => {
    onClose();
    if (isSuccess) {
      setIsSuccess(false);
      setRobloxNick("");
      setDiscordNick("");
      setMemo("");
      setConsents({
        releaseYear: false,
        dateChanges: false,
        robuxCost: false,
        refunds: false,
        privacyCollection: false,
        marketingMail: false
      });
    }
    setErrorText("");
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        {/* Backdrop overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={handleCloseWrapped}
          className="absolute inset-0 bg-black/90 backdrop-blur-md"
        />

        {/* Modal Window Container */}
        <motion.div
          initial={{ scale: 0.95, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.95, opacity: 0, y: 20 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full max-w-2xl bg-[#090909] border border-white/10 rounded-lg p-6 md:p-8 overflow-y-auto max-h-[90vh]"
        >
          {/* Close button */}
          <button
            onClick={handleCloseWrapped}
            className="absolute top-4 right-4 p-2 text-zinc-500 hover:text-white transition-colors duration-150"
          >
            <X size={20} />
          </button>

          {!isSuccess ? (
            <div>
              {/* Header */}
              <div className="mb-6">
                <span className="font-mono text-xs text-zinc-500 tracking-[0.2em] uppercase">ROBLOX PRE-REGISTER</span>
                <h2 className="font-bebas text-3xl sm:text-4xl tracking-wider text-white mt-1">
                  RESERVE EARLY ACCESS
                </h2>
                <p className="text-zinc-400 text-sm mt-1">
                  2027년, 오직 주먹으로 승부하는 최강의 멀티플레이어 PvP 난투에 참전하세요.
                </p>
              </div>

              {errorText && (
                <div className="mb-5 flex items-start gap-2 bg-red-950/40 border border-red-900/40 text-red-300 p-3 text-xs rounded-md">
                  <ShieldAlert size={16} className="shrink-0 mt-0.5" />
                  <span>{errorText}</span>
                </div>
              )}

              {/* Step 1: Authentication Guard */}
              <div className="mb-6 p-4 rounded bg-[#101010] border border-white/5">
                {authLoading ? (
                  <div className="text-center py-2 text-xs text-zinc-500 font-mono">
                    AUTHENTICATING SECURE SERVER...
                  </div>
                ) : currentUser ? (
                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      {currentUser.photoURL ? (
                        <img
                          src={currentUser.photoURL}
                          alt={currentUser.displayName || ""}
                          className="w-10 h-10 rounded-full border border-white/20"
                          referrerPolicy="no-referrer"
                        />
                      ) : (
                        <div className="w-10 h-10 rounded-full bg-zinc-800 flex items-center justify-center text-white">
                          <User size={18} />
                        </div>
                      )}
                      <div>
                        <div className="text-sm font-semibold text-white flex items-center gap-1.5 font-poppins">
                          {currentUser.displayName}
                          <span className="text-[10px] bg-white/10 text-zinc-300 px-1.5 py-0.5 rounded font-mono uppercase font-normal">
                            Signed In
                          </span>
                        </div>
                        <div className="text-xs text-zinc-500 font-mono">{currentUser.email}</div>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={handleSignOut}
                      className="flex items-center gap-1 text-[11px] font-mono text-zinc-500 hover:text-white border border-white/10 hover:border-white/30 px-3 py-1.5 rounded transition-all duration-150"
                    >
                      <LogOut size={12} />
                      SIGN OUT
                    </button>
                  </div>
                ) : (
                  <div className="text-center py-4">
                    <p className="text-xs text-zinc-400 mb-3 font-poppins">
                      사전 예약 및 이메일 수신 확인을 위해 Google 계정 인가 로그인이 반드시 진행되어야 합니다.
                    </p>
                    <button
                      type="button"
                      onClick={handleGoogleSignIn}
                      className="inline-flex items-center gap-2.5 bg-white text-black hover:bg-zinc-200 transition-colors duration-150 px-5 py-2.5 rounded font-semibold text-xs tracking-wider uppercase"
                    >
                      <svg className="w-4 h-4" viewBox="0 0 24 24">
                        <path
                          fill="currentColor"
                          d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                        />
                        <path
                          fill="currentColor"
                          d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                        />
                        <path
                          fill="currentColor"
                          d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                        />
                        <path
                          fill="currentColor"
                          d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                        />
                      </svg>
                      Google 계정으로 로그인하기
                    </button>
                  </div>
                )}
              </div>

              {/* Step 2: Form submission */}
              <form onSubmit={handleSubmit} className="space-y-5">
                <fieldset disabled={!currentUser} className="space-y-4 disabled:opacity-50">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-mono text-zinc-400 uppercase mb-1.5 tracking-wider">
                        Roblox Nickname <span className="text-white font-bold">*</span>
                      </label>
                      <div className="relative">
                        <input
                          type="text"
                          required
                          value={robloxNick}
                          onChange={(e) => setRobloxNick(e.target.value)}
                          placeholder="예: RobloxGamer123"
                          className="w-full bg-[#121212] border border-white/10 rounded px-3 py-2 text-sm text-white focus:outline-none focus:border-white focus:ring-1 focus:ring-white transition-all font-poppins"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-mono text-zinc-400 uppercase mb-1.5 tracking-wider">
                        Discord Nickname <span className="text-white font-bold">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        value={discordNick}
                        onChange={(e) => setDiscordNick(e.target.value)}
                        placeholder="예: discord_user#0000"
                        className="w-full bg-[#121212] border border-white/10 rounded px-3 py-2 text-sm text-white focus:outline-none focus:border-white focus:ring-1 focus:ring-white transition-all font-poppins"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-mono text-zinc-400 uppercase mb-1.5 tracking-wider">
                      E-Mail Address <span className="text-white font-bold">*</span>
                    </label>
                    <input
                      type="email"
                      required
                      value={contactEmail}
                      onChange={(e) => setContactEmail(e.target.value)}
                      placeholder="알림 및 패스를 수신할 이메일 주소"
                      className="w-full bg-[#121212] border border-white/10 rounded px-3 py-2 text-sm text-white focus:outline-none focus:border-white focus:ring-1 focus:ring-white transition-all font-poppins"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono text-zinc-400 uppercase mb-1.5 tracking-wider">
                      Additional Memo <span className="text-zinc-500 font-mono">(Optional)</span>
                    </label>
                    <textarea
                      rows={2}
                      value={memo}
                      onChange={(e) => setMemo(e.target.value)}
                      placeholder="스튜디오 팀에 전달할 건의사항이나 하고 싶은 말을 남겨주세요."
                      className="w-full bg-[#121212] border border-white/10 rounded px-3 py-2 text-sm text-white focus:outline-none focus:border-white focus:ring-1 focus:ring-white transition-all font-poppins resize-none"
                    />
                  </div>

                  {/* Consents list */}
                  <div className="space-y-2.5 pt-2 border-t border-white/5">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-bold text-white tracking-wider">필수 동의 사항</span>
                      <button
                        type="button"
                        onClick={handleSelectAllConsents}
                        className="text-[11px] font-mono text-zinc-400 hover:text-white border border-white/10 hover:border-white/30 px-2 py-1 rounded transition-all duration-150"
                      >
                        {isAllConsented ? "전부 해제" : "전부 동의하기"}
                      </button>
                    </div>

                    <div className="space-y-2 max-h-[165px] overflow-y-auto pr-1 text-xs">
                      <label className="flex items-start gap-2.5 cursor-pointer select-none py-1">
                        <input
                          type="checkbox"
                          checked={consents.releaseYear}
                          onChange={(e) => setConsents({ ...consents, releaseYear: e.target.checked })}
                          className="mt-0.5 rounded accent-white text-black size-3.5 border border-white/20"
                        />
                        <span className="text-zinc-400 hover:text-white transition-colors">
                          본 게임은 2027년 출시 예정입니다.
                        </span>
                      </label>

                      <label className="flex items-start gap-2.5 cursor-pointer select-none py-1">
                        <input
                          type="checkbox"
                          checked={consents.dateChanges}
                          onChange={(e) => setConsents({ ...consents, dateChanges: e.target.checked })}
                          className="mt-0.5 rounded accent-white text-black size-3.5 border border-white/20"
                        />
                        <span className="text-zinc-400 hover:text-white transition-colors">
                          출시 일정은 변경될 수 있습니다.
                        </span>
                      </label>

                      <label className="flex items-start gap-2.5 cursor-pointer select-none py-1">
                        <input
                          type="checkbox"
                          checked={consents.robuxCost}
                          onChange={(e) => setConsents({ ...consents, robuxCost: e.target.checked })}
                          className="mt-0.5 rounded accent-white text-black size-3.5 border border-white/20"
                        />
                        <span className="text-zinc-400 hover:text-white transition-colors">
                          PUNCH OUT은 정식 출시 전 얼리액세스 참여 시 약 100 Robux의 비용이 발생할 수 있음을 알고 이에 동의합니다.
                        </span>
                      </label>

                      <label className="flex items-start gap-2.5 cursor-pointer select-none py-1">
                        <input
                          type="checkbox"
                          checked={consents.refunds}
                          onChange={(e) => setConsents({ ...consents, refunds: e.target.checked })}
                          className="mt-0.5 rounded accent-white text-black size-3.5 border border-white/20"
                        />
                        <span className="text-zinc-400 hover:text-white transition-colors">
                          얼리액세스 참여 비용은 플랫폼 결제 규정상 환불이 되지 않음을 인지하였습니다.
                        </span>
                      </label>

                      <label className="flex items-start gap-2.5 cursor-pointer select-none py-1">
                        <input
                          type="checkbox"
                          checked={consents.privacyCollection}
                          onChange={(e) => setConsents({ ...consents, privacyCollection: e.target.checked })}
                          className="mt-0.5 rounded accent-white text-black size-3.5 border border-white/20"
                        />
                        <span className="text-zinc-400 hover:text-white transition-colors">
                          개인정보 수집 및 이용에 동의합니다.
                        </span>
                      </label>

                      <label className="flex items-start gap-2.5 cursor-pointer select-none py-1">
                        <input
                          type="checkbox"
                          checked={consents.marketingMail}
                          onChange={(e) => setConsents({ ...consents, marketingMail: e.target.checked })}
                          className="mt-0.5 rounded accent-white text-black size-3.5 border border-white/20"
                        />
                        <span className="text-zinc-400 hover:text-white transition-colors">
                          안내 메일 수신에 동의합니다.
                        </span>
                      </label>
                    </div>
                  </div>
                </fieldset>

                {/* Confirm Signups */}
                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={!currentUser || !isAllConsented || isSubmitting}
                    className="w-full relative py-3 border border-white bg-white text-black hover:bg-transparent hover:text-white disabled:bg-zinc-800 disabled:border-zinc-800 disabled:text-zinc-500 font-bold tracking-[0.15em] text-xs uppercase uppercase select-none transition-all duration-300 flex items-center justify-center gap-2 font-mono glow-btn overflow-hidden"
                  >
                    {isSubmitting ? "TRANSMITTING RESERVATION..." : "RESERVE MY SPOT"}
                    <ArrowRight size={14} />
                  </button>
                  {!currentUser && (
                    <p className="text-center text-[10px] text-zinc-500 font-mono mt-1.5 uppercase">
                      * Pre-Register requires a Google Account auth link.
                    </p>
                  )}
                </div>
              </form>
            </div>
          ) : (
            /* Success Display (YOU ARE IN.) */
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="text-center py-10"
            >
              <div className="w-20 h-20 bg-white text-black rounded-full flex items-center justify-center mx-auto mb-6 border-4 border-white shadow-lg animate-bounce">
                <Check size={40} strokeWidth={3} />
              </div>

              <span className="font-mono text-xs tracking-[0.3em] text-zinc-400 uppercase">REGISTRATION CONFIRMED</span>
              <h1 className="font-bebas text-5xl sm:text-6xl text-white tracking-widest mt-2">
                YOU ARE IN.
              </h1>
              
              <div className="my-6 max-w-sm mx-auto p-4 bg-white/5 border border-white/10 rounded font-poppins text-sm text-zinc-300 space-y-2">
                <p className="font-medium text-white">Welcome To PUNCH OUT.</p>
                <p className="text-zinc-400 text-xs text-center border-t border-white/10 pt-2 font-mono uppercase tracking-wider">
                  Roblox Alias: {robloxNick}
                </p>
                <p className="text-zinc-400 text-xs text-center font-mono uppercase tracking-wider">
                  Discord: {discordNick}
                </p>
              </div>

              <p className="text-zinc-500 text-xs uppercase tracking-widest font-mono mb-8">
                See You In 2027.
              </p>

              <button
                onClick={handleCloseWrapped}
                className="mx-auto block border border-white px-8 py-3 bg-white text-black hover:bg-transparent hover:text-white font-mono text-xs tracking-widest uppercase transition-all duration-300"
              >
                DISMISS COMMAND
              </button>
            </motion.div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
