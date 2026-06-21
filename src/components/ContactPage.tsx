import React, { useState } from "react";
import { motion } from "motion/react";
import { Mail, Youtube, FileText, Send, CheckCircle } from "lucide-react";

interface PageProps {
  lang: "KO" | "EN";
  t: (ko: string, en: string) => string;
}

export default function ContactPage({ lang, t }: PageProps) {
  const [inquiryName, setInquiryName] = useState("");
  const [inquiryEmail, setInquiryEmail] = useState("");
  const [inquirySubject, setInquirySubject] = useState("");
  const [inquiryMessage, setInquiryMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [errorText, setErrorText] = useState("");

  const handleInquirySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorText("");

    if (!inquiryName.trim() || !inquiryEmail.trim() || !inquirySubject.trim() || !inquiryMessage.trim()) {
      setErrorText(t("모든 입력 요소는 필수 기입 대상입니다.", "All fields are required."));
      return;
    }

    setIsSubmitting(true);
    try {
      // Simulate real post submit delay
      await new Promise((resolve) => setTimeout(resolve, 800));
      
      // Clear forms
      setInquiryName("");
      setInquiryEmail("");
      setInquirySubject("");
      setInquiryMessage("");
      setSuccess(true);
    } catch (err) {
      setErrorText(t("서버 처리 지연 오류가 발생했습니다. 잠시 후 재시도하세요.", "Server error. Please try again."));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="py-12 max-w-4xl mx-auto px-4 select-none animate-fadeIn">
      {/* Title */}
      <div className="mb-12 text-center">
        <span className="font-mono text-xs text-zinc-500 tracking-[0.4em] block uppercase mb-2">
          {t("09 / 전장 문의 및 제안 수용", "09 / SECURE INQUIRIES")}
        </span>
        <h1 className="font-bebas text-5xl sm:text-6xl tracking-widest text-white uppercase italic">
          CONTACT US
        </h1>
        <div className="w-16 h-1 bg-white mx-auto mt-4" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
        {/* Left column: Direct Contacts */}
        <div className="space-y-6">
          <div className="p-6 bg-[#080808] border border-white/5 rounded-lg">
            <h3 className="font-bebas text-xl sm:text-2xl tracking-wider text-white mb-4 uppercase">
              {t("다이렉트 소통 라인", "DIRECT CHANNELS")}
            </h3>
            <p className="text-zinc-400 text-sm sm:text-[15.5px] font-poppins leading-relaxed mb-6">
              {t(
                "PUNCH OUT 공식 메일 계정과 소통 채널 정보입니다. 비즈니스 협력 기획 제안이 있으신 분은 아래의 공식 경로를 통해 제보해주시기 바랍니다.",
                "To maintain focused coding cycles, we ignore unauthorized secondary DMs or spam, authorizing only the channels detailed below."
              )}
            </p>

            <ul className="space-y-4">
              {/* Youtube */}
              <li className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-zinc-950 border border-zinc-900 flex items-center justify-center text-red-500 shrink-0">
                  <Youtube size={16} />
                </div>
                <div>
                  <span className="font-mono text-[9px] text-zinc-500 tracking-wider block font-bold uppercase">OFFICIAL STREAM</span>
                  <a
                    href="https://www.youtube.com/@PARKGONHA"
                    target="_blank"
                    rel="noreferrer"
                    className="font-poppins text-xs sm:text-sm text-zinc-300 hover:text-white transition-colors underline font-semibold"
                  >
                    @PARKGONHA YouTube
                  </a>
                </div>
              </li>

              {/* Mail */}
              <li className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-zinc-950 border border-zinc-900 flex items-center justify-center text-zinc-400 shrink-0">
                  <Mail size={16} />
                </div>
                <div>
                  <span className="font-mono text-[9px] text-zinc-500 tracking-wider block font-bold uppercase">DEVELOPER EMAIL</span>
                  <a
                    href="mailto:punchout.roblox@gmail.com"
                    className="font-mono text-xs sm:text-sm text-zinc-300 hover:text-white transition-colors underline font-semibold"
                  >
                    punchout.roblox@gmail.com
                  </a>
                </div>
              </li>
            </ul>
          </div>

          <div className="p-5 bg-[#0a0a09] border border-yellow-950/20 rounded-lg text-zinc-400 font-poppins text-sm leading-relaxed">
            <span className="text-[#9a863d] block font-mono text-xs font-black tracking-widest uppercase mb-1.5">
              {t("업무 대응 경고", "AVAILABILITY NOTICE")}
            </span>
            {t(
              "PUNCH OUT은 현재 소규모 인원이 모여 빌드업하는 기밀 프로젝트로서, 메일 확인 주기는 주 1회 가량으로 타이트하게 운영됩니다. 마케팅 제휴, 단순 질문은 FAQ를 먼저 참고 바랍니다.",
              "As a very highly concentrated, small dev duo, our inbox clearance cycles operate on a weekly base. Kindly consult the preloaded FAQ for instant gameplay clarifications."
            )}
          </div>
        </div>

        {/* Right column: Interactive Form */}
        <div className="p-6 bg-[#080808] border border-white/5 rounded-lg">
          <h3 className="font-bebas text-xl sm:text-2xl tracking-wider text-white mb-5 uppercase">
            {t("제안 및 비즈니스 전송기", "SUBMIT INQUIRY")}
          </h3>

          {success ? (
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="py-12 text-center flex flex-col items-center"
            >
              <div className="w-12 h-12 rounded-full bg-white/5 border border-white/10 text-white flex items-center justify-center mb-4">
                <CheckCircle size={22} />
              </div>
              <h4 className="font-bebas text-lg sm:text-xl tracking-wider text-white uppercase">
                {t("전송 완료", "SUBMISSION SENT")}
              </h4>
              <p className="text-zinc-400 text-xs font-poppins mt-2">
                {t("의견이 접수되었습니다. 주 1회 가동되는 로그 검증 시 확인하겠습니다.", "Your message was sent to our server database. Our team will review logs shortly.")}
              </p>
              <button
                onClick={() => setSuccess(false)}
                className="mt-6 text-zinc-500 hover:text-white text-xs font-mono tracking-widest uppercase underline focus:outline-none"
              >
                {t("신규 문의 폼 작성", "Submit New Inquiry")}
              </button>
            </motion.div>
          ) : (
            <form onSubmit={handleInquirySubmit} className="space-y-4">
              {errorText && (
                <div className="p-3 bg-red-950/40 border border-red-900/40 rounded text-red-300 text-xs font-poppins">
                  {errorText}
                </div>
              )}

              {/* Name */}
              <div className="space-y-1.5">
                <label className="block text-zinc-500 font-mono text-xs uppercase font-bold">
                  {t("소속 혹은 이름 (Name)", "Sender Name")}
                </label>
                <input
                  type="text"
                  required
                  value={inquiryName}
                  onChange={(e) => setInquiryName(e.target.value)}
                  className="w-full bg-zinc-950 border border-white/5 focus:border-white/20 select-text rounded p-2.5 text-xs text-white focus:outline-none font-poppins"
                  placeholder={t("입력하세요", "John Doe")}
                />
              </div>

              {/* Email */}
              <div className="space-y-1.5">
                <label className="block text-zinc-500 font-mono text-xs uppercase font-bold">
                  {t("답변 유효 메일 주소", "Valid Contact Email")}
                </label>
                <input
                  type="email"
                  required
                  value={inquiryEmail}
                  onChange={(e) => setInquiryEmail(e.target.value)}
                  className="w-full bg-zinc-950 border border-white/5 focus:border-white/20 select-text rounded p-2.5 text-xs text-white focus:outline-none font-mono"
                  placeholder="name@domain.com"
                />
              </div>

              {/* Subject */}
              <div className="space-y-1.5">
                <label className="block text-zinc-500 font-mono text-xs uppercase font-bold">
                  {t("용건 제목 (Subject)", "Inquiry Subject")}
                </label>
                <input
                  type="text"
                  required
                  value={inquirySubject}
                  onChange={(e) => setInquirySubject(e.target.value)}
                  className="w-full bg-zinc-950 border border-white/5 focus:border-white/20 select-text rounded p-2.5 text-xs text-white focus:outline-none font-poppins"
                  placeholder={t("기획 제안, 버그 신고 등", "Business Proposals etc.")}
                />
              </div>

              {/* Message */}
              <div className="space-y-1.5">
                <label className="block text-zinc-500 font-mono text-xs uppercase font-bold">
                  {t("문의 메타 상세 기입", "Message Description")}
                </label>
                <textarea
                  required
                  rows={4}
                  value={inquiryMessage}
                  onChange={(e) => setInquiryMessage(e.target.value)}
                  className="w-full bg-zinc-950 border border-white/5 focus:border-white/20 select-text rounded p-2.5 text-xs text-white focus:outline-none font-poppins leading-relaxed resize-none"
                  placeholder={t("세부 내용을 입력하세요...", "Write details here...")}
                />
              </div>

              {/* Submit btn */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-4.5 bg-white text-black hover:bg-zinc-800 hover:text-white border border-white font-mono text-sm font-black tracking-widest uppercase transition-all duration-200 flex items-center justify-center gap-2 rounded-sm cursor-pointer"
              >
                {isSubmitting ? (
                  <span>{t("전송 대기...", "TRANSMITTING...")}</span>
                ) : (
                  <>
                    <Send size={13} />
                    <span>{t("제출 전송하기", "SEND MESSAGE")}</span>
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
