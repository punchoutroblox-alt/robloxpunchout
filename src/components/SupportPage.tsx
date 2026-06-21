import React, { useState } from "react";
import { motion } from "motion/react";
import { Heart, Mail, Share2, Clipboard, Globe2, Bell, Sparkles, CheckCircle2 } from "lucide-react";
import { db, auth } from "../firebaseConfig";
import { collection, addDoc } from "firebase/firestore";

interface PageProps {
  lang: "KO" | "EN";
  t: (ko: string, en: string) => string;
}

export default function SupportPage({ lang, t }: PageProps) {
  const [subEmail, setSubEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [errorText, setErrorText] = useState("");
  const [copystate, setCopystate] = useState(false);

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.origin);
    setCopystate(true);
    setTimeout(() => setCopystate(false), 2000);
  };

  const handleNewsletterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorText("");

    if (!subEmail.trim() || !subEmail.includes("@")) {
      setErrorText(t("올바른 이메일 주소를 입력해 주십시오.", "Please enter a valid email address."));
      return;
    }

    setIsSubmitting(true);
    try {
      // Direct writing to client-side Firestore under subscribers collection
      await addDoc(collection(db, "newsletter_subscribers"), {
        emailAddress: subEmail.trim(),
        subscribedAt: new Date().toISOString(),
        authEmail: auth.currentUser?.email || "anonymous"
      });

      setSuccess(true);
      setSubEmail("");
    } catch (err: any) {
      console.error("Newsletter Subscription Exception: ", err);
      setErrorText(t("등록 진행 도중 네트워크 또는 권한 에러가 격발되었습니다.", "Friction occurred under server submission protocols. Please try again."));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="py-12 max-w-4xl mx-auto px-4 select-none animate-fadeIn">
      {/* title */}
      <div className="mb-12 text-center">
        <span className="font-mono text-xs text-zinc-500 tracking-[0.4em] block uppercase mb-2">
          {t("12 / 개발 지지 및 뉴스레터", "12 / BACK PROJECT TEAM")}
        </span>
        <h1 className="font-bebas text-5xl sm:text-6xl tracking-widest text-white uppercase italic">
          SUPPORT PROJECT
        </h1>
        <div className="w-16 h-1 bg-white mx-auto mt-4" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
        {/* Left column: Support information */}
        <div className="space-y-6">
          <div className="p-6 bg-[#080808] border border-white/5 rounded-lg">
            <h3 className="font-bebas text-2xl sm:text-3xl tracking-wider text-white mb-4 uppercase">
              {t("프로젝트 응원하는 방법", "HOW TO HELP US")}
            </h3>
            <p className="text-zinc-400 text-sm sm:text-[15.5px] font-poppins leading-relaxed mb-6">
              {t(
                "PUNCH OUT은 대규모 스폰서 없이 PARK GON YAG를 필두로 한 단 두 명의 열정적인 Roblox 전문가들 손에서 제작되고 있습니다. 여러분의 진심 어린 댓글과 SNS 홍보가 우리에게 가장 강력한 추진제입니다.",
                "PUNCH OUT is entirely self-funded by two independent Roblox creators. Your engagement, social sharing, and feedback are the primary engines keeping us moving forward."
              )}
            </p>

            <div className="flex flex-wrap gap-4">
              <button
                onClick={handleCopyLink}
                className="py-4 px-8 bg-white text-black hover:bg-zinc-805 hover:text-white border border-white text-sm font-mono font-black tracking-widest uppercase transition-all duration-150 flex items-center gap-2 rounded cursor-pointer"
              >
                <Clipboard size={15} />
                <span>{copystate ? t("링크 복사 성공!", "LINK COPY SUCCESS") : t("홈페이지 주소 복사하기", "COPY PAGE LINK")}</span>
              </button>
            </div>
          </div>

          <div className="p-5 bg-zinc-950 border border-zinc-900 rounded-lg text-zinc-400 font-poppins text-sm leading-relaxed">
            <span className="text-zinc-500 block font-mono text-xs font-black tracking-widest uppercase mb-1.5">
              📣 {t("안내 사항 (INFORMATION)", "PROJECT ENCOURAGEMENT")}
            </span>
            {t(
              "이 페이지는 PUNCH OUT 프로젝트를 진심으로 애정해주시는 플레이어들을 위한 응원 및 소통 공간입니다. 별도의 인게임 아이템 백커 보상, 리워드 배지, 칭호 등 존재하지 않는 인위적인 보상으로 여러분의 순수한 응원을 거래수단 삼지 않으며, 오직 투명하고 정직한 전장 완성도로 보답하겠습니다.",
              "This platform is exclusively dedicated to those who wish to support the growth of PUNCH OUT. We do not manufacture artificial digital badges, in-game cosmetic drops, backer titles, or premium rewards to trade for your support; our only promise is to deliver a highly accurate and polished brawling arena."
            )}
          </div>
        </div>

        {/* Right column: Interactive Newsletter System */}
        <div className="p-6 bg-[#080808] border border-white/5 rounded-lg flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-3 mb-4 text-white">
              <Mail size={22} className="text-zinc-500" />
              <h3 className="font-bebas text-3xl tracking-wider uppercase">
                {t("뉴스레터 정기 구독", "NEWSLETTER SIGNUP")}
              </h3>
            </div>
            <p className="text-zinc-400 text-sm sm:text-[15.5px] font-poppins leading-relaxed mb-6">
              {t(
                "출시 전 핵심 개발 이력 로그, 예고편 단독 배포, 테스팅 서버 임시 링크 발송 등 가장 극도의 보안 뉴스 피드를 소속 메일함으로 즉시 배포 인가 받습니다.",
                "Subscribe to receive secret dev logs, launch invitations, test server access details, and alpha progress updates directly in your contact inbox."
              )}
            </p>
          </div>

          <div>
            {success ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="py-10 text-center flex flex-col items-center bg-zinc-950 rounded border border-white/5 text-zinc-300"
              >
                <CheckCircle2 size={26} className="text-zinc-400 mb-2 animate-bounce" />
                <h4 className="font-bebas text-xl tracking-wider text-white uppercase">{t("구독 예약 완료!", "SUBSCRIBED SUCCESSFULLY!")}</h4>
                <p className="text-xs sm:text-sm font-poppins text-zinc-500 mt-1">
                  {t("소유 메일함으로 전장 보안 기지의 소식을 보증 전달하겠습니다.", "Your contact info was saved. Expect secret intelligence updates soon.")}
                </p>
                <button
                  onClick={() => setSuccess(false)}
                  className="mt-4 text-xs font-mono text-zinc-500 hover:text-white tracking-wider uppercase underline cursor-pointer"
                >
                  {t("다른 메일 주소 등록", "Add Another Email")}
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleNewsletterSubmit} className="space-y-4">
                {errorText && (
                  <div className="p-3 bg-red-950/40 border border-red-900/40 rounded text-red-300 text-sm font-poppins">
                    {errorText}
                  </div>
                )}

                <div className="space-y-1.5">
                  <span className="block font-mono text-xs text-zinc-500 tracking-widest uppercase font-bold">
                    {t("구독용 단일 이메일 (EMAIL)", "RECIPIENT EMAIL ADDRESS")}
                  </span>
                  <input
                    type="email"
                    required
                    value={subEmail}
                    onChange={(e) => setSubEmail(e.target.value)}
                    placeholder="fighter@arena.com"
                    className="w-full bg-zinc-950 border border-white/5 focus:border-white/20 select-text rounded p-4 text-sm text-white focus:outline-none focus:ring-1 focus:ring-white/10 font-mono"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 bg-white text-black hover:bg-zinc-800 hover:text-white border border-white font-mono text-sm font-black tracking-widest uppercase transition-all duration-200 rounded cursor-pointer"
                >
                  {isSubmitting ? t("서버 인가 중...", "REGISTRATION LOGGING...") : t("구독 가입 서명하기", "SUBSCRIBE NOW")}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
